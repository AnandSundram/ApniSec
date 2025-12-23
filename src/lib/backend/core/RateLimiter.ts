type RateLimitInfo = {
  count: number;
  reset: number;
};

type RateLimitResult = {
  allowed: boolean;
  reset: number;
};

export class RateLimiter {
  private static instance: RateLimiter;
  private readonly windowMs = 60_000;
  private readonly maxRequests = 100;
  private readonly buckets: Map<string, RateLimitInfo> = new Map();

  private constructor() {}

  static getInstance(): RateLimiter {
    if (!RateLimiter.instance) {
      RateLimiter.instance = new RateLimiter();
    }
    return RateLimiter.instance;
  }

  check(ip: string): RateLimitResult {
    const now = Date.now();
    const bucket = this.buckets.get(ip);
    if (!bucket || bucket.reset < now) {
      const reset = now + this.windowMs;
      this.buckets.set(ip, { count: 1, reset });
      return { allowed: true, reset };
    }

    if (bucket.count >= this.maxRequests) {
      return { allowed: false, reset: bucket.reset };
    }

    bucket.count += 1;
    this.buckets.set(ip, bucket);
    return { allowed: true, reset: bucket.reset };
  }
}






