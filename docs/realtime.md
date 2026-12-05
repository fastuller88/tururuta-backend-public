# Socket.IO contract

Socket.IO is attached to the server in [server.js:7](https://github.com/fastuller88/tururuta-backend/blob/797aca048fe0adb4a45607ce24ea7bf8ac6b51ea/server.js#L7). The room key is a departure identifier, `idTour`. Clients may display different segments of the same departure.


| Direction | Event | Payload / effect |
| --- | --- | --- |
| Client → server | ROOM | Departure ID; server joins its string representation. |
| Server → clients | USER_JOINED | user and room; current implementation broadcasts with io.emit. |
| Client → server | SEND_MESSAGE | room plus optional seat wrapper. |
| Server → room | MESSAGE | Nested seat object when supplied, otherwise an empty refresh signal. |
| Server → clients | userJoin / userDisconnect | Socket identifier notifications. |



```mermaid
sequenceDiagram
    participant A as Selecting client
    participant API as HTTP API
    participant S as Socket.IO
    participant B as Other departure clients
    A->>API: Reserve seat and segment
    API-->>A: Response
    A->>S: SEND_MESSAGE with room and seat
    S-->>B: MESSAGE
    B->>B: Filter against selected segment and redraw
    A->>API: Release selected hold
    API-->>A: Response
    A->>S: SEND_MESSAGE with room only
    S-->>B: Empty MESSAGE
    B->>API: Reload seats
```

Source: [src/components/admin/booking/Booking.vue:583](https://github.com/fastuller88/tururuta-frontend/blob/7031b933308096a41cd9f9a25cd6730347cbbd27/src/components/admin/booking/Booking.vue#L583). This sequence describes historical notification ordering; the HTTP response must not be assumed to confirm every underlying write. Event emission is client-driven. For modernization, define server-owned publication after persistence, room access, duplicate-event handling and reconnect resynchronization.
