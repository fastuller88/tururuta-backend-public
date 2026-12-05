# Backend architecture and source map

## Entry points


| File | Responsibility |
| --- | --- |
| [app.js:1](https://github.com/fastuller88/tururuta-backend-public/blob/797aca048fe0adb4a45607ce24ea7bf8ac6b51ea/app.js#L1) | Registers Mongoose models and Express route modules; configures body parsing, uploads and CORS. |
| [server.js:1](https://github.com/fastuller88/tururuta-backend-public/blob/797aca048fe0adb4a45607ce24ea7bf8ac6b51ea/server.js#L1) | Starts HTTP and Socket.IO; manages room joins and notification forwarding. |
| [db.js:1](https://github.com/fastuller88/tururuta-backend-public/blob/797aca048fe0adb4a45607ce24ea7bf8ac6b51ea/db.js#L1) | Selects the MongoDB connection. |
| [api/services/middleware.js:63](https://github.com/fastuller88/tururuta-backend-public/blob/797aca048fe0adb4a45607ce24ea7bf8ac6b51ea/api/services/middleware.js#L63) | Route-level user status and role checks. |



## Application modules


| Area | Source | Documents |
| --- | --- | --- |
| Company configuration | [api/controllers/admin/lomodeboaAdminController.js:1](https://github.com/fastuller88/tururuta-backend-public/blob/797aca048fe0adb4a45607ce24ea7bf8ac6b51ea/api/controllers/admin/lomodeboaAdminController.js#L1) | Companies_: routes, drivers, vehicles, templates and fares |
| Places | [api/controllers/lomodeboaPlaceListController.js:1](https://github.com/fastuller88/tururuta-backend-public/blob/797aca048fe0adb4a45607ce24ea7bf8ac6b51ea/api/controllers/lomodeboaPlaceListController.js#L1) | Company_Places and geographic catalogs |
| Planning | [api/controllers/lomodeboaTimeTableController.js:1](https://github.com/fastuller88/tururuta-backend-public/blob/797aca048fe0adb4a45607ce24ea7bf8ac6b51ea/api/controllers/lomodeboaTimeTableController.js#L1) | Companies_ timetable configuration and Tours |
| Reservations and tickets | [api/controllers/lomodeboaHorarioListController.js:1](https://github.com/fastuller88/tururuta-backend-public/blob/797aca048fe0adb4a45607ce24ea7bf8ac6b51ea/api/controllers/lomodeboaHorarioListController.js#L1) | Tours.seats.booking_tracks, Payments, Clients and Counters |
| Shipments | [api/controllers/lomodeboaShipmentController.js:1](https://github.com/fastuller88/tururuta-backend-public/blob/797aca048fe0adb4a45607ce24ea7bf8ac6b51ea/api/controllers/lomodeboaShipmentController.js#L1) | Tours.shipments and Payments |
| Public company directory | [api/controllers/global/lomodeboaGlobalController.js:1](https://github.com/fastuller88/tururuta-backend-public/blob/797aca048fe0adb4a45607ce24ea7bf8ac6b51ea/api/controllers/global/lomodeboaGlobalController.js#L1) | Reduced company projection for BuscarFly |
| Staff | [api/controllers/lomodeboaUserListController.js:1](https://github.com/fastuller88/tururuta-backend-public/blob/797aca048fe0adb4a45607ce24ea7bf8ac6b51ea/api/controllers/lomodeboaUserListController.js#L1) | Users and company membership |



## Planning flow

```mermaid
sequenceDiagram
    participant UI as Timetable screen
    participant API as Planning controller
    participant Config as Companies_
    participant Trips as Tours
    UI->>UI: Expand template over date range
    UI->>API: Submit proposed departures
    API->>Config: Read route and selected fare
    Config-->>API: Company configuration
    API->>API: Compose segment times and dated route context
    API->>Trips: Insert departures
    API-->>UI: Return result
```

The configuration-to-operation boundary is important: a Tour stores route, driver, vehicle and company snapshots. A migration must decide which later configuration changes propagate to existing Tours.

## Access and consumers

Tururuta Frontend is the administrative consumer. BuscarFly Frontend directly consumes selected catalog, search and seat endpoints. BuscarFly Backend contains the transport-sale integration and a places lookup for sitemap generation. Some catalog operations are public by design; authentication is not automatically required for every read. Each response still needs a deliberately bounded representation.

See the [API inventory](api-reference.md) for each route's actual middleware and consumer evidence. A role check is not itself a definition of company ownership rules.

## Coexisting model generations

The source contains both `Companies` / `Trayectos` / `Horarios` / `Booking` / `VirtualTransport` and the more detailed `Companies_` / `Tours` operation model. Do not equate identical business terms across those model generations or remove routes solely because one frontend has no caller.
