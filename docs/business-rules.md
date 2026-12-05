# Business rules and component responsibilities

This register is the shared domain reference for both Tururuta repositories. **Business meaning** explains the modeled responsibility; **observed** records source behavior with supporting references. This is a static source guide, not a runtime verification report.

## BR01 — Departure identity

- **Business meaning:** A Tour identifies one dated journey, distinct from the vehicle and reusable route.
- **Observed:** Tour stores id_company, id_timetable, departure, shortdate, route, unity and driver.
- **Evidence:** [api/models/lomodeboaTimeTableModel.js:72](https://github.com/fastuller88/tururuta-backend-public/blob/797aca048fe0adb4a45607ce24ea7bf8ac6b51ea/api/models/lomodeboaTimeTableModel.js#L72)

## BR02 — Planning expansion

- **Business meaning:** Templates are applied over a date range inside a timetable.
- **Observed:** The frontend generates listShed; configTours selects route fares and composes segment times including day offsets.
- **Evidence:** [src/components/admin/timetable/TimeTable.vue:523](https://github.com/fastuller88/tururuta-frontend-public/blob/7031b933308096a41cd9f9a25cd6730347cbbd27/src/components/admin/timetable/TimeTable.vue#L523); [api/controllers/lomodeboaTimeTableController.js:162](https://github.com/fastuller88/tururuta-backend-public/blob/797aca048fe0adb4a45607ce24ea7bf8ac6b51ea/api/controllers/lomodeboaTimeTableController.js#L162)

## BR03 — Seat inventory

- **Business meaning:** Availability belongs to a seat and a route segment on a departure.
- **Observed:** Seats embed multiple booking_tracks. The frontend interprets tracks for display; the reservation handler compares tracks when processing a selection.
- **Evidence:** [api/controllers/lomodeboaHorarioListController.js:702](https://github.com/fastuller88/tururuta-backend-public/blob/797aca048fe0adb4a45607ce24ea7bf8ac6b51ea/api/controllers/lomodeboaHorarioListController.js#L702); [src/components/admin/booking/Booking.vue:556](https://github.com/fastuller88/tururuta-frontend-public/blob/7031b933308096a41cd9f9a25cd6730347cbbd27/src/components/admin/booking/Booking.vue#L556)

## BR04 — Temporary holds

- **Business meaning:** Selecting a seat creates a temporary checking reservation.
- **Observed:** Seat.vue sends seat, track, seller and code. Backend sets time_expire and id_ticket.
- **Evidence:** [api/controllers/lomodeboaHorarioListController.js:624](https://github.com/fastuller88/tururuta-backend-public/blob/797aca048fe0adb4a45607ce24ea7bf8ac6b51ea/api/controllers/lomodeboaHorarioListController.js#L624); [src/components/bus_types/Seat.vue:85](https://github.com/fastuller88/tururuta-frontend-public/blob/7031b933308096a41cd9f9a25cd6730347cbbd27/src/components/bus_types/Seat.vue#L85)

## BR05 — Expiry and cleanup

- **Business meaning:** Expired temporary selections should cease occupying inventory.
- **Observed:** getSeatsOfTour calls cleanSeatsExpirate; cleanup also removes matching active selections for the current seller/code/segment under its predicate.
- **Evidence:** [api/controllers/lomodeboaHorarioListController.js:756](https://github.com/fastuller88/tururuta-backend-public/blob/797aca048fe0adb4a45607ce24ea7bf8ac6b51ea/api/controllers/lomodeboaHorarioListController.js#L756); [api/controllers/lomodeboaHorarioListController.js:836](https://github.com/fastuller88/tururuta-backend-public/blob/797aca048fe0adb4a45607ce24ea7bf8ac6b51ea/api/controllers/lomodeboaHorarioListController.js#L836)

## BR06 — Release

- **Business meaning:** Deselecting a temporary seat requests its removal.
- **Observed:** unBookingSeat pulls booking_tracks by name for the selected seat; the frontend decides when to offer release.
- **Evidence:** [api/controllers/lomodeboaHorarioListController.js:1227](https://github.com/fastuller88/tururuta-backend-public/blob/797aca048fe0adb4a45607ce24ea7bf8ac6b51ea/api/controllers/lomodeboaHorarioListController.js#L1227); [src/components/bus_types/Seat.vue:145](https://github.com/fastuller88/tururuta-frontend-public/blob/7031b933308096a41cd9f9a25cd6730347cbbd27/src/components/bus_types/Seat.vue#L145)

## BR07 — Sale confirmation

- **Business meaning:** A confirmed sale associates passengers, ticket codes and payment records with reservations.
- **Observed:** payBooking validates candidates, marks tracks paid, creates Payments and inserts new Clients. This is payment recording, not evidence of a payment-provider charge.
- **Evidence:** [api/controllers/lomodeboaHorarioListController.js:1042](https://github.com/fastuller88/tururuta-backend-public/blob/797aca048fe0adb4a45607ce24ea7bf8ac6b51ea/api/controllers/lomodeboaHorarioListController.js#L1042); [api/controllers/lomodeboaHorarioListController.js:1102](https://github.com/fastuller88/tururuta-backend-public/blob/797aca048fe0adb4a45607ce24ea7bf8ac6b51ea/api/controllers/lomodeboaHorarioListController.js#L1102)

## BR08 — Cancellation

- **Business meaning:** A ticket can move to cancelled while retaining its record.
- **Observed:** cancelTicket sets status cancelled; embedded payment statuses become changed and value fields are adjusted.
- **Evidence:** [api/controllers/lomodeboaHorarioListController.js:532](https://github.com/fastuller88/tururuta-backend-public/blob/797aca048fe0adb4a45607ce24ea7bf8ac6b51ea/api/controllers/lomodeboaHorarioListController.js#L532)

## BR09 — Rebooking

- **Business meaning:** A ticket may be moved to another seat/departure context.
- **Observed:** reBooking removes the old booking track then updates a target track using newBkt.
- **Evidence:** [api/controllers/lomodeboaHorarioListController.js:1277](https://github.com/fastuller88/tururuta-backend-public/blob/797aca048fe0adb4a45607ce24ea7bf8ac6b51ea/api/controllers/lomodeboaHorarioListController.js#L1277)

## BR10 — Protected departure deletion

- **Business meaning:** The UI intends to prevent deleting departures with paid tickets.
- **Observed:** Single deletion checks seats in the submitted tour object. Date-range deletion first loads Tours. Both use the helper counting is_payment.
- **Evidence:** [src/components/admin/timetable/DayTimeTable.vue:559](https://github.com/fastuller88/tururuta-frontend-public/blob/7031b933308096a41cd9f9a25cd6730347cbbd27/src/components/admin/timetable/DayTimeTable.vue#L559); [api/controllers/lomodeboaTimeTableController.js:652](https://github.com/fastuller88/tururuta-backend-public/blob/797aca048fe0adb4a45607ce24ea7bf8ac6b51ea/api/controllers/lomodeboaTimeTableController.js#L652); [api/controllers/lomodeboaTimeTableController.js:601](https://github.com/fastuller88/tururuta-backend-public/blob/797aca048fe0adb4a45607ce24ea7bf8ac6b51ea/api/controllers/lomodeboaTimeTableController.js#L601)

## BR11 — Timetable lifecycle

- **Business meaning:** An empty timetable can be removed or change its active state.
- **Observed:** deleteEmptyTimeTable and changeSatusTimeTable call hasTourTimetable before updating the embedded company timetable.
- **Evidence:** [api/controllers/lomodeboaTimeTableController.js:738](https://github.com/fastuller88/tururuta-backend-public/blob/797aca048fe0adb4a45607ce24ea7bf8ac6b51ea/api/controllers/lomodeboaTimeTableController.js#L738)

## BR12 — Internet sales

- **Business meaning:** The public channel requests a view intended for online sale.
- **Observed:** BuscarFly sends global=true. findTrack derives isActiveSaleInternet from a fare type and evaluates the date/flag condition.
- **Evidence:** [api/controllers/lomodeboaHorarioListController.js:802](https://github.com/fastuller88/tururuta-backend-public/blob/797aca048fe0adb4a45607ce24ea7bf8ac6b51ea/api/controllers/lomodeboaHorarioListController.js#L802)

## BR13 — Search dates

- **Business meaning:** Journey search uses origin, destination, date and optional company.
- **Observed:** searchSchedules actively remaps requested dates into December 2019 through changeDateToDayDecember2019.
- **Evidence:** [api/controllers/lomodeboaHorarioListController.js:20](https://github.com/fastuller88/tururuta-backend-public/blob/797aca048fe0adb4a45607ce24ea7bf8ac6b51ea/api/controllers/lomodeboaHorarioListController.js#L20); [api/controllers/lomodeboaHorarioListController.js:37](https://github.com/fastuller88/tururuta-backend-public/blob/797aca048fe0adb4a45607ce24ea7bf8ac6b51ea/api/controllers/lomodeboaHorarioListController.js#L37)

## BR14 — Shipments

- **Business meaning:** A shipment belongs to a departure and segment with sender, recipient and payment information.
- **Observed:** The controller composes shipment/payment records and a sequence-based code and requests insertion into the departure.
- **Evidence:** [api/controllers/lomodeboaShipmentController.js:20](https://github.com/fastuller88/tururuta-backend-public/blob/797aca048fe0adb4a45607ce24ea7bf8ac6b51ea/api/controllers/lomodeboaShipmentController.js#L20)

## BR15 — Realtime room

- **Business meaning:** Clients viewing a departure exchange selection updates in its room.
- **Observed:** ROOM uses idTour; SEND_MESSAGE forwards a seat or empty refresh signal. Client code triggers notification after HTTP response.
- **Evidence:** [server.js:25](https://github.com/fastuller88/tururuta-backend-public/blob/797aca048fe0adb4a45607ce24ea7bf8ac6b51ea/server.js#L25); [src/components/admin/booking/Booking.vue:583](https://github.com/fastuller88/tururuta-frontend-public/blob/7031b933308096a41cd9f9a25cd6730347cbbd27/src/components/admin/booking/Booking.vue#L583)

## BR16 — Company boundaries

- **Business meaning:** Configuration and operational records are associated with a transport company.
- **Observed:** Models and requests carry company identifiers; middleware checks roles.
- **Evidence:** [api/services/middleware.js:63](https://github.com/fastuller88/tururuta-backend-public/blob/797aca048fe0adb4a45607ce24ea7bf8ac6b51ea/api/services/middleware.js#L63); [api/models/lomodeboaUserModel.js:1](https://github.com/fastuller88/tururuta-backend-public/blob/797aca048fe0adb4a45607ce24ea7bf8ac6b51ea/api/models/lomodeboaUserModel.js#L1)

## BR17 — Ticket numbering

- **Business meaning:** Tickets and shipments use named counters and a generated suffix.
- **Observed:** The numbering helper queries Counters using a sequence name and company context; callers use the resulting sequence to compose ticket or shipment codes.
- **Evidence:** [api/controllers/helpers.js:1](https://github.com/fastuller88/tururuta-backend-public/blob/797aca048fe0adb4a45607ce24ea7bf8ac6b51ea/api/controllers/helpers.js#L1); [api/controllers/lomodeboaHorarioListController.js:1102](https://github.com/fastuller88/tururuta-backend-public/blob/797aca048fe0adb4a45607ce24ea7bf8ac6b51ea/api/controllers/lomodeboaHorarioListController.js#L1102)

## Conceptual lifecycle

```mermaid
stateDiagram-v2
    [*] --> Available
    Available --> Checking: Temporary selection
    Checking --> Available: Release or expiry
    Checking --> Paid: Confirm sale
    Paid --> Cancelled: Cancel ticket
```

Available means the absence of an occupying reservation for the relevant segment. The diagram is a conceptual view, not a complete status enum. `is_payment`, status, expiry and embedded payment status are separate fields in the source.

