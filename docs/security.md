# Linkbase security

Security rules for the app. Auth and access control are in `auth.md`.

## Secrets

- Secrets live in **environment variables**, never in code or the repo.
- `.env.local` holds real values and is **gitignored**.
- `.env.example` is **checked in** as a template. It lists every variable the app needs, with placeholder values and no real secrets.
- Add a new variable to `.env.example` in the same change that starts using it.
- Never log secrets, and never send them to the client. Only variables prefixed `NEXT_PUBLIC_` reach the browser, so don't put a secret behind that prefix.

> The current `.gitignore` ignores `.env*`, which would also ignore `.env.example`. Add an exception, `!.env.example`, so the template can be committed.

Examples of secrets: `MONGODB_URI`, `AUTH_SECRET`, sign-in provider keys. See `database.md` and `auth.md`.

## Security headers

Set security headers for all routes in the Next.js config:

| Header | Purpose |
|---|---|
| `Content-Security-Policy` | Restricts where scripts, styles, images, and other resources load from |
| `X-Frame-Options` | Blocks the site from being embedded in frames (clickjacking) |
| `Referrer-Policy` | Limits referrer information sent to other sites |

- This repo's config file is `next.config.ts`, not `next.config.js`. Set the headers there with the `headers()` option.
- The exact CSP, and whether it uses nonces, is **TBD**. Check `node_modules/next/dist/docs/app/guides/content-security-policy.md` before writing it.

## Rate limiting

Rate limit these actions to stop abuse:

- **Sign-in attempts**
- **Link creation**

- Limit per user id where there is a session, and per IP address where there isn't (sign-in).
- When the limit is hit, return a clear typed result (see `errors-and-validation.md`) rather than throwing.
- Counters are stored in MongoDB (`lib/rate-limit.ts`), so limits hold across server instances. Windows are fixed and expire through a TTL index.
- Current limits: **sign-in** 5 attempts per 15 minutes per IP and email, enforced in the NextAuth `authorize` function. **Sign-up** 5 per hour per IP. **Claim handle** 10 per hour per user. **Handle availability check** (while typing) 60 per minute per user. Link creation is **TBD** until that feature exists.
- The IP comes from `x-forwarded-for`. That is only trustworthy behind a proxy that sets it, such as Vercel. Behind anything else, check how the header is set before relying on it.

## User-generated content

User-generated content, such as link URLs and titles, is untrusted.

- **Escape on render.** Render it as text through React, which escapes by default. Never use `dangerouslySetInnerHTML` with user content.
- **Validate URLs** with Zod at the Server Action boundary. Only allow safe schemes (`http` and `https`). Reject `javascript:` and `data:` URLs. See `errors-and-validation.md`.
- **Outbound links open with `rel="noopener noreferrer"`** (and `target="_blank"` when opening in a new tab).

```tsx
<a href={link.url} target="_blank" rel="noopener noreferrer">
  {link.title}
</a>
```

## TBD

- Final CSP.
- Rate limit for link creation.
- Dependency auditing (for example `npm audit` in CI).

## Related docs

- `auth.md`: sessions and identity checks.
- `database.md`: user-scoped queries.
- `errors-and-validation.md`: validation and what the client may see.
