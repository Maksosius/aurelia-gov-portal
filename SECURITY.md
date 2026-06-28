# Security Policy

## Threat Model

AureliaGov Portal is a demo government-services portal. Main risks: XSS, SQL injection in future backend layers, CSRF, brute force, unauthorized access, privilege escalation, unsafe uploads, dependency risk, insecure sessions and audit gaps.

## Main Controls

- Strict TypeScript and centralized validation.
- React text rendering and explicit output encoding helpers.
- Content Security Policy in `index.html` and `public/_headers` without `unsafe-inline`.
- RBAC in `src/security/rbac.ts`.
- Login rate limiting in `src/security/rateLimit.ts`, including browser persistence for active lockout windows.
- CSRF token generation, matching verification and token rotation after successful form submission.
- File type, extension, size, empty-file, path-character and disguised-extension validation for uploads.
- Safe generic error messages.
- Audit log data model and helper.

## Reporting Vulnerabilities

This is a local educational project. For real deployments, configure a private security contact such as `security@agency.example`, include impact, affected route, reproduction summary and recommended remediation. Do not publish sensitive reports publicly before triage.

## Secure Development Rules

- Do not commit `.env`, logs, private keys or production data.
- Do not insert user input with raw HTML APIs.
- Do not build SQL strings by concatenation; use ORM or parameterized queries.
- Require CSRF protection for state-changing requests.
- Keep admin and citizen routes separated by RBAC.
- Log security-relevant actions without storing secrets.
- Treat uploaded files as untrusted.

## Security Modules

Security Center includes defensive modules for MCP metadata audit, SBOM analysis, Terraform checks, Kubernetes kube-bench, Kubernetes RBAC, RBAC escalation risk, API Gateway logs, web server intrusion logs, Kubernetes audit logs and vector/embedding risk assessment.

## Demo Limitations

The current implementation is a frontend demo. Production use requires a real backend, httpOnly secure cookies, server-side validation, database migrations, secret management, centralized logging, monitoring and independent security review.
