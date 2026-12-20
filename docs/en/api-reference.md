---
title: API reference
---

# API reference

## The description of the API

The API describes itself. At `/api/openapi.json` every installation serves the OpenAPI specification as a file. It comes from the code and names exactly the endpoints that exist, with parameters and responses.

Load the file into a tool of your choice, for example a Swagger editor on your computer:

```bash
curl -s https://<your-domain>/api/openapi.json -o openapi.json
```

:::warning `/api/docs` and `/api/redoc` stay empty
Both pages load their script from an outside server. The security rules of the API allow scripts only from its own server. The browser therefore blocks the script, and the page stays empty.
:::

## Authentication

The API reads the authentication from a cookie or from a header.

| Way | For whom |
|-----|----------|
| Cookie `access_token` | The browser. `POST /api/auth/login` sets the cookie. On joining as a guest, `POST /api/join/{code}` sets it. JavaScript cannot read the cookie. |
| Header `Authorization: Bearer <token>` | Other programs. The token is the value of the `access_token` cookie. If a request sends both, the header wins. |

If an account has 2FA turned on, `POST /api/auth/login` does not set the cookie yet. The response then carries `status: "2fa_required"`, and `POST /api/auth/2fa/totp/authenticate` completes the sign-in with the code.

## WebSocket

For a WebSocket connection, the program first gets a short token. It is valid for five minutes:

```
GET /api/auth/ws-token
```

The response is `{"token": "…"}`. The program adds the token to the address as the parameter `token`:

| Endpoint | Who | Content |
|----------|-----|---------|
| `/api/orgs/{slug}/runs/{run_id}/ws` | All signed-in persons of the run, guests included | Notices and state changes of the run |
| `/api/orgs/{slug}/runs/{run_id}/teams/{team_id}/ws` | Members of the team, the coordinator only after **Request help** | Messages of the team chat |

```javascript
const { token } = await fetch('/api/auth/ws-token', { credentials: 'include' })
  .then((r) => r.json());

const ws = new WebSocket(
  `wss://<your-domain>/api/orgs/${slug}/runs/${runId}/ws?token=${token}`
);
```

If the program sends the text `ping`, the server answers `pong`.

## Important endpoints

| Method | Path | Purpose |
|--------|------|---------|
| `POST` | `/api/auth/login` | Sign in, sets the cookie |
| `POST` | `/api/auth/logout` | Sign out |
| `GET` | `/api/auth/me` | Your own account |
| `GET` | `/api/auth/ws-token` | Token for the WebSocket |
| `GET` | `/api/health` | State of the services |
| `POST` | `/api/join/{code}` | Join a run as a guest with a join code |
| `GET` | `/api/orgs/{slug}/rallyes/` | Rallyes of the organization |
| `POST` | `/api/orgs/{slug}/runs/` | Create a run |
| `POST` | `/api/orgs/{slug}/runs/{run_id}/start` | Start a run |
| `POST` | `/api/orgs/{slug}/runs/{run_id}/submissions/` | Send an answer |

The complete list is in `/api/openapi.json`.

## Separation of organizations

Every path below `/api/orgs/{slug}` belongs to exactly one organization. An account reaches only the data of its own organization. The server refuses a request to another organization.
