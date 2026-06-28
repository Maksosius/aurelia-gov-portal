export interface RateLimitResult {
  allowed: boolean;
  remaining: number;
  retryAfterSeconds: number;
}

interface Bucket {
  attempts: number;
  resetAt: number;
}

const buckets = new Map<string, Bucket>();
const storageKey = 'aureliaGov.rateLimit.v1';

function readBuckets(now: number): void {
  if (typeof localStorage === 'undefined' || buckets.size > 0) {
    return;
  }

  try {
    const raw = localStorage.getItem(storageKey);
    const parsed = raw ? (JSON.parse(raw) as Record<string, Bucket>) : {};
    Object.entries(parsed).forEach(([key, bucket]) => {
      if (bucket.resetAt > now) {
        buckets.set(key, bucket);
      }
    });
  } catch {
    localStorage.removeItem(storageKey);
  }
}

function writeBuckets(now: number): void {
  if (typeof localStorage === 'undefined') {
    return;
  }

  const active = Object.fromEntries(Array.from(buckets.entries()).filter(([, bucket]) => bucket.resetAt > now));
  localStorage.setItem(storageKey, JSON.stringify(active));
}

export function checkRateLimit(key: string, maxAttempts = 5, windowMs = 60_000, now = Date.now()): RateLimitResult {
  readBuckets(now);
  const bucket = buckets.get(key);

  if (!bucket || bucket.resetAt <= now) {
    buckets.set(key, { attempts: 1, resetAt: now + windowMs });
    writeBuckets(now);
    return { allowed: true, remaining: maxAttempts - 1, retryAfterSeconds: 0 };
  }

  if (bucket.attempts >= maxAttempts) {
    return {
      allowed: false,
      remaining: 0,
      retryAfterSeconds: Math.ceil((bucket.resetAt - now) / 1000)
    };
  }

  bucket.attempts += 1;
  writeBuckets(now);
  return {
    allowed: true,
    remaining: Math.max(maxAttempts - bucket.attempts, 0),
    retryAfterSeconds: 0
  };
}

export function resetRateLimits(): void {
  buckets.clear();
  if (typeof localStorage !== 'undefined') {
    localStorage.removeItem(storageKey);
  }
}
