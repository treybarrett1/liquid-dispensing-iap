# IAP observability · prompt and diff log

**Charles Barrett** · Individual App Project · November 4, 2026

## Prompt received

> Make your app observable, and write down how to deal with it when it misbehaves.
>
> Add structured logging to your app — machine-parseable records with consistent fields, not free-text print statements.
> Include whatever correlating identifier makes sense for your app so that one operation can be traced through the log.
> Write one runbook entry for a failure your app could plausibly have: the symptom as an operator would first see it, how to confirm the diagnosis, and what to do about it.
> Write the runbook entry for someone who is not you, at an hour when you are not available.

Requested evidence included sample log lines, a committed runbook, the repository URL, and this prompt-and-diff log. Follow-up from Charles Barrett: “this is for IAP not team”.

## Resulting changes

| Change | Where to inspect it |
| --- | --- |
| Codex added JSON Lines output, a server-generated request ID exposed as a response header, SQLite readback events with the durable run ID, and structured failure records. The prior ready event retains the fields used by launchers. | [Exact implementation diff against the M7 baseline](https://github.com/treybarrett1/liquid-dispensing-iap/commit/8b4ecbb36cb56786b53db68659105baf29c79463) |
| Captured the built service creating a pending record, rejecting a second save, cancelling the first record, and accepting a retry. | [12 emitted JSON lines](sample.jsonl) |
| Wrote the operator procedure for a rejected save, including how to recognize a duplicate click, when to cancel, and how to verify recovery. | [Runbook](RUNBOOK.md) |

**Repository:** https://github.com/treybarrett1/liquid-dispensing-iap · **Submission branch:** `m8-observability` · **M7 baseline:** `1d6925120c7211872ae2ad7f00c657f2f6f4e559`.

## Read or reproduce the evidence

Every application log line on stdout is a JSON object. The common fields are the UTC timestamp, severity (`level`), event name, server instance UUID, request UUID, durable run UUID, operation, HTTP status, and detail. Null means the value is unavailable at that stage. The startup event also carries the listening URL, database path and recovery count.

The first three sample lines share request ID `f3bcd31e-3747-4fbf-b2bf-3fe3b24ab59b`. The first line records the incoming create. The second identifies the row SQLite returned as Pending. The third records HTTP 201 with the same run ID. Lines 4–6 show the rejected create. Lines 7–9 link the cancellation back to the first run ID. Lines 10–12 show the successful retry with a new run ID.

To capture a fresh trace on a development machine, use Node.js 24 and run `npm ci` and `npm run build` at the repository root. In PowerShell, start an isolated copy with the following commands. Keep the window open. Each invocation uses a fresh database under the temporary directory.

```powershell
$env:IAP_DB_PATH = Join-Path ([System.IO.Path]::GetTempPath()) ("iap-trace-" + [guid]::NewGuid() + ".sqlite")
$env:PORT = "0"
node dist/server.js | Tee-Object -FilePath ./iap.jsonl
```

Open the URL printed in the ready event. Save 120 mL with 150 mL usable capacity, click save again, cancel the pending card, then repeat the original save. Filter the log by the response's X-Request-Id as shown in the runbook. The committed sample contains the four write requests from an isolated HTTP run. Browser reads will produce additional lines.

## Verification performed

- Built the production server and browser assets with Node.js 24.22.1.
- Passed 23 Vitest tests, 27 M6 Node tests, and both Playwright tests. The browser suite used the repository's Chromium executable override with a separately installed headless Chromium.
- Parsed every captured line as JSON. Checked that the four response headers matched four distinct request IDs, each trace had the expected event order and terminal status (201, 409, 200, 201), and the final history contained the original cancelled row and one new pending row.
