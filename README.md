<p align="center">
  <img src="docs/assets/tururuta-logo.svg" width="300" alt="Tururuta" />
</p>

# Tururuta Backend

Tururuta is the transport operations API behind company administration, departure planning and seat reservations. It connects reusable route configuration to dated journeys and manages tickets and shipments for those journeys.

The central unit of inventory is **a seat on a route segment of a scheduled departure**. A physical vehicle can operate many departures, and a seat's availability depends on the segment being sold.

[Ecosystem overview](https://github.com/fastuller88/transport-platform) · [Administrative frontend](https://github.com/fastuller88/tururuta-frontend-public) · [Public booking channel](https://github.com/fastuller88/buscarfly-frontend-public)

## Start with the product workflow

The [Tururuta user manual](https://github.com/fastuller88/tururuta-frontend-public/blob/master/docs/user-manual.md) is the first reference for the operator experience: configure places, routes and fares; plan departures; select seats; and manage tickets. The [original manual](https://github.com/fastuller88/tururuta-frontend-public/blob/7031b933308096a41cd9f9a25cd6730347cbbd27/src/components/doc/MainDoc.vue) lives in the frontend repository.

This repository documents the service behind that experience. Follow the [business-rule register](docs/business-rules.md) for observed behavior and component responsibilities, the [document model](docs/data-model.md) for persistence, and the [API catalog](docs/api-reference.md) for request handling.

| Configure | Plan | Reserve and sell | Synchronize |
| --- | --- | --- | --- |
| Companies, places, routes and fares | Templates, timetables and dated departures | Segment inventory, tickets and shipments | Seat-selection events within a departure room |

## Responsibilities

- Maintain company routes, fares, vehicles, drivers, places and reusable departure templates.
- Generate and manage dated departures within timetables.
- Search journeys and represent seat availability for a requested segment.
- Record temporary reservations, ticket sales, cancellations, rebooking and shipments.
- Coordinate seat-change notifications with Socket.IO departure rooms.

## Architecture

```mermaid
flowchart TB
    Admin["Tururuta Frontend"] --> API["Express routes and access middleware"]
    Public["BuscarFly Frontend"] --> API
    Commercial["BuscarFly Backend"] --> API
    API --> Configuration["Company configuration"]
    API --> Planning["Timetables and departures"]
    API --> Sales["Reservations, tickets and shipments"]
    Configuration --> Company[("Companies_ / Company_Places")]
    Planning --> Tours[("Tours")]
    Sales --> Tours
    Sales --> Records[("Payments / Clients / Counters")]
    Admin <-->|"Seat notifications"| Socket["Socket.IO rooms by idTour"]
    Public <-->|"Seat notifications"| Socket
```

The HTTP controllers persist operational data. The historical socket service forwards client notifications; it is not the persistence layer or a guarantee of exclusive reservation.

## Domain structure

A template describes reusable departure settings. A timetable organizes planning. A Tour is a concrete departure with a date, route, vehicle and driver context. Its seats contain segment reservations in `booking_tracks`. Company configuration and dated operational copies serve different purposes.

## Documentation

- [User manual and original screen references](https://github.com/fastuller88/tururuta-frontend-public/blob/master/docs/user-manual.md)
- [Architecture and source map](docs/architecture.md)
- [Business rules and component responsibilities](docs/business-rules.md)
- [MongoDB document model](docs/data-model.md)
- [HTTP API catalog](docs/api-reference.md)
- [Socket event contract](docs/realtime.md)
- [Functional walkthrough guide](docs/verification-plan.md)

## Technology and configuration

Node.js, Express, Mongoose, MongoDB and Socket.IO form the core. The code also uses Moment/Timezone, bcrypt and mail integrations. `app.js` loads models and routes; `server.js` starts HTTP and sockets; `db.js` selects the database connection.

This documentation does not provide verified startup instructions. Prepare isolated configuration, synthetic data and simulated integrations before running the historical application. Existing configuration must not be treated as a reusable example.

## Documentation baseline

Source revision: `797aca048fe0adb4a45607ce24ea7bf8ac6b51ea`. The API catalog is a static inventory; it distinguishes mounted routes, consumers and extracted field candidates. Business-rule entries distinguish domain meaning from source behavior and identify component responsibilities. No application logic is changed by this documentation.

## Configuration

See the [configuration reference](docs/configuration.md) before preparing an isolated demonstration.

## License

Project-authored code and documentation are available under the [ISC License](LICENSE). Third-party dependencies and assets retain their respective licenses and notices; the project license does not relicense them.
