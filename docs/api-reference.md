---
title: API-Referenz
---

# API-Referenz

## Die Beschreibung der API

Die API beschreibt sich selbst. Unter `/api/openapi.json` liefert jede Installation die OpenAPI-Spezifikation als Datei. Sie entsteht aus dem Code und nennt genau die Endpoints, die es gibt, mit Parametern und Antworten.

Lade die Datei in ein Werkzeug deiner Wahl, zum Beispiel einen Swagger-Editor auf deinem Rechner:

```bash
curl -s https://<deine-domain>/api/openapi.json -o openapi.json
```

:::warning `/api/docs` und `/api/redoc` bleiben leer
Beide Seiten laden ihr Skript von einem fremden Server. Die Sicherheitsregeln der API erlauben nur Skripte vom eigenen Server. Der Browser blockiert das Skript deshalb, und die Seite bleibt leer.
:::

## Anmeldung

Die API liest die Anmeldung aus einem Cookie oder aus einem Header.

| Weg | Für wen |
|-----|---------|
| Cookie `access_token` | Den Browser. `POST /api/auth/login` setzt das Cookie, beim Beitritt als Gast setzt es `POST /api/join/{code}`. Das Cookie ist für JavaScript nicht lesbar. |
| Header `Authorization: Bearer <token>` | Andere Programme. Das Token ist der Wert des Cookies `access_token`. Schickt ein Request beides, gilt der Header. |

Hat ein Konto 2FA eingeschaltet, setzt `POST /api/auth/login` noch kein Cookie. Die Antwort trägt dann `status: "2fa_required"`, und `POST /api/auth/2fa/totp/authenticate` schließt die Anmeldung mit dem Code ab.

## WebSocket

Für eine WebSocket-Verbindung holt der Client zuerst ein kurzes Token. Es gilt fünf Minuten:

```
GET /api/auth/ws-token
```

Die Antwort ist `{"token": "…"}`. Der Client hängt das Token als Parameter `token` an die Adresse:

| Endpoint | Wer | Inhalt |
|----------|-----|--------|
| `/api/orgs/{slug}/runs/{run_id}/ws` | Alle angemeldeten Personen des Laufs, Gäste eingeschlossen | Mitteilungen und Statuswechsel des Laufs |
| `/api/orgs/{slug}/runs/{run_id}/teams/{team_id}/ws` | Mitglieder des Teams, die Spielleitung nur nach **Hilfe anfordern** | Nachrichten des Teamchats |

```javascript
const { token } = await fetch('/api/auth/ws-token', { credentials: 'include' })
  .then((r) => r.json());

const ws = new WebSocket(
  `wss://<deine-domain>/api/orgs/${slug}/runs/${runId}/ws?token=${token}`
);
```

Schickt der Client den Text `ping`, antwortet der Server mit `pong`.

## Wichtige Endpoints

| Methode | Pfad | Zweck |
|---------|------|-------|
| `POST` | `/api/auth/login` | Anmelden, setzt das Cookie |
| `POST` | `/api/auth/logout` | Abmelden |
| `GET` | `/api/auth/me` | Das eigene Konto |
| `GET` | `/api/auth/ws-token` | Token für den WebSocket |
| `GET` | `/api/health` | Zustand der Services |
| `POST` | `/api/join/{code}` | Mit einem Beitrittscode als Gast einem Lauf beitreten |
| `GET` | `/api/orgs/{slug}/rallyes/` | Rallyes der Organisation |
| `POST` | `/api/orgs/{slug}/runs/` | Einen Lauf erstellen |
| `POST` | `/api/orgs/{slug}/runs/{run_id}/start` | Einen Lauf starten |
| `POST` | `/api/orgs/{slug}/runs/{run_id}/submissions/` | Eine Antwort senden |

Die vollständige Liste steht in `/api/openapi.json`.

## Trennung der Organisationen

Jeder Pfad unter `/api/orgs/{slug}` gehört zu genau einer Organisation. Ein Konto erreicht nur die Daten seiner eigenen Organisation. Einen Request an eine fremde Organisation lehnt der Server ab.
