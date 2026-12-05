# Verification plan for modernization

These are proposed acceptance scenarios, not executed tests. Characterization tests should first capture current behavior with synthetic fixtures; desired-invariant tests should specify corrections separately. Known inconsistent behavior must not silently become the new specification.


| Rules | Scenario | Acceptance criterion |
| --- | --- | --- |
| BR02 | Planning | A template applied across a date boundary produces the intended local departure and segment times; repeated submissions follow an agreed duplicate policy. |
| BR03, BR04 | Concurrent allocation | Two simultaneous callers cannot both acquire the same seat on overlapping segments; non-overlapping segments behave according to the agreed rule. |
| BR04, BR05 | Expiry | Before, at and after expiration, holding and confirming behave consistently using the server clock. |
| BR06, BR16 | Ownership | A user cannot release another selection or change another company’s resource without an explicit permitted role. |
| BR07 | Idempotent confirmation | Retrying the same confirmation produces one sale/payment outcome; altered totals are rejected or recalculated. |
| BR08 | Cancellation | Cancelling updates the agreed inventory and financial records; no external refund is claimed unless separately confirmed. |
| BR09 | Rebooking failure | Failure at the destination cannot silently lose the original ticket; compensation or atomic behavior is defined. |
| BR10 | Protected deletion | A stale UI object cannot delete a departure that now has protected records; concurrent sale and deletion remain consistent. |
| BR11 | Timetable lifecycle | Deleting or disabling a non-empty timetable follows the defined policy, including concurrent departure creation. |
| BR12, BR13 | Public search | Online eligibility, cutoff and date selection are evaluated consistently; a fixed historical date is isolated from the new rule. |
| BR14 | Shipment persistence | A payment write followed by failed shipment insertion does not return an unqualified success. |
| BR15 | Reconnect | After disconnect/reconnect and duplicate or missed notifications, availability converges to the server state. |
| BR17 | Numbering | Multiple companies and simultaneous first-use calls generate valid unique sequences with the agreed key model. |

## Test layers

1. Pure domain tests for ordered segments, time boundaries and monetary calculations.
2. Persistence tests for concurrent writes and multi-document consistency.
3. API contract tests for roles, company boundaries, validation and response shape.
4. Two-client tests for selection, release, reconnect and refresh behavior.

Use synthetic companies, passengers and departures with no external service calls. Every accepted rule should link to its implementation, test and schema/API implications. Record unresolved product decisions before implementing migrations.
