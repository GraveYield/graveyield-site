# graveyield-site

Official website of [GraveYield](https://graveyield.vercel.app) — the settlement layer for derelict Solana liquidity.

## Architecture

- **Single-file static site**: [`index.html`](index.html) (HTML, CSS, vanilla JS; no frameworks, no build step, zero third-party runtime scripts).
- **Security headers**: [`vercel.json`](vercel.json) enforces strict CSP (`default-src 'none'`, `connect-src 'none'`, `frame-ancestors 'none'`), HSTS preload, `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Permissions-Policy`, and `Cross-Origin-Opener-Policy: same-origin`.
- **CI checks**: [`.github/workflows/security-guard.yml`](.github/workflows/security-guard.yml) runs Gitleaks secret scanning and verifies required Vercel security headers.

## Local preview

```bash
python3 -m http.server 4173 --bind 127.0.0.1
```

Then open `http://127.0.0.1:4173`.

## License

Apache-2.0 — see [`LICENSE`](LICENSE).

