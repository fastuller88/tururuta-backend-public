# MongoDB document model

The operational model combines references with embedded documents. The diagram uses logical field names rather than inferred MongoDB collection names. Mongoose refs do not imply database-enforced foreign keys.

```mermaid
flowchart TB
    Users["Users"] -->|"company ref"| Companies["Companies_"]
    Places["Company_Places"] -->|"id_company ref"| Companies
    Clients["Clients"] -->|"id_company ref"| Companies
    Tours["Tours"] -->|"id_company ref"| Companies
    Tours -->|"embedded"| Seats["seats[]"]
    Seats -->|"embedded"| Tracks["booking_tracks[]"]
    Tours -->|"embedded"| Shipments["shipments[]"]
    Tracks -->|"seller ref"| Users
    Tracks -->|"payments[].id_payment ref"| Payments["Payments"]
    Shipments -->|"payments[].id_payment ref"| Payments
    Payments -->|"agent ref"| Users
    Payments -->|"id_company logical ID"| Companies
    Companies -->|"embedded configuration"| Config["routes / transports / drivers / templates / timetables"]
    Companies -->|"accounting.method ref"| Accounting["Accounting_Methods"]
```

`Tours.id_timetable` identifies embedded timetable configuration; it is not declared as a Mongoose ref. Tours also carry copies of route, unit, driver and company context. Counters support named sequences; verify company key behavior before changing their structure.

## Schema declarations

The following field inventory is extracted from schema declarations, not sampled stored documents. Some sub-schemas are assigned after their initial empty objects have already been used by parent schemas. These declarations therefore express structure but do not prove effective validation or casting of every embedded field. Verify actual Mongoose paths in an isolated environment before migration.

## Holidays

[api/models/lomodeboaHolidayModel.js:1](https://github.com/fastuller88/tururuta-backend-public/blob/797aca048fe0adb4a45607ce24ea7bf8ac6b51ea/api/models/lomodeboaHolidayModel.js#L1)

Directly loaded by app.js.

### HolidaySchema


| Field | Declared structure | Reference |
| --- | --- | --- |
| fecha_inicio | String | — |
| fecha_fin | String | — |
| lugar | String | — |
| nombre | String | — |
| imagen | String | — |
| fecha_value | String | — |
| descripcion | String | — |

## Offices

[api/models/lomodeboaOfficesModel.js:1](https://github.com/fastuller88/tururuta-backend-public/blob/797aca048fe0adb4a45607ce24ea7bf8ac6b51ea/api/models/lomodeboaOfficesModel.js#L1)

Directly loaded by app.js.

### OfficeSchema


| Field | Declared structure | Reference |
| --- | --- | --- |
| _id | Schema.Types.ObjectId | — |
| company | Schema.Types.ObjectId | Companies_ |
| address | String | — |
| name | String | — |
| city | String | — |
| country | String | — |

## Companies, Trayectos, Horarios

[api/models/lomodeboaCompanieModel.js:1](https://github.com/fastuller88/tururuta-backend-public/blob/797aca048fe0adb4a45607ce24ea7bf8ac6b51ea/api/models/lomodeboaCompanieModel.js#L1)

Directly loaded by app.js.

### HorarioSchema


| Field | Declared structure | Reference |
| --- | --- | --- |
| _id | Number | — |
| hora_salida | String | — |
| precio | Number | — |
| dias | String | — |
| tipo | String | — |
| duracion | String | — |
| isreserva | Boolean | — |

### TrayectoSchema


| Field | Declared structure | Reference |
| --- | --- | --- |
| _id | Number | — |
| ciudad_origen | String | — |
| lugar_origen | String | — |
| pais_origen | String | — |
| ciudad_destino | String | — |
| lugar_destino | String | — |
| pais_destino | String | — |
| via | String | — |
| horario | HorarioSchema | — |

### CompanieSchema


| Field | Declared structure | Reference |
| --- | --- | --- |
| _id | Number | — |
| cooperativa | String | — |
| tipo | String | — |
| direccion | String | — |
| telefono | String | — |
| web | String | — |
| web_shop | String | — |
| trayecto | TrayectoSchema | — |

## Company_Offices

[api/models/lomodeboaCompanyOfficesModel.js:1](https://github.com/fastuller88/tururuta-backend-public/blob/797aca048fe0adb4a45607ce24ea7bf8ac6b51ea/api/models/lomodeboaCompanyOfficesModel.js#L1)

No direct load found in app.js; retained as a historical declaration.

### CompanyOfficesSchema


| Field | Declared structure | Reference |
| --- | --- | --- |
| id_company | Schema.Types.ObjectId | Companies_ |
| offices | Array / PlaceSchema | — |

### PlaceSchema


| Field | Declared structure | Reference |
| --- | --- | --- |
| administrative | String | — |
| city | String | — |
| country | String | — |
| countryCode | String | — |
| county | String | — |
| latlng | String | — |
| name | String | — |
| suburb | String | — |
| type | String | — |
| value | String | — |
| timezone | Objeto / Mixed | — |
| accounting | Objeto / Mixed | — |

## VirtualTransport

[api/models/lomodeboaVirtualTransportModel.js:1](https://github.com/fastuller88/tururuta-backend-public/blob/797aca048fe0adb4a45607ce24ea7bf8ac6b51ea/api/models/lomodeboaVirtualTransportModel.js#L1)

Directly loaded by app.js.

### VirtualTransportSchema


| Field | Declared structure | Reference |
| --- | --- | --- |
| id_horario | String | — |
| fecha_salida | String | — |
| numero_unidad | String | — |
| asientos | Array embebido | — |

## Places_

[api/models/lomodeboaPlacesModel.js:1](https://github.com/fastuller88/tururuta-backend-public/blob/797aca048fe0adb4a45607ce24ea7bf8ac6b51ea/api/models/lomodeboaPlacesModel.js#L1)

Directly loaded by app.js.

### PlacesSchema


| Field | Declared structure | Reference |
| --- | --- | --- |
| administrative | String | — |
| city | String | — |
| country | String | — |
| countryCode | String | — |
| address | String | — |
| county | String | — |
| latlng | String | — |
| name | String | — |
| suburb | String | — |
| type | String | — |
| value | String | — |
| timezone | Objeto / Mixed | — |

## DetailPayment, Payments

[api/models/lomodeboaPaymentsModel.js:1](https://github.com/fastuller88/tururuta-backend-public/blob/797aca048fe0adb4a45607ce24ea7bf8ac6b51ea/api/models/lomodeboaPaymentsModel.js#L1)

Directly loaded by app.js.

### PaymentsSchema


| Field | Declared structure | Reference |
| --- | --- | --- |
| _id | Schema.Types.ObjectId | — |
| id_booking | String | — |
| date_created | String | — |
| total | Number | — |
| status | String | — |
| client | Objeto / Mixed | — |
| agent | Schema.Types.ObjectId | Users |
| channel | String | — |
| detail | Array / DetailPaymentSchema | — |
| id_company | Schema.Types.ObjectId | — |

### DetailPaymentSchema


| Field | Declared structure | Reference |
| --- | --- | --- |
| id_ticket | Schema.Types.ObjectId | — |
| track_name | String | — |
| seat_number | Number | — |
| name_passanger | String | — |
| type_passanger | String | — |
| total | Number | — |

## Company_Places

[api/models/lomodeboaCompanyPlacesModel.js:1](https://github.com/fastuller88/tururuta-backend-public/blob/797aca048fe0adb4a45607ce24ea7bf8ac6b51ea/api/models/lomodeboaCompanyPlacesModel.js#L1)

Directly loaded by app.js.

### CompanyPlacesSchema


| Field | Declared structure | Reference |
| --- | --- | --- |
| id_company | Schema.Types.ObjectId | Companies_ |
| places | Array / PlaceSchema | — |

### PlaceSchema


| Field | Declared structure | Reference |
| --- | --- | --- |
| administrative | String | — |
| city | String | — |
| country | String | — |
| countryCode | String | — |
| county | String | — |
| latlng | String | — |
| name | String | — |
| suburb | String | — |
| type | String | — |
| value | String | — |
| timezone | Objeto / Mixed | — |
| accounting | Objeto / Mixed | — |

## Accounting_Methods

[api/models/lomodeboaAccountingMethodsModel.js:1](https://github.com/fastuller88/tururuta-backend-public/blob/797aca048fe0adb4a45607ce24ea7bf8ac6b51ea/api/models/lomodeboaAccountingMethodsModel.js#L1)

Directly loaded by app.js.

### AccountingMethodsSchema


| Field | Declared structure | Reference |
| --- | --- | --- |
| _id | Schema.Types.ObjectId | — |
| country | String | — |
| name | String | — |
| backward | Array embebido | — |

## Companies_, Routes, Schedules

[api/models/lomodeboaCompanyModel.js:1](https://github.com/fastuller88/tururuta-backend-public/blob/797aca048fe0adb4a45607ce24ea7bf8ac6b51ea/api/models/lomodeboaCompanyModel.js#L1)

Directly loaded by app.js.

### CompanySchema


| Field | Declared structure | Reference |
| --- | --- | --- |
| _id | Schema.Types.ObjectId | — |
| name | String | — |
| type | String | — |
| legal_name | String | — |
| number_identification | String | — |
| domain | String | — |
| languages | Array embebido | — |
| alt_spellings | Objeto / Mixed | — |
| currencies | Array embebido | — |
| timezones | Objeto / Mixed | — |
| address | String | — |
| country | String | — |
| email_notifications | String | — |
| email_support | String | — |
| phone | String | — |
| web | String | — |
| web_shop | String | — |
| logo | String | — |
| status | String | — |
| private | Boolean | — |
| terms_service | String | — |
| date_created | Date | — |
| date_last_update | Date | — |
| payout | Array embebido | — |
| accounting | Schema.Types.ObjectId | Accounting_Methods |
| routes | Array / RouteSchema | — |
| transports | Array / TransportSchema | — |
| drivers | Array / DriverSchema | — |
| templates | Array / TemaplateSchema | — |
| timetables | Array / TimeTableSchema | — |

### TimeTableSchema


| Field | Declared structure | Reference |
| --- | --- | --- |
| _id | Schema.Types.ObjectId | — |
| name | String | — |
| active | Boolean | — |
| date_created | String | — |

### TemaplateSchema


| Field | Declared structure | Reference |
| --- | --- | --- |
| _id | Schema.Types.ObjectId | — |
| name | String | — |
| active | Boolean | — |
| tours | Array embebido | — |

### TransportSchema


| Field | Declared structure | Reference |
| --- | --- | --- |
| _id | Schema.Types.ObjectId | — |
| number | String | — |
| plate | String | — |
| owner | String | — |
| floor | String | — |
| color | String | — |
| company | String | — |
| type | String | — |
| seats | Array embebido | — |

### DriverSchema


| Field | Declared structure | Reference |
| --- | --- | --- |
| _id | Schema.Types.ObjectId | — |
| name | String | — |
| type_license | String | — |
| number_license | String | — |

### PlaceSchema


| Field | Declared structure | Reference |
| --- | --- | --- |
| _id | String | — |
| administrative | String | — |
| city | String | — |
| country | String | — |
| countryCode | String | — |
| county | String | — |
| latlng | String | — |
| name | String | — |
| address | String | — |
| suburb | String | — |
| type | String | — |
| value | String | — |
| accounting | Objeto / Mixed | — |

### RouteSchema


| Field | Declared structure | Reference |
| --- | --- | --- |
| _id | Schema.Types.ObjectId | — |
| trayecto | String | — |
| name | String | — |
| trayecto_corto | String | — |
| trayecto_extendido | String | — |
| fecha_creacion | Date | — |
| tracks | Array / ScheduleSchema | — |

### ScheduleSchema


| Field | Declared structure | Reference |
| --- | --- | --- |
| _id | String | — |
| lugar_origen | Array / PlaceSchema | — |
| lugar_destino | Array / PlaceSchema | — |
| tramo | String | — |
| tramo_corto | String | — |
| tramo_extendido | String | — |
| hora_salida | String | — |
| duracion | String | — |
| isreservable | Boolean | — |

## Companies_, Routes, Schedules

[api/models/lomodeboaCompanyModelOld.js:1](https://github.com/fastuller88/tururuta-backend-public/blob/797aca048fe0adb4a45607ce24ea7bf8ac6b51ea/api/models/lomodeboaCompanyModelOld.js#L1)

No direct load found in app.js; retained as a historical declaration.

### CompanySchema


| Field | Declared structure | Reference |
| --- | --- | --- |
| cooperativa | String | — |
| tipo | String | — |
| direccion | String | — |
| email | String | — |
| telefono | String | — |
| web | String | — |
| logo | String | — |
| verificado | Boolean | — |
| fecha_creacion | Date | — |
| unidades | Array / RouteSchema | — |
| transports | Array / TransportSchema | — |

### TransportSchema


| Field | Declared structure | Reference |
| --- | --- | --- |
| _id | Schema.Types.ObjectId | — |
| number | String | — |
| owner | String | — |
| floor | String | — |
| color | String | — |
| seats | Array embebido | — |

### PlaceSchema


| Field | Declared structure | Reference |
| --- | --- | --- |
| _id | String | — |
| administrative | String | — |
| city | String | — |
| country | String | — |
| countryCode | String | — |
| county | String | — |
| latlng | String | — |
| name | String | — |
| suburb | String | — |
| type | String | — |
| value | String | — |

### RouteSchema


| Field | Declared structure | Reference |
| --- | --- | --- |
| _id | Schema.Types.ObjectId | — |
| trayecto | String | — |
| trayecto_corto | String | — |
| trayecto_extendido | String | — |
| hora_salida | String | — |
| isreserva | Boolean | — |
| fecha_creacion | Date | — |
| horarios | Array / ScheduleSchema | — |

### ScheduleSchema


| Field | Declared structure | Reference |
| --- | --- | --- |
| _id | Schema.Types.ObjectId | — |
| lugar_origen | Array / PlaceSchema | — |
| lugar_destino | Array / PlaceSchema | — |
| tramo | String | — |
| tramo_corto | String | — |
| tramo_extendido | String | — |
| hora_salida | String | — |
| precio | Number | — |
| dias | String | — |
| tipo | String | — |
| duracion | String | — |
| isreservable | Boolean | — |

## Counters, Tours

[api/models/lomodeboaTimeTableModel.js:1](https://github.com/fastuller88/tururuta-backend-public/blob/797aca048fe0adb4a45607ce24ea7bf8ac6b51ea/api/models/lomodeboaTimeTableModel.js#L1)

Directly loaded by app.js.

### PaymentSchema


| Field | Declared structure | Reference |
| --- | --- | --- |
| id_payment | Schema.Types.ObjectId | Payments |
| id_booking | String | — |
| channel | String | — |
| total | String | — |
| status | String | — |

### BktSchema


| Field | Declared structure | Reference |
| --- | --- | --- |
| name | String | — |
| track | String | — |
| is_local_sale | Boolean | — |
| is_payment | Boolean | — |
| status | String | — |
| code | String | — |
| time_expire | Number | — |
| date_created | String | — |
| date_sale | String | — |
| id_ticket | Schema.Types.ObjectId | — |
| ticket_code | String | — |
| id_booking | String | — |
| seller | Schema.Types.ObjectId | Users |
| number | String | — |
| departure | String | — |
| shortdate | String | — |
| id_tour | String | — |
| route | Objeto / Mixed | — |
| unity | Objeto / Mixed | — |
| driver | Objeto / Mixed | — |
| passanger | Objeto / Mixed | — |
| payments | Array / PaymentSchema | — |

### SeatSchema


| Field | Declared structure | Reference |
| --- | --- | --- |
| _id | Schema.Types.ObjectId | — |
| number | Number | — |
| booking_tracks | Array / BktSchema | — |

### ShipmentSchema


| Field | Declared structure | Reference |
| --- | --- | --- |
| _id | Schema.Types.ObjectId | — |
| track | Objeto / Mixed | — |
| is_local_sale | Boolean | — |
| is_payment | Boolean | — |
| status | String | — |
| date_created | String | — |
| ticket_code | String | — |
| seller | Schema.Types.ObjectId | Users |
| whosend | Objeto / Mixed | — |
| whoreceive | Objeto / Mixed | — |
| payments | Array / PaymentSchema | — |

### TourSchema


| Field | Declared structure | Reference |
| --- | --- | --- |
| _id | Schema.Types.ObjectId | — |
| id_company | Schema.Types.ObjectId | Companies_ |
| id_timetable | Schema.Types.ObjectId | — |
| date | String | — |
| shortdate | String | — |
| departure | String | — |
| lead | Number | — |
| overbooking | Boolean | — |
| unity | Objeto / Mixed | — |
| driver | Objeto / Mixed | — |
| prices | Objeto / Mixed | — |
| route | Objeto / Mixed | — |
| seats | Array / SeatSchema | — |
| date_created | String | — |
| company | Objeto / Mixed | — |
| shipments | Array / ShipmentSchema | — |

### CounterSchema


| Field | Declared structure | Reference |
| --- | --- | --- |
| _id | String | — |
| id_company | Schema.Types.ObjectId | — |
| sequence_value | Number | — |

## Places

[api/models/lomodeboaPlaceModel.js:1](https://github.com/fastuller88/tururuta-backend-public/blob/797aca048fe0adb4a45607ce24ea7bf8ac6b51ea/api/models/lomodeboaPlaceModel.js#L1)

Directly loaded by app.js.

### PlaceSchema


| Field | Declared structure | Reference |
| --- | --- | --- |
| lugar | String | — |
| tipo_lugar | String | — |
| country | String | — |
| address | String | — |
| county | String | — |
| name | String | — |
| coordenates | String | — |

## Clients

[api/models/lomodeboaClientsModel.js:1](https://github.com/fastuller88/tururuta-backend-public/blob/797aca048fe0adb4a45607ce24ea7bf8ac6b51ea/api/models/lomodeboaClientsModel.js#L1)

Directly loaded by app.js.

### ClientSchema


| Field | Declared structure | Reference |
| --- | --- | --- |
| id_company | Schema.Types.ObjectId | Companies_ |
| name | String | — |
| last_name | String | — |
| email | String | — |
| identity_type | String | — |
| identity_number | String | — |

## Users

[api/models/lomodeboaUserModel.js:1](https://github.com/fastuller88/tururuta-backend-public/blob/797aca048fe0adb4a45607ce24ea7bf8ac6b51ea/api/models/lomodeboaUserModel.js#L1)

Directly loaded by app.js.

### UserSchema


| Field | Declared structure | Reference |
| --- | --- | --- |
| _id | Schema.Types.ObjectId | — |
| name | String | — |
| company | Schema.Types.ObjectId | Companies_ |
| phone | String | — |
| email | String | — |
| password | String | — |
| date_creation | Date | — |
| status | String | — |
| role | String | — |
| token | String | — |
| reset_password_token | String | — |
| observations | String | — |
| place | Objeto / Mixed | — |

## Booking

[api/models/lomodeboaBookingModel.js:1](https://github.com/fastuller88/tururuta-backend-public/blob/797aca048fe0adb4a45607ce24ea7bf8ac6b51ea/api/models/lomodeboaBookingModel.js#L1)

Directly loaded by app.js.

### BookingSchema


| Field | Declared structure | Reference |
| --- | --- | --- |
| id_horario | String | — |
| fecha_salida | String | — |
| hora_salida | String | — |
| hora_llegada | String | — |
| nombre_cooperativa | String | — |
| ciudad_origen | String | — |
| direccion_origen | String | — |
| pais_origen | String | — |
| ciudad_destino | String | — |
| direccion_destino | String | — |
| pais_destino | String | — |
| tramo | String | — |
| via | String | — |
| precio | Number | — |
| duracion | String | — |
| logo | String | — |
| valor_servicio | Number | — |
| numero_personas | Number | — |
| asientos | Array | — |
| created_date | Date | — |
| tiempo_fin | Number | — |

## TransportType

[api/models/config/lomodeboaTransportType.js:1](https://github.com/fastuller88/tururuta-backend-public/blob/797aca048fe0adb4a45607ce24ea7bf8ac6b51ea/api/models/config/lomodeboaTransportType.js#L1)

Directly loaded by app.js.

### TransportTypeSchema


| Field | Declared structure | Reference |
| --- | --- | --- |
| _id | String | — |
| tipo | String | — |
