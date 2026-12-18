//! Replay a single outage window without making a provider request.
use llm_resilience::{retryable_status, RetrySpend};
use std::io::{self, BufRead, Write};

fn cents(field: &str) -> Result<u32, &'static str> {
    field
        .parse::<u32>()
        .ok()
        .filter(|v| *v > 0)
        .ok_or("expected positive whole cents")
}

fn replay(
    input: impl BufRead,
    mut out: impl Write,
    cap: u32,
) -> Result<(), Box<dyn std::error::Error>> {
    // A zero ratio makes the reservation policy scale invariant. Use whole
    // cents as the budget unit to avoid rounding at exact-cent boundaries.
    let budget = RetrySpend::new(f64::from(cap)).with_ratio(0.0);
    let mut remaining = cap;
    let mut seen = false;
    writeln!(out, "line,status,cost_cents,decision,remaining_cents")?;
    for (line, row) in input.lines().enumerate() {
        let row = row?;
        let fields: Vec<_> = row.split_whitespace().collect();
        let [status, cost] = fields.as_slice() else {
            return Err(format!("line {} needs HTTP_STATUS COST_CENTS", line + 1).into());
        };
        let status = status.parse::<u16>()?;
        if !(100..=599).contains(&status) {
            return Err(format!("invalid HTTP status on line {}", line + 1).into());
        }
        let cost = cents(cost)?;
        let decision = if !retryable_status(status) {
            "skip"
        } else if cost <= remaining && budget.try_retry(f64::from(cost)).is_ok() {
            remaining -= cost;
            "retry"
        } else {
            "blocked"
        };
        writeln!(out, "{},{status},{cost},{decision},{remaining}", line + 1)?;
        seen = true;
    }
    if !seen {
        return Err("no requests on stdin".into());
    }
    Ok(())
}

fn main() -> Result<(), Box<dyn std::error::Error>> {
    let args: Vec<_> = std::env::args().skip(1).collect();
    let [cap] = args.as_slice() else {
        return Err("usage: retry_trace CAP_CENTS < requests.txt".into());
    };
    replay(io::stdin().lock(), io::stdout().lock(), cents(cap)?)
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn only_granted_retries_consume_budget() -> Result<(), Box<dyn std::error::Error>> {
        let mut out = Vec::new();
        replay(&b"429 75\n400 20\n503 50\n502 25\n"[..], &mut out, 100)?;
        assert!(String::from_utf8(out)?.ends_with(
            "1,429,75,retry,25\n2,400,20,skip,25\n3,503,50,blocked,25\n4,502,25,retry,0\n"
        ));
        Ok(())
    }

    #[test]
    fn invalid_requests_fail() {
        for rows in ["", "429 0", "503 -1", "600 1", "503", "429 10 extra"] {
            assert!(replay(rows.as_bytes(), io::sink(), 100).is_err());
        }
    }
}
