use llm_resilience::RetrySpend;
fn main() {
    let args: Vec<_> = std::env::args().skip(1).collect();
    let [cap, cost, n] = args.as_slice() else {
        eprintln!("expected CAP_CENTS RETRY_CENTS WORKERS");
        std::process::exit(2)
    };
    let positive = |s: &str| {
        s.parse::<u32>()
            .ok()
            .filter(|x| *x > 0)
            .unwrap_or_else(|| std::process::exit(2))
    };
    let (cap, cost, n) = (positive(cap), positive(cost), positive(n) as usize);
    if n > 128 {
        std::process::exit(2)
    }
    let budget = RetrySpend::new(f64::from(cap) / 100.).with_ratio(0.);
    let barrier = std::sync::Barrier::new(n);
    let admitted = std::thread::scope(|s| {
        let jobs: Vec<_> = (0..n)
            .map(|_| {
                s.spawn(|| {
                    barrier.wait();
                    budget.try_retry(f64::from(cost) / 100.).is_ok()
                })
            })
            .collect();
        jobs.into_iter()
            .map(|j| {
                usize::from(j.join().unwrap_or_else(|_| {
                    eprintln!("retry worker failed");
                    std::process::exit(1)
                }))
            })
            .sum::<usize>()
    });
    let reserved = admitted as u64 * u64::from(cost);
    println!("{{\"attempts\":{n},\"admitted\":{admitted},\"blocked\":{},\"reserved_cents\":{reserved},\"uncapped_cents\":{}}}",n-admitted,n as u64*u64::from(cost));
    if reserved > u64::from(cap) {
        std::process::exit(1)
    }
}
