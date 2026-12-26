# Test notes

| Test | Evidence and outcome |
|---|---|
| Mixed sizes | Customer summary showed Rs. 4,550 including one delivery fee. |
| Exact lookup | A tab at the start of the dummy IDs prevented a match. After cleanup the lookup returned one row. |
| Owner decision | Execution 205 reached notification preparation. The test send was disabled. |
| Sequential retry | Execution 206 stopped at Find Pizza Order. No second write ran. |
| Live delivery | The earlier 360dialog sandbox hit a message limit. A separate Meta Cloud API test returned 131031, Business Account locked. Delivery remains unverified. |

## Before production

- Verify webhook authenticity and owner identity. Test forged commands with local fixtures.
- Test simultaneous confirmations and owner decisions with a persistent unique event key and conditional database writes.
- Keep order state and message delivery state separate. Track provider receipts against message IDs.
- Replay a failed notification without creating another order. Verify receipt on a consenting test device.
- Remove credentials, pinned payloads and personal data before sharing any future workflow export.
