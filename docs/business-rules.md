# Business rules and migration decisions

This register is the shared domain reference for both Tururuta repositories. **Observed** describes code, **business meaning** describes the modeled responsibility, and **decision** identifies what must be settled or strengthened before modernization. Static behavior is not automatically a rule to preserve. Security-specific findings remain in the private audit.

## BR01 — Departure identity

- **Business meaning:** A Tour identifies one dated journey, distinct from the vehicle and reusable route.
- **Observed:** Tour stores id_company, id_timetable, departure, shortdate, route, unity and driver.
- **Evidence:** [api/models/lomodeboaTimeTableModel.js:72](https://github.com/fastuller88/tururuta-backend/blob/797aca048fe0adb4a45607ce24ea7bf8ac6b51ea/api/models/lomodeboaTimeTableModel.js#L72)
- **Migration decision:** Preserve identifiers and snapshot meanings; decide how configuration changes affect existing departures.

## BR02 — Planning expansion

- **Business meaning:** Templates are applied over a date range inside a timetable.
- **Observed:** The frontend generates listShed; configTours selects route fares and composes segment times including day offsets.
- **Evidence:** [src/components/admin/timetable/TimeTable.vue:523](https://github.com/fastuller88/tururuta-frontend/blob/7031b933308096a41cd9f9a25cd6730347cbbd27/src/components/admin/timetable/TimeTable.vue#L523); [api/controllers/lomodeboaTimeTableController.js:162](https://github.com/fastuller88/tururuta-backend/blob/797aca048fe0adb4a45607ce24ea7bf8ac6b51ea/api/controllers/lomodeboaTimeTableController.js#L162)
- **Migration decision:** Define timezone, date boundaries, duplicate-departure policy and treatment of past dates.

## BR03 — Seat inventory

- **Business meaning:** Availability belongs to a seat and a route segment on a departure.
- **Observed:** Seats embed multiple booking_tracks. UI overlap checks and the reservation-write comparison are not equivalent.
- **Evidence:** [api/controllers/lomodeboaHorarioListController.js:702](https://github.com/fastuller88/tururuta-backend/blob/797aca048fe0adb4a45607ce24ea7bf8ac6b51ea/api/controllers/lomodeboaHorarioListController.js#L702); [src/components/admin/booking/Booking.vue:556](https://github.com/fastuller88/tururuta-frontend/blob/7031b933308096a41cd9f9a25cd6730347cbbd27/src/components/admin/booking/Booking.vue#L556)
- **Migration decision:** Define ordered segments and overlap once; adjacent non-overlapping segments and reversed routes need explicit cases.

## BR04 — Temporary holds

- **Business meaning:** Selecting a seat creates a temporary checking reservation.
- **Observed:** Seat.vue sends seat, track, seller and code. Backend sets time_expire and id_ticket; availability read and write are separate.
- **Evidence:** [api/controllers/lomodeboaHorarioListController.js:624](https://github.com/fastuller88/tururuta-backend/blob/797aca048fe0adb4a45607ce24ea7bf8ac6b51ea/api/controllers/lomodeboaHorarioListController.js#L624); [src/components/bus_types/Seat.vue:85](https://github.com/fastuller88/tururuta-frontend/blob/7031b933308096a41cd9f9a25cd6730347cbbd27/src/components/bus_types/Seat.vue#L85)
- **Migration decision:** Define ownership, lifetime and exclusive acquisition under simultaneous requests; do not preserve read/write races.

## BR05 — Expiry and cleanup

- **Business meaning:** Expired temporary selections should cease occupying inventory.
- **Observed:** getSeatsOfTour calls cleanSeatsExpirate; cleanup also removes matching active selections for the current seller/code/segment under its predicate.
- **Evidence:** [api/controllers/lomodeboaHorarioListController.js:756](https://github.com/fastuller88/tururuta-backend/blob/797aca048fe0adb4a45607ce24ea7bf8ac6b51ea/api/controllers/lomodeboaHorarioListController.js#L756); [api/controllers/lomodeboaHorarioListController.js:836](https://github.com/fastuller88/tururuta-backend/blob/797aca048fe0adb4a45607ce24ea7bf8ac6b51ea/api/controllers/lomodeboaHorarioListController.js#L836)
- **Migration decision:** Separate reading availability, releasing own selections and expiry cleanup; specify time units and whether reads may mutate state.

## BR06 — Release

- **Business meaning:** Deselecting a temporary seat requests its removal.
- **Observed:** unBookingSeat pulls booking_tracks by name for the selected seat; the frontend decides when to offer release.
- **Evidence:** [api/controllers/lomodeboaHorarioListController.js:1227](https://github.com/fastuller88/tururuta-backend/blob/797aca048fe0adb4a45607ce24ea7bf8ac6b51ea/api/controllers/lomodeboaHorarioListController.js#L1227); [src/components/bus_types/Seat.vue:145](https://github.com/fastuller88/tururuta-frontend/blob/7031b933308096a41cd9f9a25cd6730347cbbd27/src/components/bus_types/Seat.vue#L145)
- **Migration decision:** Require ownership and allowed state on the server; releasing an already released hold should have a defined result.

## BR07 — Sale confirmation

- **Business meaning:** A confirmed sale associates passengers, ticket codes and payment records with reservations.
- **Observed:** payBooking validates candidates, marks tracks paid, creates Payments and inserts new Clients. This is payment recording, not evidence of a payment-provider charge.
- **Evidence:** [api/controllers/lomodeboaHorarioListController.js:1042](https://github.com/fastuller88/tururuta-backend/blob/797aca048fe0adb4a45607ce24ea7bf8ac6b51ea/api/controllers/lomodeboaHorarioListController.js#L1042); [api/controllers/lomodeboaHorarioListController.js:1102](https://github.com/fastuller88/tururuta-backend/blob/797aca048fe0adb4a45607ce24ea7bf8ac6b51ea/api/controllers/lomodeboaHorarioListController.js#L1102)
- **Migration decision:** Define authoritative price, seller identity, idempotency and consistency across documents; validate expiry and ownership at confirmation.

## BR08 — Cancellation

- **Business meaning:** A ticket can move to cancelled while retaining its record.
- **Observed:** cancelTicket sets status cancelled; embedded payment statuses become changed and value fields are adjusted. The standalone payment update is commented.
- **Evidence:** [api/controllers/lomodeboaHorarioListController.js:532](https://github.com/fastuller88/tururuta-backend/blob/797aca048fe0adb4a45607ce24ea7bf8ac6b51ea/api/controllers/lomodeboaHorarioListController.js#L532)
- **Migration decision:** Decide refund policy and reconciliation; do not describe the current operation as an external refund.

## BR09 — Rebooking

- **Business meaning:** A ticket may be moved to another seat/departure context.
- **Observed:** reBooking removes the old booking track then updates a target track using newBkt; failure compensation is not explicit in this function.
- **Evidence:** [api/controllers/lomodeboaHorarioListController.js:1277](https://github.com/fastuller88/tururuta-backend/blob/797aca048fe0adb4a45607ce24ea7bf8ac6b51ea/api/controllers/lomodeboaHorarioListController.js#L1277)
- **Migration decision:** Define destination reservation requirements, fare difference and atomicity/compensation before migration.

## BR10 — Protected departure deletion

- **Business meaning:** The UI intends to prevent deleting departures with paid tickets.
- **Observed:** Single deletion checks seats in the submitted tour object. Date-range deletion first loads Tours. Both use the helper counting is_payment.
- **Evidence:** [src/components/admin/timetable/DayTimeTable.vue:559](https://github.com/fastuller88/tururuta-frontend/blob/7031b933308096a41cd9f9a25cd6730347cbbd27/src/components/admin/timetable/DayTimeTable.vue#L559); [api/controllers/lomodeboaTimeTableController.js:652](https://github.com/fastuller88/tururuta-backend/blob/797aca048fe0adb4a45607ce24ea7bf8ac6b51ea/api/controllers/lomodeboaTimeTableController.js#L652); [api/controllers/lomodeboaTimeTableController.js:601](https://github.com/fastuller88/tururuta-backend/blob/797aca048fe0adb4a45607ce24ea7bf8ac6b51ea/api/controllers/lomodeboaTimeTableController.js#L601)
- **Migration decision:** Check current stored state with company ownership and concurrent-sale protection; decide whether holds and shipments also prevent deletion.

## BR11 — Timetable lifecycle

- **Business meaning:** An empty timetable can be removed or change its active state.
- **Observed:** deleteEmptyTimeTable and changeSatusTimeTable call hasTourTimetable before updating the embedded company timetable.
- **Evidence:** [api/controllers/lomodeboaTimeTableController.js:738](https://github.com/fastuller88/tururuta-backend/blob/797aca048fe0adb4a45607ce24ea7bf8ac6b51ea/api/controllers/lomodeboaTimeTableController.js#L738)
- **Migration decision:** Define empty as a persisted condition, account for simultaneous insertion, and preserve the distinction from deleting departures.

## BR12 — Internet sales

- **Business meaning:** The public channel requests a view intended for online sale.
- **Observed:** BuscarFly sends global=true. findTrack derives isActiveSaleInternet from a fare type; its date/flag condition should be characterized before replacement.
- **Evidence:** [api/controllers/lomodeboaHorarioListController.js:802](https://github.com/fastuller88/tururuta-backend/blob/797aca048fe0adb4a45607ce24ea7bf8ac6b51ea/api/controllers/lomodeboaHorarioListController.js#L802)
- **Migration decision:** Specify online-sale eligibility, cutoff and future-date behavior independently of client parameters.

## BR13 — Search dates

- **Business meaning:** Journey search uses origin, destination, date and optional company.
- **Observed:** searchSchedules actively remaps requested dates into December 2019 through changeDateToDayDecember2019.
- **Evidence:** [api/controllers/lomodeboaHorarioListController.js:20](https://github.com/fastuller88/tururuta-backend/blob/797aca048fe0adb4a45607ce24ea7bf8ac6b51ea/api/controllers/lomodeboaHorarioListController.js#L20); [api/controllers/lomodeboaHorarioListController.js:37](https://github.com/fastuller88/tururuta-backend/blob/797aca048fe0adb4a45607ce24ea7bf8ac6b51ea/api/controllers/lomodeboaHorarioListController.js#L37)
- **Migration decision:** Treat fixed-date behavior as historical behavior to isolate, not a general transport rule to carry into the new system.

## BR14 — Shipments

- **Business meaning:** A shipment belongs to a departure and segment with sender, recipient and payment information.
- **Observed:** The controller composes shipment/payment records and a sequence-based code; final insertion into the departure is not awaited in the outer flow.
- **Evidence:** [api/controllers/lomodeboaShipmentController.js:20](https://github.com/fastuller88/tururuta-backend/blob/797aca048fe0adb4a45607ce24ea7bf8ac6b51ea/api/controllers/lomodeboaShipmentController.js#L20)
- **Migration decision:** Define persistence success, pricing and shipment lifecycle; avoid treating payment creation alone as shipment completion.

## BR15 — Realtime room

- **Business meaning:** Clients viewing a departure exchange selection updates in its room.
- **Observed:** ROOM uses idTour; SEND_MESSAGE forwards a seat or empty refresh signal. Client code triggers notification after HTTP response.
- **Evidence:** [server.js:25](https://github.com/fastuller88/tururuta-backend/blob/797aca048fe0adb4a45607ce24ea7bf8ac6b51ea/server.js#L25); [src/components/admin/booking/Booking.vue:583](https://github.com/fastuller88/tururuta-frontend/blob/7031b933308096a41cd9f9a25cd6730347cbbd27/src/components/admin/booking/Booking.vue#L583)
- **Migration decision:** Persist first, then publish authoritative events; define room authorization, event identity and reconnect reconciliation.

## BR16 — Company boundaries

- **Business meaning:** Configuration and operational records are associated with a transport company.
- **Observed:** Models and requests carry company identifiers; middleware checks roles. That does not establish ownership for every controller.
- **Evidence:** [api/services/middleware.js:63](https://github.com/fastuller88/tururuta-backend/blob/797aca048fe0adb4a45607ce24ea7bf8ac6b51ea/api/services/middleware.js#L63); [api/models/lomodeboaUserModel.js:1](https://github.com/fastuller88/tururuta-backend/blob/797aca048fe0adb4a45607ce24ea7bf8ac6b51ea/api/models/lomodeboaUserModel.js#L1)
- **Migration decision:** Define company context from authenticated identity and explicit cross-company channel privileges.

## BR17 — Ticket numbering

- **Business meaning:** Tickets and shipments use named counters and a generated suffix.
- **Observed:** helpers queries Counters by sequenceName and company field; callers use a companyId property while helper reads idCompany.
- **Evidence:** [api/controllers/helpers.js:1](https://github.com/fastuller88/tururuta-backend/blob/797aca048fe0adb4a45607ce24ea7bf8ac6b51ea/api/controllers/helpers.js#L1); [api/controllers/lomodeboaHorarioListController.js:1102](https://github.com/fastuller88/tururuta-backend/blob/797aca048fe0adb4a45607ce24ea7bf8ac6b51ea/api/controllers/lomodeboaHorarioListController.js#L1102)
- **Migration decision:** Resolve identifier naming and counter key design; prove uniqueness across companies and concurrent creation.

## Conceptual lifecycle

```mermaid
stateDiagram-v2
    [*] --> Available
    Available --> Checking: Temporary selection
    Checking --> Available: Release or expiry
    Checking --> Paid: Confirm sale
    Paid --> Cancelled: Cancel ticket
```

Available means the absence of an occupying reservation for the relevant segment. The diagram is a conceptual view, not a complete status enum. `is_payment`, status, expiry and embedded payment status must be reconciled explicitly; they are separate fields in the source.

## Decisions requiring product validation

- Whether a temporary hold or shipment blocks departure deletion.
- Whether rebooking retains the ticket identity and how fare differences are handled.
- Whether cancellation implies refund, credit or only inventory/state change.
- Which overlapping or adjacent segments can share a seat.
- Whether overbooking is supported and what its limit means.
- How prices, currencies, rounding and online-sale cutoffs are determined.
- What reconnecting clients should see when their previous holds remain valid.

These decisions are intentionally not invented from UI labels or comments.
