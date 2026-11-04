# “Save pending record” refuses a new entry

After you enter a target and capacity and click **Save pending record**, the page says **“Cancel the pending record before creating another.”** The new entry does not appear under **Saved on this computer**.

## Confirm what happened

1. Click **Refresh history**. Find the card marked **Pending**. Copy its full **Run ID**, target, and capacity. A previous click may already have saved the entry you wanted.
2. To check the rejected save, open the browser's developer tools, select **Network**, and inspect the failed **POST /api/runs** if it was captured. Its status should be **409**. Copy **X-Request-Id** from the response headers. If the Network tab missed it, use the time of the failure to find the corresponding log record.
3. Look in the terminal running the server, or in the file collecting the server's standard output. Find the JSON record with that request ID, event `request.failed`, operation `run.create`, and status `409`. Its `detail` should match the message above. The rejected request has a null `runId` because it did not create a row. For a previously captured JSONL file, this PowerShell command shows one whole request:

   ```powershell
   $requestId = Read-Host 'Paste the X-Request-Id'
   Get-Content ./iap.jsonl | ForEach-Object { $_ | ConvertFrom-Json } | Where-Object requestId -eq $requestId
   ```

## Resolve and verify

- **The pending entry is the intended one.** Keep it. Verify its ID, target, and capacity after refreshing. A second save would duplicate the request.
- **The pending entry was abandoned.** Confirm with the operator who owns it, then click **Cancel record** on that specific card. Refresh and verify the same ID now shows **Cancelled** with reason **operator_cancelled**. Save the intended entry once. Refresh again. The new card should be **Pending** with a new ID and the intended target and capacity. Its create trace should end with HTTP **201**.
- **Ownership is unclear, no Pending card appears, or the save still fails.** Leave the history intact. Give the project maintainer the time, server instance, request ID, full run ID if available, and matching JSON lines. A different HTTP status or error message needs a separate diagnosis.

Keep the current server running during diagnosis. Restarting it marks a pending record **Failed / interrupted**, which changes the evidence you are inspecting.
