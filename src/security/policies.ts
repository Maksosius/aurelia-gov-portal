export const securityHeaders = {
  contentSecurityPolicy:
    "default-src 'self'; script-src 'self'; style-src 'self'; img-src 'self' data:; font-src 'self'; object-src 'none'; base-uri 'self'; form-action 'self'; frame-ancestors 'none'",
  xContentTypeOptions: 'nosniff',
  xFrameOptions: 'DENY',
  referrerPolicy: 'strict-origin-when-cross-origin',
  permissionsPolicy: 'camera=(), microphone=(), geolocation=()',
  sessionCookie: {
    httpOnly: true,
    secure: true,
    sameSite: 'strict',
    maxAgeMinutes: 30
  }
} as const;
