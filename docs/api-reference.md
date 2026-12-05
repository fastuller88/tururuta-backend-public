# HTTP API reference

Base path in source: `/lomodeboa`. This informational catalog covers 87 method/path declarations: 86 mounted by app.js and one unmounted module. It does not invoke the API.

**Contract maturity:** path parameters and middleware are read from route declarations. Body/query field candidates, response keys and status codes are statically extracted from controller accesses and recognized local helpers. They are not validated JSON schemas, required-field lists or exhaustive response contracts. Dynamic/global helpers may be omitted; a missing field list does not prove an empty body. Middleware can add authentication errors beyond controller status codes.

Consumer evidence comes from Tururuta Frontend and the BuscarFly cross-read. A reference in a connected component does not prove method invocation. Public catalog access is legitimate when the response is intentionally bounded. Server role declarations below describe current code, not an endorsed future permission model.

## 01. GET `/lomodeboa/trayectos`


| Item | Evidence |
| --- | --- |
| Registration | Not mounted · [api/routes/lomodeboaTrayectoListRoutes.js:8](https://github.com/fastuller88/tururuta-backend-public/blob/797aca048fe0adb4a45607ce24ea7bf8ac6b51ea/api/routes/lomodeboaTrayectoListRoutes.js#L8) |
| Handler | [api/controllers/lomodeboaTrayectoListController.js:6](https://github.com/fastuller88/tururuta-backend-public/blob/797aca048fe0adb4a45607ce24ea7bf8ac6b51ea/api/controllers/lomodeboaTrayectoListController.js#L6) · `lomodeboaTrayectoListControllers.list_all_trayectos` |
| Middleware | none; roles: none declared |
| Path parameters | — |
| Query access candidates | — |
| Body access candidates | — |
| Controller HTTP codes | not extracted |
| Common response keys detected | not extracted |

**Consumers**

No directed consumer located in the two frontends reviewed. This does not establish that the operation is obsolete.


## 02. GET `/lomodeboa/places`


| Item | Evidence |
| --- | --- |
| Registration | Mounted · [api/routes/lomodeboaPlaceListRoutes.js:8](https://github.com/fastuller88/tururuta-backend-public/blob/797aca048fe0adb4a45607ce24ea7bf8ac6b51ea/api/routes/lomodeboaPlaceListRoutes.js#L8) |
| Handler | [api/controllers/lomodeboaPlaceListController.js:24](https://github.com/fastuller88/tururuta-backend-public/blob/797aca048fe0adb4a45607ce24ea7bf8ac6b51ea/api/controllers/lomodeboaPlaceListController.js#L24) · `lomodeboaPlaceListControllers.list_all_places` |
| Middleware | local; roles: admin, agent, global |
| Path parameters | — |
| Query access candidates | — |
| Body access candidates | — |
| Controller HTTP codes | not extracted |
| Common response keys detected | not extracted |

**Consumers**

- [src/components/ResultadoBusqueda.vue:705](https://github.com/fastuller88/tururuta-frontend-public/blob/7031b933308096a41cd9f9a25cd6730347cbbd27/src/components/ResultadoBusqueda.vue#L705) — connected component/root
- [BuscarFly frontend: src/components/search/SearchMain.vue:424](https://github.com/fastuller88/buscarfly-frontend-public/blob/13eab4d2eda30c75e65b60efff5b85b668d244ef/src/components/search/SearchMain.vue#L424) — static call reference
- [BuscarFly frontend: src/components/search/schedule/SearchSchedule.vue:908](https://github.com/fastuller88/buscarfly-frontend-public/blob/13eab4d2eda30c75e65b60efff5b85b668d244ef/src/components/search/schedule/SearchSchedule.vue#L908) — static call reference
- [BuscarFly backend: api/controllers/admin/lomodeboaPlacesController.js:73](https://github.com/fastuller88/buscarfly-backend-public/blob/4f6621227b1fc662a41d99d5c551bcf6635296e7/api/controllers/admin/lomodeboaPlacesController.js#L73) — sitemap provider lookup

## 03. GET `/lomodeboa/company/places/:company`


| Item | Evidence |
| --- | --- |
| Registration | Mounted · [api/routes/lomodeboaPlaceListRoutes.js:13](https://github.com/fastuller88/tururuta-backend-public/blob/797aca048fe0adb4a45607ce24ea7bf8ac6b51ea/api/routes/lomodeboaPlaceListRoutes.js#L13) |
| Handler | [api/controllers/lomodeboaPlaceListController.js:66](https://github.com/fastuller88/tururuta-backend-public/blob/797aca048fe0adb4a45607ce24ea7bf8ac6b51ea/api/controllers/lomodeboaPlaceListController.js#L66) · `lomodeboaPlaceListControllers.list_all_places_for_company` |
| Middleware | local; roles: admin, agent |
| Path parameters | company |
| Query access candidates | — |
| Body access candidates | — |
| Controller HTTP codes | not extracted |
| Common response keys detected | not extracted |

**Consumers**

- [src/components/admin/CreateRoute.vue:565](https://github.com/fastuller88/tururuta-frontend-public/blob/7031b933308096a41cd9f9a25cd6730347cbbd27/src/components/admin/CreateRoute.vue#L565) — connected component/root
- [src/components/admin/CreateRoute.vue:762](https://github.com/fastuller88/tururuta-frontend-public/blob/7031b933308096a41cd9f9a25cd6730347cbbd27/src/components/admin/CreateRoute.vue#L762) — connected component/root
- [src/components/admin/panelDashboard/PanelSteps.vue:318](https://github.com/fastuller88/tururuta-frontend-public/blob/7031b933308096a41cd9f9a25cd6730347cbbd27/src/components/admin/panelDashboard/PanelSteps.vue#L318) — connected component/root
- [src/components/admin/schedule/SearchScheduleRemoteSearch.vue:434](https://github.com/fastuller88/tururuta-frontend-public/blob/7031b933308096a41cd9f9a25cd6730347cbbd27/src/components/admin/schedule/SearchScheduleRemoteSearch.vue#L434) — no router/root connection located
- [src/components/admin/schedule/SearchScheduleRemoteSearch.vue:615](https://github.com/fastuller88/tururuta-frontend-public/blob/7031b933308096a41cd9f9a25cd6730347cbbd27/src/components/admin/schedule/SearchScheduleRemoteSearch.vue#L615) — no router/root connection located
- [src/components/admin/office/ListOffices.vue:239](https://github.com/fastuller88/tururuta-frontend-public/blob/7031b933308096a41cd9f9a25cd6730347cbbd27/src/components/admin/office/ListOffices.vue#L239) — connected component/root
- [src/components/admin/places/NewPlace.vue:253](https://github.com/fastuller88/tururuta-frontend-public/blob/7031b933308096a41cd9f9a25cd6730347cbbd27/src/components/admin/places/NewPlace.vue#L253) — connected component/root
- [src/components/admin/places/ListPlaces.vue:255](https://github.com/fastuller88/tururuta-frontend-public/blob/7031b933308096a41cd9f9a25cd6730347cbbd27/src/components/admin/places/ListPlaces.vue#L255) — connected component/root
- [src/components/admin/users/ListUsers.vue:313](https://github.com/fastuller88/tururuta-frontend-public/blob/7031b933308096a41cd9f9a25cd6730347cbbd27/src/components/admin/users/ListUsers.vue#L313) — connected component/root

## 04. GET `/lomodeboa/company/places_add_city/:company`


| Item | Evidence |
| --- | --- |
| Registration | Mounted · [api/routes/lomodeboaPlaceListRoutes.js:18](https://github.com/fastuller88/tururuta-backend-public/blob/797aca048fe0adb4a45607ce24ea7bf8ac6b51ea/api/routes/lomodeboaPlaceListRoutes.js#L18) |
| Handler | [api/controllers/lomodeboaPlaceListController.js:82](https://github.com/fastuller88/tururuta-backend-public/blob/797aca048fe0adb4a45607ce24ea7bf8ac6b51ea/api/controllers/lomodeboaPlaceListController.js#L82) · `lomodeboaPlaceListControllers.list_all_places_for_company_add_city` |
| Middleware | local; roles: admin, agent |
| Path parameters | company |
| Query access candidates | — |
| Body access candidates | — |
| Controller HTTP codes | not extracted |
| Common response keys detected | not extracted |

**Consumers**

- [src/components/admin/schedule/SearchSchedule.vue:638](https://github.com/fastuller88/tururuta-frontend-public/blob/7031b933308096a41cd9f9a25cd6730347cbbd27/src/components/admin/schedule/SearchSchedule.vue#L638) — connected component/root

## 05. GET `/lomodeboa/company/places/domain/:domain`


| Item | Evidence |
| --- | --- |
| Registration | Mounted · [api/routes/lomodeboaPlaceListRoutes.js:23](https://github.com/fastuller88/tururuta-backend-public/blob/797aca048fe0adb4a45607ce24ea7bf8ac6b51ea/api/routes/lomodeboaPlaceListRoutes.js#L23) |
| Handler | [api/controllers/lomodeboaPlaceListController.js:114](https://github.com/fastuller88/tururuta-backend-public/blob/797aca048fe0adb4a45607ce24ea7bf8ac6b51ea/api/controllers/lomodeboaPlaceListController.js#L114) · `lomodeboaPlaceListControllers.list_all_places_for_company_domain` |
| Middleware | remote; roles: global |
| Path parameters | domain |
| Query access candidates | — |
| Body access candidates | — |
| Controller HTTP codes | 500 |
| Common response keys detected | company, message, status |

**Consumers**

- [BuscarFly frontend: src/components/search/schedule/SearchSchedule.vue:877](https://github.com/fastuller88/buscarfly-frontend-public/blob/13eab4d2eda30c75e65b60efff5b85b668d244ef/src/components/search/schedule/SearchSchedule.vue#L877) — static call reference

## 06. GET `/lomodeboa/company/places/filter/:place/:company`


| Item | Evidence |
| --- | --- |
| Registration | Mounted · [api/routes/lomodeboaPlaceListRoutes.js:28](https://github.com/fastuller88/tururuta-backend-public/blob/797aca048fe0adb4a45607ce24ea7bf8ac6b51ea/api/routes/lomodeboaPlaceListRoutes.js#L28) |
| Handler | [api/controllers/lomodeboaPlaceListController.js:209](https://github.com/fastuller88/tururuta-backend-public/blob/797aca048fe0adb4a45607ce24ea7bf8ac6b51ea/api/controllers/lomodeboaPlaceListController.js#L209) · `lomodeboaPlaceListControllers.filter_places_company` |
| Middleware | local; roles: admin, agent |
| Path parameters | place, company |
| Query access candidates | — |
| Body access candidates | — |
| Controller HTTP codes | not extracted |
| Common response keys detected | not extracted |

**Consumers**

No directed consumer located in the two frontends reviewed. This does not establish that the operation is obsolete.


## 07. GET `/lomodeboa/places/:lugar/:country`


| Item | Evidence |
| --- | --- |
| Registration | Mounted · [api/routes/lomodeboaPlaceListRoutes.js:33](https://github.com/fastuller88/tururuta-backend-public/blob/797aca048fe0adb4a45607ce24ea7bf8ac6b51ea/api/routes/lomodeboaPlaceListRoutes.js#L33) |
| Handler | [api/controllers/lomodeboaPlaceListController.js:228](https://github.com/fastuller88/tururuta-backend-public/blob/797aca048fe0adb4a45607ce24ea7bf8ac6b51ea/api/controllers/lomodeboaPlaceListController.js#L228) · `lomodeboaPlaceListControllers.find_one_place` |
| Middleware | local; roles: admin, agent |
| Path parameters | lugar, country |
| Query access candidates | — |
| Body access candidates | — |
| Controller HTTP codes | not extracted |
| Common response keys detected | not extracted |

**Consumers**

- [src/components/ResultadoBusqueda.vue:566](https://github.com/fastuller88/tururuta-frontend-public/blob/7031b933308096a41cd9f9a25cd6730347cbbd27/src/components/ResultadoBusqueda.vue#L566) — connected component/root
- [src/components/ResultadoBusqueda.vue:570](https://github.com/fastuller88/tururuta-frontend-public/blob/7031b933308096a41cd9f9a25cd6730347cbbd27/src/components/ResultadoBusqueda.vue#L570) — connected component/root

## 08. GET `/lomodeboa/places/filter/:place/:country`


| Item | Evidence |
| --- | --- |
| Registration | Mounted · [api/routes/lomodeboaPlaceListRoutes.js:38](https://github.com/fastuller88/tururuta-backend-public/blob/797aca048fe0adb4a45607ce24ea7bf8ac6b51ea/api/routes/lomodeboaPlaceListRoutes.js#L38) |
| Handler | [api/controllers/lomodeboaPlaceListController.js:191](https://github.com/fastuller88/tururuta-backend-public/blob/797aca048fe0adb4a45607ce24ea7bf8ac6b51ea/api/controllers/lomodeboaPlaceListController.js#L191) · `lomodeboaPlaceListControllers.filter_places` |
| Middleware | local; roles: admin, agent |
| Path parameters | place, country |
| Query access candidates | — |
| Body access candidates | — |
| Controller HTTP codes | not extracted |
| Common response keys detected | not extracted |

**Consumers**

- [src/components/admin/office/NewOffice.vue:652](https://github.com/fastuller88/tururuta-frontend-public/blob/7031b933308096a41cd9f9a25cd6730347cbbd27/src/components/admin/office/NewOffice.vue#L652) — connected component/root

## 09. POST `/lomodeboa/places/new`


| Item | Evidence |
| --- | --- |
| Registration | Mounted · [api/routes/lomodeboaPlaceListRoutes.js:43](https://github.com/fastuller88/tururuta-backend-public/blob/797aca048fe0adb4a45607ce24ea7bf8ac6b51ea/api/routes/lomodeboaPlaceListRoutes.js#L43) |
| Handler | [api/controllers/lomodeboaPlaceListController.js:239](https://github.com/fastuller88/tururuta-backend-public/blob/797aca048fe0adb4a45607ce24ea7bf8ac6b51ea/api/controllers/lomodeboaPlaceListController.js#L239) · `lomodeboaPlaceListControllers.save_new_place` |
| Middleware | local; roles: admin |
| Path parameters | — |
| Query access candidates | — |
| Body access candidates | _id, administrative, city, companyId, country, countryCode, county, latlng, place, timezone, value |
| Controller HTTP codes | 200, 500 |
| Common response keys detected | data, message |

**Consumers**

- [src/components/admin/route/NewPlace.vue:234](https://github.com/fastuller88/tururuta-frontend-public/blob/7031b933308096a41cd9f9a25cd6730347cbbd27/src/components/admin/route/NewPlace.vue#L234) — connected component/root
- [src/components/admin/places/NewPlace.vue:346](https://github.com/fastuller88/tururuta-frontend-public/blob/7031b933308096a41cd9f9a25cd6730347cbbd27/src/components/admin/places/NewPlace.vue#L346) — connected component/root

## 10. POST `/lomodeboa/places/edit`


| Item | Evidence |
| --- | --- |
| Registration | Mounted · [api/routes/lomodeboaPlaceListRoutes.js:48](https://github.com/fastuller88/tururuta-backend-public/blob/797aca048fe0adb4a45607ce24ea7bf8ac6b51ea/api/routes/lomodeboaPlaceListRoutes.js#L48) |
| Handler | [api/controllers/lomodeboaPlaceListController.js:299](https://github.com/fastuller88/tururuta-backend-public/blob/797aca048fe0adb4a45607ce24ea7bf8ac6b51ea/api/controllers/lomodeboaPlaceListController.js#L299) · `lomodeboaPlaceListControllers.editPlace` |
| Middleware | local; roles: admin |
| Path parameters | — |
| Query access candidates | — |
| Body access candidates | _id, companyId, place, type |
| Controller HTTP codes | 200, 500 |
| Common response keys detected | company, data, message |

**Consumers**

- [src/components/admin/route/NewPlace.vue:248](https://github.com/fastuller88/tururuta-frontend-public/blob/7031b933308096a41cd9f9a25cd6730347cbbd27/src/components/admin/route/NewPlace.vue#L248) — connected component/root
- [src/components/admin/places/NewPlace.vue:323](https://github.com/fastuller88/tururuta-frontend-public/blob/7031b933308096a41cd9f9a25cd6730347cbbd27/src/components/admin/places/NewPlace.vue#L323) — connected component/root

## 11. POST `/lomodeboa/places/delete`


| Item | Evidence |
| --- | --- |
| Registration | Mounted · [api/routes/lomodeboaPlaceListRoutes.js:53](https://github.com/fastuller88/tururuta-backend-public/blob/797aca048fe0adb4a45607ce24ea7bf8ac6b51ea/api/routes/lomodeboaPlaceListRoutes.js#L53) |
| Handler | [api/controllers/lomodeboaPlaceListController.js:255](https://github.com/fastuller88/tururuta-backend-public/blob/797aca048fe0adb4a45607ce24ea7bf8ac6b51ea/api/controllers/lomodeboaPlaceListController.js#L255) · `lomodeboaPlaceListControllers.deletePlace` |
| Middleware | local; roles: admin |
| Path parameters | — |
| Query access candidates | — |
| Body access candidates | _id, companyId, place |
| Controller HTTP codes | 200, 500 |
| Common response keys detected | message |

**Consumers**

- [src/components/admin/office/ListOffices.vue:265](https://github.com/fastuller88/tururuta-frontend-public/blob/7031b933308096a41cd9f9a25cd6730347cbbd27/src/components/admin/office/ListOffices.vue#L265) — connected component/root
- [src/components/admin/places/ListPlaces.vue:286](https://github.com/fastuller88/tururuta-frontend-public/blob/7031b933308096a41cd9f9a25cd6730347cbbd27/src/components/admin/places/ListPlaces.vue#L286) — connected component/root

## 12. POST `/lomodeboa/admin/office/new`


| Item | Evidence |
| --- | --- |
| Registration | Mounted · [api/routes/lomodeboaOfficeRoutes.js:8](https://github.com/fastuller88/tururuta-backend-public/blob/797aca048fe0adb4a45607ce24ea7bf8ac6b51ea/api/routes/lomodeboaOfficeRoutes.js#L8) |
| Handler | [api/controllers/lomodeboaOfficeController.js:7](https://github.com/fastuller88/tururuta-backend-public/blob/797aca048fe0adb4a45607ce24ea7bf8ac6b51ea/api/controllers/lomodeboaOfficeController.js#L7) · `lomodeboaOfficeController.newOffice` |
| Middleware | local; roles: admin |
| Path parameters | — |
| Query access candidates | — |
| Body access candidates | — |
| Controller HTTP codes | not extracted |
| Common response keys detected | not extracted |

**Consumers**

No directed consumer located in the two frontends reviewed. This does not establish that the operation is obsolete.


## 13. GET `/lomodeboa/holiday/next`


| Item | Evidence |
| --- | --- |
| Registration | Mounted · [api/routes/lomodeboaHolidayListRoutes.js:6](https://github.com/fastuller88/tururuta-backend-public/blob/797aca048fe0adb4a45607ce24ea7bf8ac6b51ea/api/routes/lomodeboaHolidayListRoutes.js#L6) |
| Handler | [api/controllers/lomodeboaHolidayListController.js:9](https://github.com/fastuller88/tururuta-backend-public/blob/797aca048fe0adb4a45607ce24ea7bf8ac6b51ea/api/controllers/lomodeboaHolidayListController.js#L9) · `lomodeboaHolidayListControllers.next_holidays` |
| Middleware | none; roles: none declared |
| Path parameters | — |
| Query access candidates | — |
| Body access candidates | — |
| Controller HTTP codes | not extracted |
| Common response keys detected | not extracted |

**Consumers**

No directed consumer located in the two frontends reviewed. This does not establish that the operation is obsolete.


## 14. GET `/lomodeboa/admin/timetable/find/:companyId`


| Item | Evidence |
| --- | --- |
| Registration | Mounted · [api/routes/lomodeboaTimeTableRoutes.js:7](https://github.com/fastuller88/tururuta-backend-public/blob/797aca048fe0adb4a45607ce24ea7bf8ac6b51ea/api/routes/lomodeboaTimeTableRoutes.js#L7) |
| Handler | [api/controllers/lomodeboaTimeTableController.js:14](https://github.com/fastuller88/tururuta-backend-public/blob/797aca048fe0adb4a45607ce24ea7bf8ac6b51ea/api/controllers/lomodeboaTimeTableController.js#L14) · `lomodeboaTimeTableControllers.listTimeTable` |
| Middleware | local; roles: admin, agent |
| Path parameters | companyId |
| Query access candidates | — |
| Body access candidates | — |
| Controller HTTP codes | 200, 500 |
| Common response keys detected | data, message |

**Consumers**

- [src/components/admin/panelDashboard/PanelSteps.vue:334](https://github.com/fastuller88/tururuta-frontend-public/blob/7031b933308096a41cd9f9a25cd6730347cbbd27/src/components/admin/panelDashboard/PanelSteps.vue#L334) — connected component/root
- [src/components/admin/panelDashboard/PanelTimeTables.vue:195](https://github.com/fastuller88/tururuta-frontend-public/blob/7031b933308096a41cd9f9a25cd6730347cbbd27/src/components/admin/panelDashboard/PanelTimeTables.vue#L195) — connected component/root
- [src/components/admin/timetable/ListTimeTables.vue:340](https://github.com/fastuller88/tururuta-frontend-public/blob/7031b933308096a41cd9f9a25cd6730347cbbd27/src/components/admin/timetable/ListTimeTables.vue#L340) — connected component/root

## 15. POST `/lomodeboa/admin/timetable/new`


| Item | Evidence |
| --- | --- |
| Registration | Mounted · [api/routes/lomodeboaTimeTableRoutes.js:12](https://github.com/fastuller88/tururuta-backend-public/blob/797aca048fe0adb4a45607ce24ea7bf8ac6b51ea/api/routes/lomodeboaTimeTableRoutes.js#L12) |
| Handler | [api/controllers/lomodeboaTimeTableController.js:72](https://github.com/fastuller88/tururuta-backend-public/blob/797aca048fe0adb4a45607ce24ea7bf8ac6b51ea/api/controllers/lomodeboaTimeTableController.js#L72) · `lomodeboaTimeTableControllers.newTimeTable` |
| Middleware | local; roles: admin |
| Path parameters | — |
| Query access candidates | — |
| Body access candidates | companyId, data |
| Controller HTTP codes | 200, 500 |
| Common response keys detected | data, message |

**Consumers**

- [src/components/admin/panelDashboard/PanelTimeTables.vue:146](https://github.com/fastuller88/tururuta-frontend-public/blob/7031b933308096a41cd9f9a25cd6730347cbbd27/src/components/admin/panelDashboard/PanelTimeTables.vue#L146) — connected component/root
- [src/components/admin/timetable/ListTimeTables.vue:301](https://github.com/fastuller88/tururuta-frontend-public/blob/7031b933308096a41cd9f9a25cd6730347cbbd27/src/components/admin/timetable/ListTimeTables.vue#L301) — connected component/root

## 16. GET `/lomodeboa/admin/find/tours/:id/:idTimeTable`


| Item | Evidence |
| --- | --- |
| Registration | Mounted · [api/routes/lomodeboaTimeTableRoutes.js:17](https://github.com/fastuller88/tururuta-backend-public/blob/797aca048fe0adb4a45607ce24ea7bf8ac6b51ea/api/routes/lomodeboaTimeTableRoutes.js#L17) |
| Handler | [api/controllers/lomodeboaTimeTableController.js:91](https://github.com/fastuller88/tururuta-backend-public/blob/797aca048fe0adb4a45607ce24ea7bf8ac6b51ea/api/controllers/lomodeboaTimeTableController.js#L91) · `lomodeboaTimeTableControllers.findTours` |
| Middleware | local; roles: admin, agent |
| Path parameters | id, idTimeTable |
| Query access candidates | — |
| Body access candidates | — |
| Controller HTTP codes | 200, 500 |
| Common response keys detected | data, message |

**Consumers**

- [src/components/admin/timetable/TimeTable.vue:650](https://github.com/fastuller88/tururuta-frontend-public/blob/7031b933308096a41cd9f9a25cd6730347cbbd27/src/components/admin/timetable/TimeTable.vue#L650) — connected component/root
- [src/components/admin/timetable/DayTimeTable.vue:799](https://github.com/fastuller88/tururuta-frontend-public/blob/7031b933308096a41cd9f9a25cd6730347cbbd27/src/components/admin/timetable/DayTimeTable.vue#L799) — connected component/root

## 17. POST `/lomodeboa/admin/timetable/update`


| Item | Evidence |
| --- | --- |
| Registration | Mounted · [api/routes/lomodeboaTimeTableRoutes.js:22](https://github.com/fastuller88/tururuta-backend-public/blob/797aca048fe0adb4a45607ce24ea7bf8ac6b51ea/api/routes/lomodeboaTimeTableRoutes.js#L22) |
| Handler | [api/controllers/lomodeboaTimeTableController.js:252](https://github.com/fastuller88/tururuta-backend-public/blob/797aca048fe0adb4a45607ce24ea7bf8ac6b51ea/api/controllers/lomodeboaTimeTableController.js#L252) · `lomodeboaTimeTableControllers.updateTours` |
| Middleware | local; roles: admin |
| Path parameters | — |
| Query access candidates | — |
| Body access candidates | companyId, data, date, dates, timetableId |
| Controller HTTP codes | 200, 500 |
| Common response keys detected | message |

**Consumers**

No directed consumer located in the two frontends reviewed. This does not establish that the operation is obsolete.


## 18. GET `/lomodeboa/admin/find/timetable/:id/:idTimeTable/:date`


| Item | Evidence |
| --- | --- |
| Registration | Mounted · [api/routes/lomodeboaTimeTableRoutes.js:27](https://github.com/fastuller88/tururuta-backend-public/blob/797aca048fe0adb4a45607ce24ea7bf8ac6b51ea/api/routes/lomodeboaTimeTableRoutes.js#L27) |
| Handler | [api/controllers/lomodeboaTimeTableController.js:457](https://github.com/fastuller88/tururuta-backend-public/blob/797aca048fe0adb4a45607ce24ea7bf8ac6b51ea/api/controllers/lomodeboaTimeTableController.js#L457) · `lomodeboaTimeTableControllers.findToursInTimeTable` |
| Middleware | local; roles: admin, agent |
| Path parameters | id, idTimeTable, date |
| Query access candidates | — |
| Body access candidates | — |
| Controller HTTP codes | 200, 500 |
| Common response keys detected | data, message |

**Consumers**

- [src/components/admin/timetable/DayTimeTable.vue:781](https://github.com/fastuller88/tururuta-frontend-public/blob/7031b933308096a41cd9f9a25cd6730347cbbd27/src/components/admin/timetable/DayTimeTable.vue#L781) — connected component/root

## 19. POST `/lomodeboa/admin/timetable/delete`


| Item | Evidence |
| --- | --- |
| Registration | Mounted · [api/routes/lomodeboaTimeTableRoutes.js:32](https://github.com/fastuller88/tururuta-backend-public/blob/797aca048fe0adb4a45607ce24ea7bf8ac6b51ea/api/routes/lomodeboaTimeTableRoutes.js#L32) |
| Handler | [api/controllers/lomodeboaTimeTableController.js:695](https://github.com/fastuller88/tururuta-backend-public/blob/797aca048fe0adb4a45607ce24ea7bf8ac6b51ea/api/controllers/lomodeboaTimeTableController.js#L695) · `lomodeboaTimeTableControllers.deleteTours` |
| Middleware | local; roles: admin |
| Path parameters | — |
| Query access candidates | — |
| Body access candidates | companyId, date, dates, timetableId |
| Controller HTTP codes | 200, 500 |
| Common response keys detected | message |

**Consumers**

- [src/components/admin/timetable/TimeTable.vue:452](https://github.com/fastuller88/tururuta-frontend-public/blob/7031b933308096a41cd9f9a25cd6730347cbbd27/src/components/admin/timetable/TimeTable.vue#L452) — connected component/root

## 20. POST `/lomodeboa/admin/timetable/delete_all`


| Item | Evidence |
| --- | --- |
| Registration | Mounted · [api/routes/lomodeboaTimeTableRoutes.js:37](https://github.com/fastuller88/tururuta-backend-public/blob/797aca048fe0adb4a45607ce24ea7bf8ac6b51ea/api/routes/lomodeboaTimeTableRoutes.js#L37) |
| Handler | [api/controllers/lomodeboaTimeTableController.js:718](https://github.com/fastuller88/tururuta-backend-public/blob/797aca048fe0adb4a45607ce24ea7bf8ac6b51ea/api/controllers/lomodeboaTimeTableController.js#L718) · `lomodeboaTimeTableControllers.deleteTimeTable` |
| Middleware | local; roles: admin |
| Path parameters | — |
| Query access candidates | — |
| Body access candidates | companyId, date, dates, timetableId |
| Controller HTTP codes | 200, 500 |
| Common response keys detected | message |

**Consumers**

No directed consumer located in the two frontends reviewed. This does not establish that the operation is obsolete.


## 21. POST `/lomodeboa/admin/tours/new`


| Item | Evidence |
| --- | --- |
| Registration | Mounted · [api/routes/lomodeboaTimeTableRoutes.js:43](https://github.com/fastuller88/tururuta-backend-public/blob/797aca048fe0adb4a45607ce24ea7bf8ac6b51ea/api/routes/lomodeboaTimeTableRoutes.js#L43) |
| Handler | [api/controllers/lomodeboaTimeTableController.js:130](https://github.com/fastuller88/tururuta-backend-public/blob/797aca048fe0adb4a45607ce24ea7bf8ac6b51ea/api/controllers/lomodeboaTimeTableController.js#L130) · `lomodeboaTimeTableControllers.newTour` |
| Middleware | local; roles: admin |
| Path parameters | — |
| Query access candidates | — |
| Body access candidates | companyId, data, timetableId |
| Controller HTTP codes | 200, 500 |
| Common response keys detected | message |

**Consumers**

- [src/components/admin/timetable/TimeTable.vue:619](https://github.com/fastuller88/tururuta-frontend-public/blob/7031b933308096a41cd9f9a25cd6730347cbbd27/src/components/admin/timetable/TimeTable.vue#L619) — connected component/root

## 22. POST `/lomodeboa/admin/timetable/tour/one/insert`


| Item | Evidence |
| --- | --- |
| Registration | Mounted · [api/routes/lomodeboaTimeTableRoutes.js:49](https://github.com/fastuller88/tururuta-backend-public/blob/797aca048fe0adb4a45607ce24ea7bf8ac6b51ea/api/routes/lomodeboaTimeTableRoutes.js#L49) |
| Handler | [api/controllers/lomodeboaTimeTableController.js:286](https://github.com/fastuller88/tururuta-backend-public/blob/797aca048fe0adb4a45607ce24ea7bf8ac6b51ea/api/controllers/lomodeboaTimeTableController.js#L286) · `lomodeboaTimeTableControllers.addOneTour` |
| Middleware | local; roles: admin |
| Path parameters | — |
| Query access candidates | — |
| Body access candidates | companyId, data, timetableId |
| Controller HTTP codes | 200, 500 |
| Common response keys detected | data, message |

**Consumers**

- [src/components/admin/timetable/DayTimeTable.vue:467](https://github.com/fastuller88/tururuta-frontend-public/blob/7031b933308096a41cd9f9a25cd6730347cbbd27/src/components/admin/timetable/DayTimeTable.vue#L467) — connected component/root

## 23. POST `/lomodeboa/admin/timetable/tour/one/update`


| Item | Evidence |
| --- | --- |
| Registration | Mounted · [api/routes/lomodeboaTimeTableRoutes.js:54](https://github.com/fastuller88/tururuta-backend-public/blob/797aca048fe0adb4a45607ce24ea7bf8ac6b51ea/api/routes/lomodeboaTimeTableRoutes.js#L54) |
| Handler | [api/controllers/lomodeboaTimeTableController.js:316](https://github.com/fastuller88/tururuta-backend-public/blob/797aca048fe0adb4a45607ce24ea7bf8ac6b51ea/api/controllers/lomodeboaTimeTableController.js#L316) · `lomodeboaTimeTableControllers.updateOneTour` |
| Middleware | local; roles: admin, agent |
| Path parameters | — |
| Query access candidates | — |
| Body access candidates | companyId, mensaje, tickets, timetableId, tour |
| Controller HTTP codes | 200, 500 |
| Common response keys detected | company, message |

**Consumers**

- [src/components/admin/timetable/DayTimeTable.vue:525](https://github.com/fastuller88/tururuta-frontend-public/blob/7031b933308096a41cd9f9a25cd6730347cbbd27/src/components/admin/timetable/DayTimeTable.vue#L525) — connected component/root

## 24. POST `/lomodeboa/admin/timetable/tour/one/delete`


| Item | Evidence |
| --- | --- |
| Registration | Mounted · [api/routes/lomodeboaTimeTableRoutes.js:59](https://github.com/fastuller88/tururuta-backend-public/blob/797aca048fe0adb4a45607ce24ea7bf8ac6b51ea/api/routes/lomodeboaTimeTableRoutes.js#L59) |
| Handler | [api/controllers/lomodeboaTimeTableController.js:652](https://github.com/fastuller88/tururuta-backend-public/blob/797aca048fe0adb4a45607ce24ea7bf8ac6b51ea/api/controllers/lomodeboaTimeTableController.js#L652) · `lomodeboaTimeTableControllers.deleteOneTour` |
| Middleware | local; roles: admin |
| Path parameters | — |
| Query access candidates | — |
| Body access candidates | tour |
| Controller HTTP codes | 200, 500 |
| Common response keys detected | message |

**Consumers**

- [src/components/admin/timetable/DayTimeTable.vue:679](https://github.com/fastuller88/tururuta-frontend-public/blob/7031b933308096a41cd9f9a25cd6730347cbbd27/src/components/admin/timetable/DayTimeTable.vue#L679) — connected component/root

## 25. POST `/lomodeboa/admin/timetable/deleteEmpty`


| Item | Evidence |
| --- | --- |
| Registration | Mounted · [api/routes/lomodeboaTimeTableRoutes.js:65](https://github.com/fastuller88/tururuta-backend-public/blob/797aca048fe0adb4a45607ce24ea7bf8ac6b51ea/api/routes/lomodeboaTimeTableRoutes.js#L65) |
| Handler | [api/controllers/lomodeboaTimeTableController.js:738](https://github.com/fastuller88/tururuta-backend-public/blob/797aca048fe0adb4a45607ce24ea7bf8ac6b51ea/api/controllers/lomodeboaTimeTableController.js#L738) · `lomodeboaTimeTableControllers.deleteEmptyTimeTable` |
| Middleware | local; roles: admin |
| Path parameters | — |
| Query access candidates | — |
| Body access candidates | companyId, timetableId |
| Controller HTTP codes | 200, 500 |
| Common response keys detected | message |

**Consumers**

- [src/components/admin/timetable/ListTimeTables.vue:266](https://github.com/fastuller88/tururuta-frontend-public/blob/7031b933308096a41cd9f9a25cd6730347cbbd27/src/components/admin/timetable/ListTimeTables.vue#L266) — connected component/root

## 26. POST `/lomodeboa/admin/timetable/changeStatus`


| Item | Evidence |
| --- | --- |
| Registration | Mounted · [api/routes/lomodeboaTimeTableRoutes.js:70](https://github.com/fastuller88/tururuta-backend-public/blob/797aca048fe0adb4a45607ce24ea7bf8ac6b51ea/api/routes/lomodeboaTimeTableRoutes.js#L70) |
| Handler | [api/controllers/lomodeboaTimeTableController.js:766](https://github.com/fastuller88/tururuta-backend-public/blob/797aca048fe0adb4a45607ce24ea7bf8ac6b51ea/api/controllers/lomodeboaTimeTableController.js#L766) · `lomodeboaTimeTableControllers.changeSatusTimeTable` |
| Middleware | local; roles: admin |
| Path parameters | — |
| Query access candidates | — |
| Body access candidates | companyId, status, timetableId |
| Controller HTTP codes | 200, 500 |
| Common response keys detected | message |

**Consumers**

- [src/components/admin/timetable/ListTimeTables.vue:242](https://github.com/fastuller88/tururuta-frontend-public/blob/7031b933308096a41cd9f9a25cd6730347cbbd27/src/components/admin/timetable/ListTimeTables.vue#L242) — connected component/root

## 27. GET `/lomodeboa`


| Item | Evidence |
| --- | --- |
| Registration | Mounted · [api/routes/lomodeboaMainListRoutes.js:6](https://github.com/fastuller88/tururuta-backend-public/blob/797aca048fe0adb4a45607ce24ea7bf8ac6b51ea/api/routes/lomodeboaMainListRoutes.js#L6) |
| Handler | [api/controllers/lomodeboaMainListController.js:3](https://github.com/fastuller88/tururuta-backend-public/blob/797aca048fe0adb4a45607ce24ea7bf8ac6b51ea/api/controllers/lomodeboaMainListController.js#L3) · `lomodeboaMainListControllers.app` |
| Middleware | none; roles: none declared |
| Path parameters | — |
| Query access candidates | — |
| Body access candidates | — |
| Controller HTTP codes | not extracted |
| Common response keys detected | not extracted |

**Consumers**

No directed consumer located in the two frontends reviewed. This does not establish that the operation is obsolete.


## 28. POST `/lomodeboa/user/auth/reset`


| Item | Evidence |
| --- | --- |
| Registration | Mounted · [api/routes/lomodeboaUserListRoutes.js:9](https://github.com/fastuller88/tururuta-backend-public/blob/797aca048fe0adb4a45607ce24ea7bf8ac6b51ea/api/routes/lomodeboaUserListRoutes.js#L9) |
| Handler | [api/controllers/lomodeboaUserListController.js:28](https://github.com/fastuller88/tururuta-backend-public/blob/797aca048fe0adb4a45607ce24ea7bf8ac6b51ea/api/controllers/lomodeboaUserListController.js#L28) · `lomodeboaUserListController.reset_password_token` |
| Middleware | none; roles: none declared |
| Path parameters | — |
| Query access candidates | — |
| Body access candidates | isNew, password, token |
| Controller HTTP codes | 200 |
| Common response keys detected | message, status |

**Consumers**

- [src/components/account/ChangePasswordGuest.vue:101](https://github.com/fastuller88/tururuta-frontend-public/blob/7031b933308096a41cd9f9a25cd6730347cbbd27/src/components/account/ChangePasswordGuest.vue#L101) — connected component/root
- [src/components/account/ConfirmReset.vue:109](https://github.com/fastuller88/tururuta-frontend-public/blob/7031b933308096a41cd9f9a25cd6730347cbbd27/src/components/account/ConfirmReset.vue#L109) — connected component/root

## 29. GET `/lomodeboa/user/auth/reset_password/:email`


| Item | Evidence |
| --- | --- |
| Registration | Mounted · [api/routes/lomodeboaUserListRoutes.js:13](https://github.com/fastuller88/tururuta-backend-public/blob/797aca048fe0adb4a45607ce24ea7bf8ac6b51ea/api/routes/lomodeboaUserListRoutes.js#L13) |
| Handler | [api/controllers/lomodeboaUserListController.js:58](https://github.com/fastuller88/tururuta-backend-public/blob/797aca048fe0adb4a45607ce24ea7bf8ac6b51ea/api/controllers/lomodeboaUserListController.js#L58) · `lomodeboaUserListController.reset_password` |
| Middleware | none; roles: none declared |
| Path parameters | email |
| Query access candidates | — |
| Body access candidates | — |
| Controller HTTP codes | 200, 500 |
| Common response keys detected | message, status |

**Consumers**

- [src/components/account/ResetPassword.vue:83](https://github.com/fastuller88/tururuta-frontend-public/blob/7031b933308096a41cd9f9a25cd6730347cbbd27/src/components/account/ResetPassword.vue#L83) — connected component/root

## 30. GET `/lomodeboa/user/auth/:email/:password`


| Item | Evidence |
| --- | --- |
| Registration | Mounted · [api/routes/lomodeboaUserListRoutes.js:17](https://github.com/fastuller88/tururuta-backend-public/blob/797aca048fe0adb4a45607ce24ea7bf8ac6b51ea/api/routes/lomodeboaUserListRoutes.js#L17) |
| Handler | [api/controllers/lomodeboaUserListController.js:136](https://github.com/fastuller88/tururuta-backend-public/blob/797aca048fe0adb4a45607ce24ea7bf8ac6b51ea/api/controllers/lomodeboaUserListController.js#L136) · `lomodeboaUserListController.verificar_usuario` |
| Middleware | none; roles: none declared |
| Path parameters | email, password |
| Query access candidates | — |
| Body access candidates | — |
| Controller HTTP codes | 200, 500 |
| Common response keys detected | message, status |

**Consumers**

- [src/store.js:97](https://github.com/fastuller88/tururuta-frontend-public/blob/7031b933308096a41cd9f9a25cd6730347cbbd27/src/store.js#L97) — connected component/root

## 31. GET `/lomodeboa/user/auth/validar_email/:email`


| Item | Evidence |
| --- | --- |
| Registration | Mounted · [api/routes/lomodeboaUserListRoutes.js:20](https://github.com/fastuller88/tururuta-backend-public/blob/797aca048fe0adb4a45607ce24ea7bf8ac6b51ea/api/routes/lomodeboaUserListRoutes.js#L20) |
| Handler | [api/controllers/lomodeboaUserListController.js:73](https://github.com/fastuller88/tururuta-backend-public/blob/797aca048fe0adb4a45607ce24ea7bf8ac6b51ea/api/controllers/lomodeboaUserListController.js#L73) · `lomodeboaUserListController.verificar_email_existe` |
| Middleware | none; roles: none declared |
| Path parameters | email |
| Query access candidates | — |
| Body access candidates | — |
| Controller HTTP codes | 200 |
| Common response keys detected | message |

**Consumers**

No directed consumer located in the two frontends reviewed. This does not establish that the operation is obsolete.


## 32. GET `/lomodeboa/user/auth/:email`


| Item | Evidence |
| --- | --- |
| Registration | Mounted · [api/routes/lomodeboaUserListRoutes.js:23](https://github.com/fastuller88/tururuta-backend-public/blob/797aca048fe0adb4a45607ce24ea7bf8ac6b51ea/api/routes/lomodeboaUserListRoutes.js#L23) |
| Handler | [api/controllers/lomodeboaUserListController.js:104](https://github.com/fastuller88/tururuta-backend-public/blob/797aca048fe0adb4a45607ce24ea7bf8ac6b51ea/api/controllers/lomodeboaUserListController.js#L104) · `lomodeboaUserListController.verificar_usuario_email` |
| Middleware | none; roles: none declared |
| Path parameters | email |
| Query access candidates | — |
| Body access candidates | — |
| Controller HTTP codes | 200 |
| Common response keys detected | message, status |

**Consumers**

- [src/components/admin/users/ListUsers.vue:332](https://github.com/fastuller88/tururuta-frontend-public/blob/7031b933308096a41cd9f9a25cd6730347cbbd27/src/components/admin/users/ListUsers.vue#L332) — connected component/root
- [src/components/account/Signup.vue:158](https://github.com/fastuller88/tururuta-frontend-public/blob/7031b933308096a41cd9f9a25cd6730347cbbd27/src/components/account/Signup.vue#L158) — connected component/root

## 33. GET `/lomodeboa/user/auth/domain/name/:domain`


| Item | Evidence |
| --- | --- |
| Registration | Mounted · [api/routes/lomodeboaUserListRoutes.js:27](https://github.com/fastuller88/tururuta-backend-public/blob/797aca048fe0adb4a45607ce24ea7bf8ac6b51ea/api/routes/lomodeboaUserListRoutes.js#L27) |
| Handler | [api/controllers/lomodeboaUserListController.js:86](https://github.com/fastuller88/tururuta-backend-public/blob/797aca048fe0adb4a45607ce24ea7bf8ac6b51ea/api/controllers/lomodeboaUserListController.js#L86) · `lomodeboaUserListController.isDomainTaked` |
| Middleware | none; roles: none declared |
| Path parameters | domain |
| Query access candidates | — |
| Body access candidates | — |
| Controller HTTP codes | 200 |
| Common response keys detected | message |

**Consumers**

- [src/components/admin/settings/CompanySettings.vue:138](https://github.com/fastuller88/tururuta-frontend-public/blob/7031b933308096a41cd9f9a25cd6730347cbbd27/src/components/admin/settings/CompanySettings.vue#L138) — connected component/root
- [src/components/admin/settings/PayoutSettings.vue:120](https://github.com/fastuller88/tururuta-frontend-public/blob/7031b933308096a41cd9f9a25cd6730347cbbd27/src/components/admin/settings/PayoutSettings.vue#L120) — connected component/root
- [src/components/admin/settings/ProfileSettings.vue:163](https://github.com/fastuller88/tururuta-frontend-public/blob/7031b933308096a41cd9f9a25cd6730347cbbd27/src/components/admin/settings/ProfileSettings.vue#L163) — connected component/root
- [src/components/account/Signup.vue:172](https://github.com/fastuller88/tururuta-frontend-public/blob/7031b933308096a41cd9f9a25cd6730347cbbd27/src/components/account/Signup.vue#L172) — connected component/root

## 34. POST `/lomodeboa/user`


| Item | Evidence |
| --- | --- |
| Registration | Mounted · [api/routes/lomodeboaUserListRoutes.js:31](https://github.com/fastuller88/tururuta-backend-public/blob/797aca048fe0adb4a45607ce24ea7bf8ac6b51ea/api/routes/lomodeboaUserListRoutes.js#L31) |
| Handler | [api/controllers/lomodeboaUserListController.js:232](https://github.com/fastuller88/tururuta-backend-public/blob/797aca048fe0adb4a45607ce24ea7bf8ac6b51ea/api/controllers/lomodeboaUserListController.js#L232) · `lomodeboaUserListController.createUserAndCompany` |
| Middleware | none; roles: none declared |
| Path parameters | — |
| Query access candidates | — |
| Body access candidates | email, password, telefono, user |
| Controller HTTP codes | 200, 500 |
| Common response keys detected | company, message |

**Consumers**

- [src/store.js:56](https://github.com/fastuller88/tururuta-frontend-public/blob/7031b933308096a41cd9f9a25cd6730347cbbd27/src/store.js#L56) — connected component/root

## 35. GET `/lomodeboa/user/token/:token`


| Item | Evidence |
| --- | --- |
| Registration | Mounted · [api/routes/lomodeboaUserListRoutes.js:35](https://github.com/fastuller88/tururuta-backend-public/blob/797aca048fe0adb4a45607ce24ea7bf8ac6b51ea/api/routes/lomodeboaUserListRoutes.js#L35) |
| Handler | [api/controllers/lomodeboaUserListController.js:194](https://github.com/fastuller88/tururuta-backend-public/blob/797aca048fe0adb4a45607ce24ea7bf8ac6b51ea/api/controllers/lomodeboaUserListController.js#L194) · `lomodeboaUserListController.getUserByToken` |
| Middleware | none; roles: none declared |
| Path parameters | token |
| Query access candidates | — |
| Body access candidates | — |
| Controller HTTP codes | 200, 500 |
| Common response keys detected | message, status, token |

**Consumers**

- [src/store.js:155](https://github.com/fastuller88/tururuta-frontend-public/blob/7031b933308096a41cd9f9a25cd6730347cbbd27/src/store.js#L155) — connected component/root
- [src/store.js:240](https://github.com/fastuller88/tururuta-frontend-public/blob/7031b933308096a41cd9f9a25cd6730347cbbd27/src/store.js#L240) — connected component/root

## 36. GET `/lomodeboa/users/:company`


| Item | Evidence |
| --- | --- |
| Registration | Mounted · [api/routes/lomodeboaUserListRoutes.js:39](https://github.com/fastuller88/tururuta-backend-public/blob/797aca048fe0adb4a45607ce24ea7bf8ac6b51ea/api/routes/lomodeboaUserListRoutes.js#L39) |
| Handler | [api/controllers/lomodeboaUserListController.js:184](https://github.com/fastuller88/tururuta-backend-public/blob/797aca048fe0adb4a45607ce24ea7bf8ac6b51ea/api/controllers/lomodeboaUserListController.js#L184) · `lomodeboaUserListController.getUsers` |
| Middleware | local; roles: admin |
| Path parameters | company |
| Query access candidates | — |
| Body access candidates | — |
| Controller HTTP codes | 200, 500 |
| Common response keys detected | company, status |

**Consumers**

- [src/components/admin/users/ListUsers.vue:473](https://github.com/fastuller88/tururuta-frontend-public/blob/7031b933308096a41cd9f9a25cd6730347cbbd27/src/components/admin/users/ListUsers.vue#L473) — connected component/root

## 37. POST `/lomodeboa/user/new`


| Item | Evidence |
| --- | --- |
| Registration | Mounted · [api/routes/lomodeboaUserListRoutes.js:42](https://github.com/fastuller88/tururuta-backend-public/blob/797aca048fe0adb4a45607ce24ea7bf8ac6b51ea/api/routes/lomodeboaUserListRoutes.js#L42) |
| Handler | [api/controllers/lomodeboaUserListController.js:272](https://github.com/fastuller88/tururuta-backend-public/blob/797aca048fe0adb4a45607ce24ea7bf8ac6b51ea/api/controllers/lomodeboaUserListController.js#L272) · `lomodeboaUserListController.createUser` |
| Middleware | local; roles: admin |
| Path parameters | — |
| Query access candidates | — |
| Body access candidates | company, email, name, phone, place, role |
| Controller HTTP codes | 200, 500 |
| Common response keys detected | company, message, status |

**Consumers**

- [src/components/admin/users/ListUsers.vue:392](https://github.com/fastuller88/tururuta-frontend-public/blob/7031b933308096a41cd9f9a25cd6730347cbbd27/src/components/admin/users/ListUsers.vue#L392) — connected component/root

## 38. POST `/lomodeboa/user/update`


| Item | Evidence |
| --- | --- |
| Registration | Mounted · [api/routes/lomodeboaUserListRoutes.js:45](https://github.com/fastuller88/tururuta-backend-public/blob/797aca048fe0adb4a45607ce24ea7bf8ac6b51ea/api/routes/lomodeboaUserListRoutes.js#L45) |
| Handler | [api/controllers/lomodeboaUserListController.js:306](https://github.com/fastuller88/tururuta-backend-public/blob/797aca048fe0adb4a45607ce24ea7bf8ac6b51ea/api/controllers/lomodeboaUserListController.js#L306) · `lomodeboaUserListController.updateUser` |
| Middleware | local; roles: admin |
| Path parameters | — |
| Query access candidates | — |
| Body access candidates | companyId, data, userId |
| Controller HTTP codes | 200, 500 |
| Common response keys detected | company, message, user |

**Consumers**

- [src/components/admin/users/ListUsers.vue:444](https://github.com/fastuller88/tururuta-frontend-public/blob/7031b933308096a41cd9f9a25cd6730347cbbd27/src/components/admin/users/ListUsers.vue#L444) — connected component/root

## 39. GET `/lomodeboa/admin/payment/company/tour/:idCompany/:idTour`


| Item | Evidence |
| --- | --- |
| Registration | Mounted · [api/routes/lomodeboaPaymentRoutes.js:7](https://github.com/fastuller88/tururuta-backend-public/blob/797aca048fe0adb4a45607ce24ea7bf8ac6b51ea/api/routes/lomodeboaPaymentRoutes.js#L7) |
| Handler | [api/controllers/lomodeboaPaymentController.js:6](https://github.com/fastuller88/tururuta-backend-public/blob/797aca048fe0adb4a45607ce24ea7bf8ac6b51ea/api/controllers/lomodeboaPaymentController.js#L6) · `lomodeboaPaymentControllers.getPayments` |
| Middleware | local; roles: admin, agent |
| Path parameters | idCompany, idTour |
| Query access candidates | — |
| Body access candidates | — |
| Controller HTTP codes | not extracted |
| Common response keys detected | not extracted |

**Consumers**

No directed consumer located in the two frontends reviewed. This does not establish that the operation is obsolete.


## 40. POST `/lomodeboa/admin/shipment/add`


| Item | Evidence |
| --- | --- |
| Registration | Mounted · [api/routes/lomodeboaShipmentRoutes.js:9](https://github.com/fastuller88/tururuta-backend-public/blob/797aca048fe0adb4a45607ce24ea7bf8ac6b51ea/api/routes/lomodeboaShipmentRoutes.js#L9) |
| Handler | [api/controllers/lomodeboaShipmentController.js:20](https://github.com/fastuller88/tururuta-backend-public/blob/797aca048fe0adb4a45607ce24ea7bf8ac6b51ea/api/controllers/lomodeboaShipmentController.js#L20) · `lomodeboaShipmentControllers.addShipmentToTour` |
| Middleware | local; roles: admin, agent |
| Path parameters | — |
| Query access candidates | — |
| Body access candidates | companyId, infoShipment, payment, shipmentId, tourId, track, whoReceive, whoSend |
| Controller HTTP codes | 200, 500 |
| Common response keys detected | data, message, status |

**Consumers**

- [src/components/admin/shipment/NewShipment.vue:392](https://github.com/fastuller88/tururuta-frontend-public/blob/7031b933308096a41cd9f9a25cd6730347cbbd27/src/components/admin/shipment/NewShipment.vue#L392) — connected component/root

## 41. POST `/lomodeboa/admin/shipment/find`


| Item | Evidence |
| --- | --- |
| Registration | Mounted · [api/routes/lomodeboaShipmentRoutes.js:15](https://github.com/fastuller88/tururuta-backend-public/blob/797aca048fe0adb4a45607ce24ea7bf8ac6b51ea/api/routes/lomodeboaShipmentRoutes.js#L15) |
| Handler | [api/controllers/lomodeboaShipmentController.js:146](https://github.com/fastuller88/tururuta-backend-public/blob/797aca048fe0adb4a45607ce24ea7bf8ac6b51ea/api/controllers/lomodeboaShipmentController.js#L146) · `lomodeboaShipmentControllers.findShipmments` |
| Middleware | local; roles: admin, agent |
| Path parameters | — |
| Query access candidates | — |
| Body access candidates | agent, code, companyId, indexOf, length, shortdate, shortdateF, since, tour, track, unity, until, whoReceiveId, whoReceiveName, whoSendId, whoSendName |
| Controller HTTP codes | 200 |
| Common response keys detected | data, message |

**Consumers**

- [src/components/admin/shipment/ListShipment.vue:489](https://github.com/fastuller88/tururuta-frontend-public/blob/7031b933308096a41cd9f9a25cd6730347cbbd27/src/components/admin/shipment/ListShipment.vue#L489) — connected component/root

## 42. GET `/lomodeboa/companies`


| Item | Evidence |
| --- | --- |
| Registration | Mounted · [api/routes/lomodeboaCompanyListRoutes.js:9](https://github.com/fastuller88/tururuta-backend-public/blob/797aca048fe0adb4a45607ce24ea7bf8ac6b51ea/api/routes/lomodeboaCompanyListRoutes.js#L9) |
| Handler | [api/controllers/lomodeboaCompanyController.js:10](https://github.com/fastuller88/tururuta-backend-public/blob/797aca048fe0adb4a45607ce24ea7bf8ac6b51ea/api/controllers/lomodeboaCompanyController.js#L10) · `lomodeboaCompanieListControllers.list_all_companies` |
| Middleware | none; roles: none declared |
| Path parameters | — |
| Query access candidates | — |
| Body access candidates | — |
| Controller HTTP codes | not extracted |
| Common response keys detected | not extracted |

**Consumers**

No directed consumer located in the two frontends reviewed. This does not establish that the operation is obsolete.


## 43. GET `/lomodeboa/companies/trayectos/:lugar_salida/:lugar_destino`


| Item | Evidence |
| --- | --- |
| Registration | Mounted · [api/routes/lomodeboaCompanyListRoutes.js:12](https://github.com/fastuller88/tururuta-backend-public/blob/797aca048fe0adb4a45607ce24ea7bf8ac6b51ea/api/routes/lomodeboaCompanyListRoutes.js#L12) |
| Handler | [api/controllers/lomodeboaCompanyController.js:69](https://github.com/fastuller88/tururuta-backend-public/blob/797aca048fe0adb4a45607ce24ea7bf8ac6b51ea/api/controllers/lomodeboaCompanyController.js#L69) · `lomodeboaCompanieListControllers.list_companies_for_trayecto` |
| Middleware | none; roles: none declared |
| Path parameters | lugar_salida, lugar_destino |
| Query access candidates | — |
| Body access candidates | — |
| Controller HTTP codes | not extracted |
| Common response keys detected | not extracted |

**Consumers**

- [src/components/ResultadoBusqueda.vue:506](https://github.com/fastuller88/tururuta-frontend-public/blob/7031b933308096a41cd9f9a25cd6730347cbbd27/src/components/ResultadoBusqueda.vue#L506) — connected component/root

## 44. GET `/lomodeboa/config/vehicle/types`


| Item | Evidence |
| --- | --- |
| Registration | Mounted · [api/routes/lomodeboaCompanyListRoutes.js:15](https://github.com/fastuller88/tururuta-backend-public/blob/797aca048fe0adb4a45607ce24ea7bf8ac6b51ea/api/routes/lomodeboaCompanyListRoutes.js#L15) |
| Handler | [api/controllers/lomodeboaConfigurationController.js:6](https://github.com/fastuller88/tururuta-backend-public/blob/797aca048fe0adb4a45607ce24ea7bf8ac6b51ea/api/controllers/lomodeboaConfigurationController.js#L6) · `lomodeboaConfigurationController.getTransportType` |
| Middleware | none; roles: none declared |
| Path parameters | — |
| Query access candidates | — |
| Body access candidates | — |
| Controller HTTP codes | not extracted |
| Common response keys detected | not extracted |

**Consumers**

- [src/components/admin/CreateRoute.vue:1259](https://github.com/fastuller88/tururuta-frontend-public/blob/7031b933308096a41cd9f9a25cd6730347cbbd27/src/components/admin/CreateRoute.vue#L1259) — connected component/root
- [src/components/admin/office/NewOffice.vue:869](https://github.com/fastuller88/tururuta-frontend-public/blob/7031b933308096a41cd9f9a25cd6730347cbbd27/src/components/admin/office/NewOffice.vue#L869) — connected component/root

## 45. GET `/lomodeboa/company/find/:idCompany`


| Item | Evidence |
| --- | --- |
| Registration | Mounted · [api/routes/lomodeboaCompanyListRoutes.js:18](https://github.com/fastuller88/tururuta-backend-public/blob/797aca048fe0adb4a45607ce24ea7bf8ac6b51ea/api/routes/lomodeboaCompanyListRoutes.js#L18) |
| Handler | [api/controllers/lomodeboaCompanyController.js:133](https://github.com/fastuller88/tururuta-backend-public/blob/797aca048fe0adb4a45607ce24ea7bf8ac6b51ea/api/controllers/lomodeboaCompanyController.js#L133) · `lomodeboaCompanieListControllers.find_company` |
| Middleware | none; roles: none declared |
| Path parameters | idCompany |
| Query access candidates | — |
| Body access candidates | — |
| Controller HTTP codes | 200, 500 |
| Common response keys detected | message |

**Consumers**

- [src/components/admin/CreateRoute.vue:635](https://github.com/fastuller88/tururuta-frontend-public/blob/7031b933308096a41cd9f9a25cd6730347cbbd27/src/components/admin/CreateRoute.vue#L635) — connected component/root
- [src/components/admin/panelDashboard/PanelRoutes.vue:118](https://github.com/fastuller88/tururuta-frontend-public/blob/7031b933308096a41cd9f9a25cd6730347cbbd27/src/components/admin/panelDashboard/PanelRoutes.vue#L118) — connected component/root
- [src/components/admin/drivers/ListDrivers.vue:288](https://github.com/fastuller88/tururuta-frontend-public/blob/7031b933308096a41cd9f9a25cd6730347cbbd27/src/components/admin/drivers/ListDrivers.vue#L288) — connected component/root
- [src/components/admin/route/ListRoutesCompany.vue:169](https://github.com/fastuller88/tururuta-frontend-public/blob/7031b933308096a41cd9f9a25cd6730347cbbd27/src/components/admin/route/ListRoutesCompany.vue#L169) — connected component/root
- [src/components/admin/booking/Booking.vue:666](https://github.com/fastuller88/tururuta-frontend-public/blob/7031b933308096a41cd9f9a25cd6730347cbbd27/src/components/admin/booking/Booking.vue#L666) — connected component/root
- [src/components/admin/booking/ChangeBooking.vue:347](https://github.com/fastuller88/tururuta-frontend-public/blob/7031b933308096a41cd9f9a25cd6730347cbbd27/src/components/admin/booking/ChangeBooking.vue#L347) — connected component/root
- [src/components/admin/template/ListTemplates.vue:252](https://github.com/fastuller88/tururuta-frontend-public/blob/7031b933308096a41cd9f9a25cd6730347cbbd27/src/components/admin/template/ListTemplates.vue#L252) — connected component/root
- [src/components/admin/template/NewTemplate.vue:375](https://github.com/fastuller88/tururuta-frontend-public/blob/7031b933308096a41cd9f9a25cd6730347cbbd27/src/components/admin/template/NewTemplate.vue#L375) — connected component/root
- [src/components/admin/units/ListUnits.vue:433](https://github.com/fastuller88/tururuta-frontend-public/blob/7031b933308096a41cd9f9a25cd6730347cbbd27/src/components/admin/units/ListUnits.vue#L433) — connected component/root
- [src/components/admin/price/NewPriceOld.vue:470](https://github.com/fastuller88/tururuta-frontend-public/blob/7031b933308096a41cd9f9a25cd6730347cbbd27/src/components/admin/price/NewPriceOld.vue#L470) — no router/root connection located
- [src/components/admin/price/ListPrices.vue:135](https://github.com/fastuller88/tururuta-frontend-public/blob/7031b933308096a41cd9f9a25cd6730347cbbd27/src/components/admin/price/ListPrices.vue#L135) — connected component/root
- [src/components/admin/price/NewPrice.vue:142](https://github.com/fastuller88/tururuta-frontend-public/blob/7031b933308096a41cd9f9a25cd6730347cbbd27/src/components/admin/price/NewPrice.vue#L142) — connected component/root
- [src/components/admin/timetable/TimeTable.vue:637](https://github.com/fastuller88/tururuta-frontend-public/blob/7031b933308096a41cd9f9a25cd6730347cbbd27/src/components/admin/timetable/TimeTable.vue#L637) — connected component/root
- [src/components/admin/timetable/DayTimeTable.vue:746](https://github.com/fastuller88/tururuta-frontend-public/blob/7031b933308096a41cd9f9a25cd6730347cbbd27/src/components/admin/timetable/DayTimeTable.vue#L746) — connected component/root

## 46. POST `/lomodeboa/booking`


| Item | Evidence |
| --- | --- |
| Registration | Mounted · [api/routes/lomodeboaBookingListRoutes.js:8](https://github.com/fastuller88/tururuta-backend-public/blob/797aca048fe0adb4a45607ce24ea7bf8ac6b51ea/api/routes/lomodeboaBookingListRoutes.js#L8) |
| Handler | [api/controllers/lomodeboaBookingListController.js:11](https://github.com/fastuller88/tururuta-backend-public/blob/797aca048fe0adb4a45607ce24ea7bf8ac6b51ea/api/controllers/lomodeboaBookingListController.js#L11) · `lomodeboaBookingListControllers.create_booking` |
| Middleware | local; roles: admin, agent |
| Path parameters | — |
| Query access candidates | — |
| Body access candidates | ciudad_destino, ciudad_origen, direccion_destino, direccion_origen, duracion, fecha_salida, hora_llegada, hora_salida, id_horario, logo, nombre_cooperativa, numero_personas, pais_destino, pais_origen, precio, tramo, valor_servicio, via |
| Controller HTTP codes | 200, 500 |
| Common response keys detected | message |

**Consumers**

- [src/components/schedule/ScheduleCard.vue:194](https://github.com/fastuller88/tururuta-frontend-public/blob/7031b933308096a41cd9f9a25cd6730347cbbd27/src/components/schedule/ScheduleCard.vue#L194) — connected component/root

## 47. GET `/lomodeboa/booking/:id_booking`


| Item | Evidence |
| --- | --- |
| Registration | Mounted · [api/routes/lomodeboaBookingListRoutes.js:11](https://github.com/fastuller88/tururuta-backend-public/blob/797aca048fe0adb4a45607ce24ea7bf8ac6b51ea/api/routes/lomodeboaBookingListRoutes.js#L11) |
| Handler | [api/controllers/lomodeboaBookingListController.js:46](https://github.com/fastuller88/tururuta-backend-public/blob/797aca048fe0adb4a45607ce24ea7bf8ac6b51ea/api/controllers/lomodeboaBookingListController.js#L46) · `lomodeboaBookingListControllers.find_booking` |
| Middleware | local; roles: admin, agent |
| Path parameters | id_booking |
| Query access candidates | — |
| Body access candidates | — |
| Controller HTTP codes | 200, 500 |
| Common response keys detected | message |

**Consumers**

No directed consumer located in the two frontends reviewed. This does not establish that the operation is obsolete.


## 48. GET `/lomodeboa/virtualtransport/:id_horario/:fecha_salida/:tramo`


| Item | Evidence |
| --- | --- |
| Registration | Mounted · [api/routes/lomodeboaVirtualTransportListRoutes.js:5](https://github.com/fastuller88/tururuta-backend-public/blob/797aca048fe0adb4a45607ce24ea7bf8ac6b51ea/api/routes/lomodeboaVirtualTransportListRoutes.js#L5) |
| Handler | [api/controllers/lomodeboaVirtualTransportListController.js:10](https://github.com/fastuller88/tururuta-backend-public/blob/797aca048fe0adb4a45607ce24ea7bf8ac6b51ea/api/controllers/lomodeboaVirtualTransportListController.js#L10) · `lomodeboaVirtualTransportListControllers.find_virtual_transport` |
| Middleware | none; roles: none declared |
| Path parameters | id_horario, fecha_salida, tramo |
| Query access candidates | — |
| Body access candidates | — |
| Controller HTTP codes | 200, 500 |
| Common response keys detected | message |

**Consumers**

No directed consumer located in the two frontends reviewed. This does not establish that the operation is obsolete.


## 49. POST `/lomodeboa/virtualtransport/booking`


| Item | Evidence |
| --- | --- |
| Registration | Mounted · [api/routes/lomodeboaVirtualTransportListRoutes.js:8](https://github.com/fastuller88/tururuta-backend-public/blob/797aca048fe0adb4a45607ce24ea7bf8ac6b51ea/api/routes/lomodeboaVirtualTransportListRoutes.js#L8) |
| Handler | [api/controllers/lomodeboaVirtualTransportListController.js:84](https://github.com/fastuller88/tururuta-backend-public/blob/797aca048fe0adb4a45607ce24ea7bf8ac6b51ea/api/controllers/lomodeboaVirtualTransportListController.js#L84) · `lomodeboaVirtualTransportListControllers.booking_virtual_transport` |
| Middleware | none; roles: none declared |
| Path parameters | — |
| Query access candidates | — |
| Body access candidates | fecha_salida, id_booking, id_horario, numero_asiento, tramo |
| Controller HTTP codes | 200, 500 |
| Common response keys detected | message |

**Consumers**

No directed consumer located in the two frontends reviewed. This does not establish that the operation is obsolete.


## 50. POST `/lomodeboa/virtualtransport/unbooking`


| Item | Evidence |
| --- | --- |
| Registration | Mounted · [api/routes/lomodeboaVirtualTransportListRoutes.js:11](https://github.com/fastuller88/tururuta-backend-public/blob/797aca048fe0adb4a45607ce24ea7bf8ac6b51ea/api/routes/lomodeboaVirtualTransportListRoutes.js#L11) |
| Handler | [api/controllers/lomodeboaVirtualTransportListController.js:152](https://github.com/fastuller88/tururuta-backend-public/blob/797aca048fe0adb4a45607ce24ea7bf8ac6b51ea/api/controllers/lomodeboaVirtualTransportListController.js#L152) · `lomodeboaVirtualTransportListControllers.unbooking_virtual_transport` |
| Middleware | none; roles: none declared |
| Path parameters | — |
| Query access candidates | — |
| Body access candidates | fecha_salida, id_booking, id_horario, numero_asiento, tramo |
| Controller HTTP codes | 200, 500 |
| Common response keys detected | message |

**Consumers**

No directed consumer located in the two frontends reviewed. This does not establish that the operation is obsolete.


## 51. GET `/lomodeboa/client/:id/:company`


| Item | Evidence |
| --- | --- |
| Registration | Mounted · [api/routes/lomodeboaClientRoutes.js:8](https://github.com/fastuller88/tururuta-backend-public/blob/797aca048fe0adb4a45607ce24ea7bf8ac6b51ea/api/routes/lomodeboaClientRoutes.js#L8) |
| Handler | [api/controllers/lomodeboaClientController.js:7](https://github.com/fastuller88/tururuta-backend-public/blob/797aca048fe0adb4a45607ce24ea7bf8ac6b51ea/api/controllers/lomodeboaClientController.js#L7) · `lomodeboaClientControllers.getClientById` |
| Middleware | local; roles: admin, agent |
| Path parameters | id, company |
| Query access candidates | — |
| Body access candidates | — |
| Controller HTTP codes | not extracted |
| Common response keys detected | not extracted |

**Consumers**

- [src/components/admin/booking/Passang.vue:409](https://github.com/fastuller88/tururuta-frontend-public/blob/7031b933308096a41cd9f9a25cd6730347cbbd27/src/components/admin/booking/Passang.vue#L409) — connected component/root

## 52. POST `/lomodeboa/schedule/find`


| Item | Evidence |
| --- | --- |
| Registration | Mounted · [api/routes/lomodeboaHorarioListRoutes.js:7](https://github.com/fastuller88/tururuta-backend-public/blob/797aca048fe0adb4a45607ce24ea7bf8ac6b51ea/api/routes/lomodeboaHorarioListRoutes.js#L7) |
| Handler | [api/controllers/lomodeboaHorarioListController.js:37](https://github.com/fastuller88/tururuta-backend-public/blob/797aca048fe0adb4a45607ce24ea7bf8ac6b51ea/api/controllers/lomodeboaHorarioListController.js#L37) · `lomodeboaHorarioListControllers.searchSchedules` |
| Middleware | local; roles: admin, agent, global |
| Path parameters | — |
| Query access candidates | — |
| Body access candidates | companyId, date_salida, destino, global, length, salida |
| Controller HTTP codes | 500 |
| Common response keys detected | message |

**Consumers**

- [src/components/admin/schedule/SearchSchedule.vue:494](https://github.com/fastuller88/tururuta-frontend-public/blob/7031b933308096a41cd9f9a25cd6730347cbbd27/src/components/admin/schedule/SearchSchedule.vue#L494) — connected component/root
- [src/components/admin/schedule/SearchScheduleRemoteSearch.vue:472](https://github.com/fastuller88/tururuta-frontend-public/blob/7031b933308096a41cd9f9a25cd6730347cbbd27/src/components/admin/schedule/SearchScheduleRemoteSearch.vue#L472) — no router/root connection located
- [src/components/admin/ticket/EditTicket.vue:398](https://github.com/fastuller88/tururuta-frontend-public/blob/7031b933308096a41cd9f9a25cd6730347cbbd27/src/components/admin/ticket/EditTicket.vue#L398) — connected component/root
- [BuscarFly frontend: src/components/search/schedule/SearchSchedule.vue:629](https://github.com/fastuller88/buscarfly-frontend-public/blob/13eab4d2eda30c75e65b60efff5b85b668d244ef/src/components/search/schedule/SearchSchedule.vue#L629) — static call reference
- [BuscarFly frontend: src/components/search/schedule/SearchSchedule.vue:697](https://github.com/fastuller88/buscarfly-frontend-public/blob/13eab4d2eda30c75e65b60efff5b85b668d244ef/src/components/search/schedule/SearchSchedule.vue#L697) — static call reference

## 53. POST `/lomodeboa/admin/booking/new`


| Item | Evidence |
| --- | --- |
| Registration | Mounted · [api/routes/lomodeboaHorarioListRoutes.js:11](https://github.com/fastuller88/tururuta-backend-public/blob/797aca048fe0adb4a45607ce24ea7bf8ac6b51ea/api/routes/lomodeboaHorarioListRoutes.js#L11) |
| Handler | [api/controllers/lomodeboaHorarioListController.js:594](https://github.com/fastuller88/tururuta-backend-public/blob/797aca048fe0adb4a45607ce24ea7bf8ac6b51ea/api/controllers/lomodeboaHorarioListController.js#L594) · `lomodeboaHorarioListControllers.createBooking` |
| Middleware | local; roles: admin, agent, global |
| Path parameters | — |
| Query access candidates | — |
| Body access candidates | — |
| Controller HTTP codes | not extracted |
| Common response keys detected | not extracted |

**Consumers**

No directed consumer located in the two frontends reviewed. This does not establish that the operation is obsolete.


## 54. POST `/lomodeboa/admin/seat/booking`


| Item | Evidence |
| --- | --- |
| Registration | Mounted · [api/routes/lomodeboaHorarioListRoutes.js:16](https://github.com/fastuller88/tururuta-backend-public/blob/797aca048fe0adb4a45607ce24ea7bf8ac6b51ea/api/routes/lomodeboaHorarioListRoutes.js#L16) |
| Handler | [api/controllers/lomodeboaHorarioListController.js:624](https://github.com/fastuller88/tururuta-backend-public/blob/797aca048fe0adb4a45607ce24ea7bf8ac6b51ea/api/controllers/lomodeboaHorarioListController.js#L624) · `lomodeboaHorarioListControllers.bookingSeat` |
| Middleware | local; roles: admin, agent, global |
| Path parameters | — |
| Query access candidates | — |
| Body access candidates | seat, tourId |
| Controller HTTP codes | 200, 500 |
| Common response keys detected | data, message |

**Consumers**

- [src/components/bus_types/Seat.vue:108](https://github.com/fastuller88/tururuta-frontend-public/blob/7031b933308096a41cd9f9a25cd6730347cbbd27/src/components/bus_types/Seat.vue#L108) — connected component/root
- [BuscarFly frontend: src/components/bus_types/Seat.vue:118](https://github.com/fastuller88/buscarfly-frontend-public/blob/13eab4d2eda30c75e65b60efff5b85b668d244ef/src/components/bus_types/Seat.vue#L118) — static call reference

## 55. GET `/lomodeboa/admin/tour/seats/:idTour/:tramo/:idUser/:code/:global`


| Item | Evidence |
| --- | --- |
| Registration | Mounted · [api/routes/lomodeboaHorarioListRoutes.js:20](https://github.com/fastuller88/tururuta-backend-public/blob/797aca048fe0adb4a45607ce24ea7bf8ac6b51ea/api/routes/lomodeboaHorarioListRoutes.js#L20) |
| Handler | [api/controllers/lomodeboaHorarioListController.js:756](https://github.com/fastuller88/tururuta-backend-public/blob/797aca048fe0adb4a45607ce24ea7bf8ac6b51ea/api/controllers/lomodeboaHorarioListController.js#L756) · `lomodeboaHorarioListControllers.getSeatsOfTour` |
| Middleware | local; roles: admin, agent, global |
| Path parameters | idTour, tramo, idUser, code, global |
| Query access candidates | — |
| Body access candidates | — |
| Controller HTTP codes | 200, 500 |
| Common response keys detected | not extracted |

**Consumers**

- [src/components/admin/booking/Booking.vue:824](https://github.com/fastuller88/tururuta-frontend-public/blob/7031b933308096a41cd9f9a25cd6730347cbbd27/src/components/admin/booking/Booking.vue#L824) — connected component/root
- [src/components/admin/booking/Booking.vue:890](https://github.com/fastuller88/tururuta-frontend-public/blob/7031b933308096a41cd9f9a25cd6730347cbbd27/src/components/admin/booking/Booking.vue#L890) — connected component/root
- [src/components/admin/booking/ChangeBooking.vue:453](https://github.com/fastuller88/tururuta-frontend-public/blob/7031b933308096a41cd9f9a25cd6730347cbbd27/src/components/admin/booking/ChangeBooking.vue#L453) — connected component/root
- [src/components/admin/booking/ChangeBooking.vue:480](https://github.com/fastuller88/tururuta-frontend-public/blob/7031b933308096a41cd9f9a25cd6730347cbbd27/src/components/admin/booking/ChangeBooking.vue#L480) — connected component/root
- [BuscarFly frontend: src/components/booking/Booking.vue:866](https://github.com/fastuller88/buscarfly-frontend-public/blob/13eab4d2eda30c75e65b60efff5b85b668d244ef/src/components/booking/Booking.vue#L866) — static call reference
- [BuscarFly frontend: src/components/booking/Booking.vue:1008](https://github.com/fastuller88/buscarfly-frontend-public/blob/13eab4d2eda30c75e65b60efff5b85b668d244ef/src/components/booking/Booking.vue#L1008) — static call reference

## 56. GET `/lomodeboa/admin/tour/reload/seats/:idTour/:tramo/:idUser/:code`


| Item | Evidence |
| --- | --- |
| Registration | Mounted · [api/routes/lomodeboaHorarioListRoutes.js:25](https://github.com/fastuller88/tururuta-backend-public/blob/797aca048fe0adb4a45607ce24ea7bf8ac6b51ea/api/routes/lomodeboaHorarioListRoutes.js#L25) |
| Handler | [api/controllers/lomodeboaHorarioListController.js:778](https://github.com/fastuller88/tururuta-backend-public/blob/797aca048fe0adb4a45607ce24ea7bf8ac6b51ea/api/controllers/lomodeboaHorarioListController.js#L778) · `lomodeboaHorarioListControllers.getReloadSeatsOfTour` |
| Middleware | local; roles: admin, agent, global |
| Path parameters | idTour, tramo, idUser, code |
| Query access candidates | — |
| Body access candidates | — |
| Controller HTTP codes | 200, 500 |
| Common response keys detected | not extracted |

**Consumers**

- [src/components/admin/booking/Booking.vue:647](https://github.com/fastuller88/tururuta-frontend-public/blob/7031b933308096a41cd9f9a25cd6730347cbbd27/src/components/admin/booking/Booking.vue#L647) — connected component/root
- [src/components/admin/booking/ChangeBooking.vue:328](https://github.com/fastuller88/tururuta-frontend-public/blob/7031b933308096a41cd9f9a25cd6730347cbbd27/src/components/admin/booking/ChangeBooking.vue#L328) — connected component/root
- [BuscarFly frontend: src/components/booking/Booking.vue:636](https://github.com/fastuller88/buscarfly-frontend-public/blob/13eab4d2eda30c75e65b60efff5b85b668d244ef/src/components/booking/Booking.vue#L636) — static call reference

## 57. POST `/lomodeboa/admin/seat/booking/pay`


| Item | Evidence |
| --- | --- |
| Registration | Mounted · [api/routes/lomodeboaHorarioListRoutes.js:30](https://github.com/fastuller88/tururuta-backend-public/blob/797aca048fe0adb4a45607ce24ea7bf8ac6b51ea/api/routes/lomodeboaHorarioListRoutes.js#L30) |
| Handler | [api/controllers/lomodeboaHorarioListController.js:1037](https://github.com/fastuller88/tururuta-backend-public/blob/797aca048fe0adb4a45607ce24ea7bf8ac6b51ea/api/controllers/lomodeboaHorarioListController.js#L1037) · `lomodeboaHorarioListControllers.payBookingSeat` |
| Middleware | local; roles: admin, agent, global |
| Path parameters | — |
| Query access candidates | — |
| Body access candidates | code, companyId, idTrack, passangers, payment, tourId, track, trackCities |
| Controller HTTP codes | 200, 500 |
| Common response keys detected | data, message, status |

**Consumers**

- [src/components/admin/booking/Booking.vue:753](https://github.com/fastuller88/tururuta-frontend-public/blob/7031b933308096a41cd9f9a25cd6730347cbbd27/src/components/admin/booking/Booking.vue#L753) — connected component/root
- [BuscarFly backend: api/controllers/admin/lomodeboaBookingController.js:81](https://github.com/fastuller88/buscarfly-backend-public/blob/4f6621227b1fc662a41d99d5c551bcf6635296e7/api/controllers/admin/lomodeboaBookingController.js#L81) — provider confirmation routine; interrupted before this request in the reviewed revision

## 58. POST `/lomodeboa/admin/seat/unbooking`


| Item | Evidence |
| --- | --- |
| Registration | Mounted · [api/routes/lomodeboaHorarioListRoutes.js:35](https://github.com/fastuller88/tururuta-backend-public/blob/797aca048fe0adb4a45607ce24ea7bf8ac6b51ea/api/routes/lomodeboaHorarioListRoutes.js#L35) |
| Handler | [api/controllers/lomodeboaHorarioListController.js:1227](https://github.com/fastuller88/tururuta-backend-public/blob/797aca048fe0adb4a45607ce24ea7bf8ac6b51ea/api/controllers/lomodeboaHorarioListController.js#L1227) · `lomodeboaHorarioListControllers.unBookingSeat` |
| Middleware | local; roles: admin, agent, global |
| Path parameters | — |
| Query access candidates | — |
| Body access candidates | seat, tourId |
| Controller HTTP codes | 200 |
| Common response keys detected | message |

**Consumers**

- [src/components/bus_types/Seat.vue:145](https://github.com/fastuller88/tururuta-frontend-public/blob/7031b933308096a41cd9f9a25cd6730347cbbd27/src/components/bus_types/Seat.vue#L145) — connected component/root
- [BuscarFly frontend: src/components/bus_types/Seat.vue:157](https://github.com/fastuller88/buscarfly-frontend-public/blob/13eab4d2eda30c75e65b60efff5b85b668d244ef/src/components/bus_types/Seat.vue#L157) — static call reference

## 59. POST `/lomodeboa/admin/tour/change_in_tour`


| Item | Evidence |
| --- | --- |
| Registration | Mounted · [api/routes/lomodeboaHorarioListRoutes.js:40](https://github.com/fastuller88/tururuta-backend-public/blob/797aca048fe0adb4a45607ce24ea7bf8ac6b51ea/api/routes/lomodeboaHorarioListRoutes.js#L40) |
| Handler | [api/controllers/lomodeboaHorarioListController.js:1252](https://github.com/fastuller88/tururuta-backend-public/blob/797aca048fe0adb4a45607ce24ea7bf8ac6b51ea/api/controllers/lomodeboaHorarioListController.js#L1252) · `lomodeboaHorarioListControllers.changeInTour` |
| Middleware | local; roles: admin, agent |
| Path parameters | — |
| Query access candidates | — |
| Body access candidates | attr, tourId, value |
| Controller HTTP codes | 200 |
| Common response keys detected | data, message |

**Consumers**

- [src/components/admin/booking/Booking.vue:518](https://github.com/fastuller88/tururuta-frontend-public/blob/7031b933308096a41cd9f9a25cd6730347cbbd27/src/components/admin/booking/Booking.vue#L518) — connected component/root
- [src/components/admin/booking/Booking.vue:539](https://github.com/fastuller88/tururuta-frontend-public/blob/7031b933308096a41cd9f9a25cd6730347cbbd27/src/components/admin/booking/Booking.vue#L539) — connected component/root
- [src/components/admin/booking/ChangeBooking.vue:238](https://github.com/fastuller88/tururuta-frontend-public/blob/7031b933308096a41cd9f9a25cd6730347cbbd27/src/components/admin/booking/ChangeBooking.vue#L238) — connected component/root

## 60. POST `/lomodeboa/schedule/find/oneday`


| Item | Evidence |
| --- | --- |
| Registration | Mounted · [api/routes/lomodeboaHorarioListRoutes.js:45](https://github.com/fastuller88/tururuta-backend-public/blob/797aca048fe0adb4a45607ce24ea7bf8ac6b51ea/api/routes/lomodeboaHorarioListRoutes.js#L45) |
| Handler | [api/controllers/lomodeboaHorarioListController.js:162](https://github.com/fastuller88/tururuta-backend-public/blob/797aca048fe0adb4a45607ce24ea7bf8ac6b51ea/api/controllers/lomodeboaHorarioListController.js#L162) · `lomodeboaHorarioListControllers.searchSchedulesOneDay` |
| Middleware | local; roles: admin, agent, global |
| Path parameters | — |
| Query access candidates | — |
| Body access candidates | companyId, date_salida, length |
| Controller HTTP codes | 500 |
| Common response keys detected | message |

**Consumers**

- [src/components/admin/panelDashboard/PanelStatistics.vue:135](https://github.com/fastuller88/tururuta-frontend-public/blob/7031b933308096a41cd9f9a25cd6730347cbbd27/src/components/admin/panelDashboard/PanelStatistics.vue#L135) — connected component/root
- [src/components/admin/panelDashboard/PanelTours.vue:317](https://github.com/fastuller88/tururuta-frontend-public/blob/7031b933308096a41cd9f9a25cd6730347cbbd27/src/components/admin/panelDashboard/PanelTours.vue#L317) — connected component/root

## 61. POST `/lomodeboa/admin/tickets/find`


| Item | Evidence |
| --- | --- |
| Registration | Mounted · [api/routes/lomodeboaHorarioListRoutes.js:49](https://github.com/fastuller88/tururuta-backend-public/blob/797aca048fe0adb4a45607ce24ea7bf8ac6b51ea/api/routes/lomodeboaHorarioListRoutes.js#L49) |
| Handler | [api/controllers/lomodeboaHorarioListController.js:236](https://github.com/fastuller88/tururuta-backend-public/blob/797aca048fe0adb4a45607ce24ea7bf8ac6b51ea/api/controllers/lomodeboaHorarioListController.js#L236) · `lomodeboaHorarioListControllers.findTickets` |
| Middleware | local; roles: admin, agent |
| Path parameters | — |
| Query access candidates | — |
| Body access candidates | agent, codeTicket, companyId, indexOf, length, passanger, shortdate, shortdateF, since, tour, track, unity, until |
| Controller HTTP codes | 200 |
| Common response keys detected | message |

**Consumers**

- [src/components/admin/ticket/ListTickets.vue:464](https://github.com/fastuller88/tururuta-frontend-public/blob/7031b933308096a41cd9f9a25cd6730347cbbd27/src/components/admin/ticket/ListTickets.vue#L464) — connected component/root

## 62. POST `/lomodeboa/admin/tickets/getTicket`


| Item | Evidence |
| --- | --- |
| Registration | Mounted · [api/routes/lomodeboaHorarioListRoutes.js:53](https://github.com/fastuller88/tururuta-backend-public/blob/797aca048fe0adb4a45607ce24ea7bf8ac6b51ea/api/routes/lomodeboaHorarioListRoutes.js#L53) |
| Handler | [api/controllers/lomodeboaHorarioListController.js:475](https://github.com/fastuller88/tururuta-backend-public/blob/797aca048fe0adb4a45607ce24ea7bf8ac6b51ea/api/controllers/lomodeboaHorarioListController.js#L475) · `lomodeboaHorarioListControllers.getTicket` |
| Middleware | local; roles: admin, agent |
| Path parameters | — |
| Query access candidates | — |
| Body access candidates | _id, idTicket, idTour, route, seats, unity |
| Controller HTTP codes | 200, 500 |
| Common response keys detected | data, message |

**Consumers**

- [src/components/admin/ticket/EditTicket.vue:478](https://github.com/fastuller88/tururuta-frontend-public/blob/7031b933308096a41cd9f9a25cd6730347cbbd27/src/components/admin/ticket/EditTicket.vue#L478) — connected component/root

## 63. POST `/lomodeboa/admin/tickets/cancel`


| Item | Evidence |
| --- | --- |
| Registration | Mounted · [api/routes/lomodeboaHorarioListRoutes.js:58](https://github.com/fastuller88/tururuta-backend-public/blob/797aca048fe0adb4a45607ce24ea7bf8ac6b51ea/api/routes/lomodeboaHorarioListRoutes.js#L58) |
| Handler | [api/controllers/lomodeboaHorarioListController.js:532](https://github.com/fastuller88/tururuta-backend-public/blob/797aca048fe0adb4a45607ce24ea7bf8ac6b51ea/api/controllers/lomodeboaHorarioListController.js#L532) · `lomodeboaHorarioListControllers.cancelTicket` |
| Middleware | local; roles: admin, agent |
| Path parameters | — |
| Query access candidates | — |
| Body access candidates | idTicket, idTour, number, value |
| Controller HTTP codes | 200 |
| Common response keys detected | message |

**Consumers**

- [src/components/admin/ticket/EditTicket.vue:451](https://github.com/fastuller88/tururuta-frontend-public/blob/7031b933308096a41cd9f9a25cd6730347cbbd27/src/components/admin/ticket/EditTicket.vue#L451) — connected component/root

## 64. POST `/lomodeboa/admin/seat/rebooking`


| Item | Evidence |
| --- | --- |
| Registration | Mounted · [api/routes/lomodeboaHorarioListRoutes.js:62](https://github.com/fastuller88/tururuta-backend-public/blob/797aca048fe0adb4a45607ce24ea7bf8ac6b51ea/api/routes/lomodeboaHorarioListRoutes.js#L62) |
| Handler | [api/controllers/lomodeboaHorarioListController.js:1277](https://github.com/fastuller88/tururuta-backend-public/blob/797aca048fe0adb4a45607ce24ea7bf8ac6b51ea/api/controllers/lomodeboaHorarioListController.js#L1277) · `lomodeboaHorarioListControllers.reBookingSeat` |
| Middleware | local; roles: admin, agent |
| Path parameters | — |
| Query access candidates | — |
| Body access candidates | newBkt, oldBkt |
| Controller HTTP codes | 200, 500 |
| Common response keys detected | message |

**Consumers**

- [src/components/admin/booking/ChangeBooking.vue:383](https://github.com/fastuller88/tururuta-frontend-public/blob/7031b933308096a41cd9f9a25cd6730347cbbd27/src/components/admin/booking/ChangeBooking.vue#L383) — connected component/root

## 65. GET `/lomodeboa/admin/tour/infotrack/:idTour/:tramo/:global`


| Item | Evidence |
| --- | --- |
| Registration | Mounted · [api/routes/lomodeboaHorarioListRoutes.js:67](https://github.com/fastuller88/tururuta-backend-public/blob/797aca048fe0adb4a45607ce24ea7bf8ac6b51ea/api/routes/lomodeboaHorarioListRoutes.js#L67) |
| Handler | [api/controllers/lomodeboaHorarioListController.js:739](https://github.com/fastuller88/tururuta-backend-public/blob/797aca048fe0adb4a45607ce24ea7bf8ac6b51ea/api/controllers/lomodeboaHorarioListController.js#L739) · `lomodeboaHorarioListControllers.getTrackInfoFromTour` |
| Middleware | local; roles: admin, agent |
| Path parameters | idTour, tramo, global |
| Query access candidates | — |
| Body access candidates | — |
| Controller HTTP codes | 200, 500 |
| Common response keys detected | not extracted |

**Consumers**

- [src/components/admin/shipment/NewShipment.vue:307](https://github.com/fastuller88/tururuta-frontend-public/blob/7031b933308096a41cd9f9a25cd6730347cbbd27/src/components/admin/shipment/NewShipment.vue#L307) — connected component/root

## 66. GET `/lomodeboa/admin/settings/accounting_methods/country/:country`


| Item | Evidence |
| --- | --- |
| Registration | Mounted · [api/routes/admin/lomodeboaSettingsRoutes.js:9](https://github.com/fastuller88/tururuta-backend-public/blob/797aca048fe0adb4a45607ce24ea7bf8ac6b51ea/api/routes/admin/lomodeboaSettingsRoutes.js#L9) |
| Handler | [api/controllers/admin/lomodeboaSettingsCompanyController.js:6](https://github.com/fastuller88/tururuta-backend-public/blob/797aca048fe0adb4a45607ce24ea7bf8ac6b51ea/api/controllers/admin/lomodeboaSettingsCompanyController.js#L6) · `lomodeboaSettingsCompanyController.getAccountingMethodsByCountry` |
| Middleware | local; roles: admin |
| Path parameters | country |
| Query access candidates | — |
| Body access candidates | — |
| Controller HTTP codes | 200, 500 |
| Common response keys detected | message |

**Consumers**

- [src/components/admin/settings/AccountingSettings.vue:320](https://github.com/fastuller88/tururuta-frontend-public/blob/7031b933308096a41cd9f9a25cd6730347cbbd27/src/components/admin/settings/AccountingSettings.vue#L320) — connected component/root

## 67. POST `/lomodeboa/routes/new`


| Item | Evidence |
| --- | --- |
| Registration | Mounted · [api/routes/admin/lomodeboaAdminRoutes.js:9](https://github.com/fastuller88/tururuta-backend-public/blob/797aca048fe0adb4a45607ce24ea7bf8ac6b51ea/api/routes/admin/lomodeboaAdminRoutes.js#L9) |
| Handler | [api/controllers/admin/lomodeboaAdminController.js:40](https://github.com/fastuller88/tururuta-backend-public/blob/797aca048fe0adb4a45607ce24ea7bf8ac6b51ea/api/controllers/admin/lomodeboaAdminController.js#L40) · `lomodeboaAdminController.newRoute` |
| Middleware | local; roles: admin |
| Path parameters | — |
| Query access candidates | — |
| Body access candidates | companyId, data, userId |
| Controller HTTP codes | 200 |
| Common response keys detected | data, message |

**Consumers**

- [src/components/admin/CreateRoute.vue:1400](https://github.com/fastuller88/tururuta-frontend-public/blob/7031b933308096a41cd9f9a25cd6730347cbbd27/src/components/admin/CreateRoute.vue#L1400) — connected component/root
- [src/components/admin/office/NewOffice.vue:976](https://github.com/fastuller88/tururuta-frontend-public/blob/7031b933308096a41cd9f9a25cd6730347cbbd27/src/components/admin/office/NewOffice.vue#L976) — connected component/root

## 68. POST `/lomodeboa/routes/update`


| Item | Evidence |
| --- | --- |
| Registration | Mounted · [api/routes/admin/lomodeboaAdminRoutes.js:12](https://github.com/fastuller88/tururuta-backend-public/blob/797aca048fe0adb4a45607ce24ea7bf8ac6b51ea/api/routes/admin/lomodeboaAdminRoutes.js#L12) |
| Handler | [api/controllers/admin/lomodeboaAdminController.js:70](https://github.com/fastuller88/tururuta-backend-public/blob/797aca048fe0adb4a45607ce24ea7bf8ac6b51ea/api/controllers/admin/lomodeboaAdminController.js#L70) · `lomodeboaAdminController.updateRoute` |
| Middleware | local; roles: admin |
| Path parameters | — |
| Query access candidates | — |
| Body access candidates | companyId, data, userId |
| Controller HTTP codes | 200 |
| Common response keys detected | message |

**Consumers**

- [src/components/admin/CreateRoute.vue:1464](https://github.com/fastuller88/tururuta-frontend-public/blob/7031b933308096a41cd9f9a25cd6730347cbbd27/src/components/admin/CreateRoute.vue#L1464) — connected component/root

## 69. POST `/lomodeboa/routes/delete`


| Item | Evidence |
| --- | --- |
| Registration | Mounted · [api/routes/admin/lomodeboaAdminRoutes.js:16](https://github.com/fastuller88/tururuta-backend-public/blob/797aca048fe0adb4a45607ce24ea7bf8ac6b51ea/api/routes/admin/lomodeboaAdminRoutes.js#L16) |
| Handler | [api/controllers/admin/lomodeboaAdminController.js:101](https://github.com/fastuller88/tururuta-backend-public/blob/797aca048fe0adb4a45607ce24ea7bf8ac6b51ea/api/controllers/admin/lomodeboaAdminController.js#L101) · `lomodeboaAdminController.deleteRoute` |
| Middleware | local; roles: admin |
| Path parameters | — |
| Query access candidates | — |
| Body access candidates | companyId, trayecto |
| Controller HTTP codes | 200, 500 |
| Common response keys detected | message |

**Consumers**

- [src/components/admin/panelDashboard/PanelRoutes.vue:102](https://github.com/fastuller88/tururuta-frontend-public/blob/7031b933308096a41cd9f9a25cd6730347cbbd27/src/components/admin/panelDashboard/PanelRoutes.vue#L102) — connected component/root
- [src/components/admin/route/ListRoutesCompany.vue:150](https://github.com/fastuller88/tururuta-frontend-public/blob/7031b933308096a41cd9f9a25cd6730347cbbd27/src/components/admin/route/ListRoutesCompany.vue#L150) — connected component/root
- [src/components/admin/route/tabs/NewPriceTabFunctional.vue:625](https://github.com/fastuller88/tururuta-frontend-public/blob/7031b933308096a41cd9f9a25cd6730347cbbd27/src/components/admin/route/tabs/NewPriceTabFunctional.vue#L625) — no router/root connection located
- [src/components/admin/route/tabs/NewPriceTab.vue:803](https://github.com/fastuller88/tururuta-frontend-public/blob/7031b933308096a41cd9f9a25cd6730347cbbd27/src/components/admin/route/tabs/NewPriceTab.vue#L803) — connected component/root
- [src/components/admin/route/tabs/NewPriceTabWithSelects.vue:803](https://github.com/fastuller88/tururuta-frontend-public/blob/7031b933308096a41cd9f9a25cd6730347cbbd27/src/components/admin/route/tabs/NewPriceTabWithSelects.vue#L803) — no router/root connection located
- [src/components/admin/price/NewPriceOld.vue:456](https://github.com/fastuller88/tururuta-frontend-public/blob/7031b933308096a41cd9f9a25cd6730347cbbd27/src/components/admin/price/NewPriceOld.vue#L456) — no router/root connection located

## 70. GET `/lomodeboa/admin/company/:id`


| Item | Evidence |
| --- | --- |
| Registration | Mounted · [api/routes/admin/lomodeboaAdminRoutes.js:20](https://github.com/fastuller88/tururuta-backend-public/blob/797aca048fe0adb4a45607ce24ea7bf8ac6b51ea/api/routes/admin/lomodeboaAdminRoutes.js#L20) |
| Handler | [api/controllers/admin/lomodeboaAdminController.js:90](https://github.com/fastuller88/tururuta-backend-public/blob/797aca048fe0adb4a45607ce24ea7bf8ac6b51ea/api/controllers/admin/lomodeboaAdminController.js#L90) · `lomodeboaAdminController.findCompany` |
| Middleware | local; roles: admin, agent |
| Path parameters | id |
| Query access candidates | — |
| Body access candidates | — |
| Controller HTTP codes | 200, 500 |
| Common response keys detected | company, message |

**Consumers**

- [src/components/admin/Dashboard.vue:213](https://github.com/fastuller88/tururuta-frontend-public/blob/7031b933308096a41cd9f9a25cd6730347cbbd27/src/components/admin/Dashboard.vue#L213) — connected component/root
- [src/components/admin/panelDashboard/PanelSteps.vue:406](https://github.com/fastuller88/tururuta-frontend-public/blob/7031b933308096a41cd9f9a25cd6730347cbbd27/src/components/admin/panelDashboard/PanelSteps.vue#L406) — connected component/root
- [src/components/admin/settings/CompanySettings.vue:221](https://github.com/fastuller88/tururuta-frontend-public/blob/7031b933308096a41cd9f9a25cd6730347cbbd27/src/components/admin/settings/CompanySettings.vue#L221) — connected component/root
- [src/components/admin/settings/PayoutSettings.vue:208](https://github.com/fastuller88/tururuta-frontend-public/blob/7031b933308096a41cd9f9a25cd6730347cbbd27/src/components/admin/settings/PayoutSettings.vue#L208) — connected component/root
- [src/components/admin/settings/AccountingSettings.vue:331](https://github.com/fastuller88/tururuta-frontend-public/blob/7031b933308096a41cd9f9a25cd6730347cbbd27/src/components/admin/settings/AccountingSettings.vue#L331) — connected component/root
- [src/components/admin/settings/ProfileSettings.vue:325](https://github.com/fastuller88/tururuta-frontend-public/blob/7031b933308096a41cd9f9a25cd6730347cbbd27/src/components/admin/settings/ProfileSettings.vue#L325) — connected component/root
- [src/components/admin/settings/ContentSettings.vue:309](https://github.com/fastuller88/tururuta-frontend-public/blob/7031b933308096a41cd9f9a25cd6730347cbbd27/src/components/admin/settings/ContentSettings.vue#L309) — connected component/root
- [src/components/admin/places/NewPlace.vue:436](https://github.com/fastuller88/tururuta-frontend-public/blob/7031b933308096a41cd9f9a25cd6730347cbbd27/src/components/admin/places/NewPlace.vue#L436) — connected component/root
- [src/components/admin/dashboard/Dashboard.vue:357](https://github.com/fastuller88/tururuta-frontend-public/blob/7031b933308096a41cd9f9a25cd6730347cbbd27/src/components/admin/dashboard/Dashboard.vue#L357) — connected component/root
- [src/components/admin/shipment/NewShipment.vue:257](https://github.com/fastuller88/tururuta-frontend-public/blob/7031b933308096a41cd9f9a25cd6730347cbbd27/src/components/admin/shipment/NewShipment.vue#L257) — connected component/root

## 71. POST `/lomodeboa/admin/company`


| Item | Evidence |
| --- | --- |
| Registration | Mounted · [api/routes/admin/lomodeboaAdminRoutes.js:24](https://github.com/fastuller88/tururuta-backend-public/blob/797aca048fe0adb4a45607ce24ea7bf8ac6b51ea/api/routes/admin/lomodeboaAdminRoutes.js#L24) |
| Handler | [api/controllers/admin/lomodeboaAdminController.js:170](https://github.com/fastuller88/tururuta-backend-public/blob/797aca048fe0adb4a45607ce24ea7bf8ac6b51ea/api/controllers/admin/lomodeboaAdminController.js#L170) · `lomodeboaAdminController.updateInfoCompany` |
| Middleware | local; roles: admin |
| Path parameters | — |
| Query access candidates | — |
| Body access candidates | data, id |
| Controller HTTP codes | 200, 500 |
| Common response keys detected | company, message |

**Consumers**

- [src/components/admin/panelDashboard/PanelSteps.vue:276](https://github.com/fastuller88/tururuta-frontend-public/blob/7031b933308096a41cd9f9a25cd6730347cbbd27/src/components/admin/panelDashboard/PanelSteps.vue#L276) — connected component/root
- [src/components/admin/settings/CompanySettings.vue:209](https://github.com/fastuller88/tururuta-frontend-public/blob/7031b933308096a41cd9f9a25cd6730347cbbd27/src/components/admin/settings/CompanySettings.vue#L209) — connected component/root
- [src/components/admin/settings/PayoutSettings.vue:196](https://github.com/fastuller88/tururuta-frontend-public/blob/7031b933308096a41cd9f9a25cd6730347cbbd27/src/components/admin/settings/PayoutSettings.vue#L196) — connected component/root
- [src/components/admin/settings/AccountingSettings.vue:304](https://github.com/fastuller88/tururuta-frontend-public/blob/7031b933308096a41cd9f9a25cd6730347cbbd27/src/components/admin/settings/AccountingSettings.vue#L304) — connected component/root
- [src/components/admin/settings/ProfileSettings.vue:274](https://github.com/fastuller88/tururuta-frontend-public/blob/7031b933308096a41cd9f9a25cd6730347cbbd27/src/components/admin/settings/ProfileSettings.vue#L274) — connected component/root
- [src/components/admin/settings/ProfileSettings.vue:294](https://github.com/fastuller88/tururuta-frontend-public/blob/7031b933308096a41cd9f9a25cd6730347cbbd27/src/components/admin/settings/ProfileSettings.vue#L294) — connected component/root
- [src/components/admin/settings/ProfileSettings.vue:305](https://github.com/fastuller88/tururuta-frontend-public/blob/7031b933308096a41cd9f9a25cd6730347cbbd27/src/components/admin/settings/ProfileSettings.vue#L305) — connected component/root
- [src/components/admin/settings/ContentSettings.vue:299](https://github.com/fastuller88/tururuta-frontend-public/blob/7031b933308096a41cd9f9a25cd6730347cbbd27/src/components/admin/settings/ContentSettings.vue#L299) — connected component/root
- [src/components/admin/dashboard/Dashboard.vue:323](https://github.com/fastuller88/tururuta-frontend-public/blob/7031b933308096a41cd9f9a25cd6730347cbbd27/src/components/admin/dashboard/Dashboard.vue#L323) — connected component/root
- [src/components/admin/dashboard/Dashboard.vue:331](https://github.com/fastuller88/tururuta-frontend-public/blob/7031b933308096a41cd9f9a25cd6730347cbbd27/src/components/admin/dashboard/Dashboard.vue#L331) — connected component/root

## 72. POST `/lomodeboa/upload`


| Item | Evidence |
| --- | --- |
| Registration | Mounted · [api/routes/admin/lomodeboaAdminRoutes.js:28](https://github.com/fastuller88/tururuta-backend-public/blob/797aca048fe0adb4a45607ce24ea7bf8ac6b51ea/api/routes/admin/lomodeboaAdminRoutes.js#L28) |
| Handler | [api/controllers/admin/lomodeboaAdminController.js:187](https://github.com/fastuller88/tururuta-backend-public/blob/797aca048fe0adb4a45607ce24ea7bf8ac6b51ea/api/controllers/admin/lomodeboaAdminController.js#L187) · `lomodeboaAdminController.upload` |
| Middleware | local; roles: admin |
| Path parameters | — |
| Query access candidates | — |
| Body access candidates | companyId |
| Controller HTTP codes | 200, 500 |
| Common response keys detected | message |

**Consumers**

- [src/components/admin/settings/ProfileSettings.vue:117](https://github.com/fastuller88/tururuta-frontend-public/blob/7031b933308096a41cd9f9a25cd6730347cbbd27/src/components/admin/settings/ProfileSettings.vue#L117) — connected component/root
- [src/components/admin/dashboard/Dashboard.vue:415](https://github.com/fastuller88/tururuta-frontend-public/blob/7031b933308096a41cd9f9a25cd6730347cbbd27/src/components/admin/dashboard/Dashboard.vue#L415) — connected component/root

## 73. POST `/lomodeboa/admin/driver/new`


| Item | Evidence |
| --- | --- |
| Registration | Mounted · [api/routes/admin/lomodeboaAdminRoutes.js:34](https://github.com/fastuller88/tururuta-backend-public/blob/797aca048fe0adb4a45607ce24ea7bf8ac6b51ea/api/routes/admin/lomodeboaAdminRoutes.js#L34) |
| Handler | [api/controllers/admin/lomodeboaAdminController.js:341](https://github.com/fastuller88/tururuta-backend-public/blob/797aca048fe0adb4a45607ce24ea7bf8ac6b51ea/api/controllers/admin/lomodeboaAdminController.js#L341) · `lomodeboaAdminController.newDriver` |
| Middleware | local; roles: admin |
| Path parameters | — |
| Query access candidates | — |
| Body access candidates | companyId, driver |
| Controller HTTP codes | 200, 500 |
| Common response keys detected | message |

**Consumers**

- [src/components/admin/drivers/ListDrivers.vue:229](https://github.com/fastuller88/tururuta-frontend-public/blob/7031b933308096a41cd9f9a25cd6730347cbbd27/src/components/admin/drivers/ListDrivers.vue#L229) — connected component/root

## 74. POST `/lomodeboa/admin/driver/update`


| Item | Evidence |
| --- | --- |
| Registration | Mounted · [api/routes/admin/lomodeboaAdminRoutes.js:39](https://github.com/fastuller88/tururuta-backend-public/blob/797aca048fe0adb4a45607ce24ea7bf8ac6b51ea/api/routes/admin/lomodeboaAdminRoutes.js#L39) |
| Handler | [api/controllers/admin/lomodeboaAdminController.js:357](https://github.com/fastuller88/tururuta-backend-public/blob/797aca048fe0adb4a45607ce24ea7bf8ac6b51ea/api/controllers/admin/lomodeboaAdminController.js#L357) · `lomodeboaAdminController.updateDriver` |
| Middleware | local; roles: admin |
| Path parameters | — |
| Query access candidates | — |
| Body access candidates | companyId, driver |
| Controller HTTP codes | 200, 500 |
| Common response keys detected | message |

**Consumers**

- [src/components/admin/drivers/ListDrivers.vue:250](https://github.com/fastuller88/tururuta-frontend-public/blob/7031b933308096a41cd9f9a25cd6730347cbbd27/src/components/admin/drivers/ListDrivers.vue#L250) — connected component/root

## 75. POST `/lomodeboa/admin/driver/delete`


| Item | Evidence |
| --- | --- |
| Registration | Mounted · [api/routes/admin/lomodeboaAdminRoutes.js:45](https://github.com/fastuller88/tururuta-backend-public/blob/797aca048fe0adb4a45607ce24ea7bf8ac6b51ea/api/routes/admin/lomodeboaAdminRoutes.js#L45) |
| Handler | [api/controllers/admin/lomodeboaAdminController.js:389](https://github.com/fastuller88/tururuta-backend-public/blob/797aca048fe0adb4a45607ce24ea7bf8ac6b51ea/api/controllers/admin/lomodeboaAdminController.js#L389) · `lomodeboaAdminController.deleteDriver` |
| Middleware | local; roles: admin |
| Path parameters | — |
| Query access candidates | — |
| Body access candidates | companyId, driver |
| Controller HTTP codes | 200, 500 |
| Common response keys detected | message |

**Consumers**

- [src/components/admin/drivers/ListDrivers.vue:272](https://github.com/fastuller88/tururuta-frontend-public/blob/7031b933308096a41cd9f9a25cd6730347cbbd27/src/components/admin/drivers/ListDrivers.vue#L272) — connected component/root

## 76. POST `/lomodeboa/admin/transport/new`


| Item | Evidence |
| --- | --- |
| Registration | Mounted · [api/routes/admin/lomodeboaAdminRoutes.js:51](https://github.com/fastuller88/tururuta-backend-public/blob/797aca048fe0adb4a45607ce24ea7bf8ac6b51ea/api/routes/admin/lomodeboaAdminRoutes.js#L51) |
| Handler | [api/controllers/admin/lomodeboaAdminController.js:408](https://github.com/fastuller88/tururuta-backend-public/blob/797aca048fe0adb4a45607ce24ea7bf8ac6b51ea/api/controllers/admin/lomodeboaAdminController.js#L408) · `lomodeboaAdminController.newTransportUnity` |
| Middleware | local; roles: admin |
| Path parameters | — |
| Query access candidates | — |
| Body access candidates | companyId, transports |
| Controller HTTP codes | 200, 500 |
| Common response keys detected | message |

**Consumers**

- [src/components/admin/template/ListTemplates.vue:219](https://github.com/fastuller88/tururuta-frontend-public/blob/7031b933308096a41cd9f9a25cd6730347cbbd27/src/components/admin/template/ListTemplates.vue#L219) — connected component/root
- [src/components/admin/units/ListUnits.vue:361](https://github.com/fastuller88/tururuta-frontend-public/blob/7031b933308096a41cd9f9a25cd6730347cbbd27/src/components/admin/units/ListUnits.vue#L361) — connected component/root

## 77. POST `/lomodeboa/admin/transport/update`


| Item | Evidence |
| --- | --- |
| Registration | Mounted · [api/routes/admin/lomodeboaAdminRoutes.js:56](https://github.com/fastuller88/tururuta-backend-public/blob/797aca048fe0adb4a45607ce24ea7bf8ac6b51ea/api/routes/admin/lomodeboaAdminRoutes.js#L56) |
| Handler | [api/controllers/admin/lomodeboaAdminController.js:423](https://github.com/fastuller88/tururuta-backend-public/blob/797aca048fe0adb4a45607ce24ea7bf8ac6b51ea/api/controllers/admin/lomodeboaAdminController.js#L423) · `lomodeboaAdminController.updateTransportUnity` |
| Middleware | local; roles: admin |
| Path parameters | — |
| Query access candidates | — |
| Body access candidates | companyId, transports |
| Controller HTTP codes | 200, 500 |
| Common response keys detected | message |

**Consumers**

- [src/components/admin/units/ListUnits.vue:384](https://github.com/fastuller88/tururuta-frontend-public/blob/7031b933308096a41cd9f9a25cd6730347cbbd27/src/components/admin/units/ListUnits.vue#L384) — connected component/root

## 78. POST `/lomodeboa/admin/transport/delete`


| Item | Evidence |
| --- | --- |
| Registration | Mounted · [api/routes/admin/lomodeboaAdminRoutes.js:61](https://github.com/fastuller88/tururuta-backend-public/blob/797aca048fe0adb4a45607ce24ea7bf8ac6b51ea/api/routes/admin/lomodeboaAdminRoutes.js#L61) |
| Handler | [api/controllers/admin/lomodeboaAdminController.js:453](https://github.com/fastuller88/tururuta-backend-public/blob/797aca048fe0adb4a45607ce24ea7bf8ac6b51ea/api/controllers/admin/lomodeboaAdminController.js#L453) · `lomodeboaAdminController.deleteTransportUnity` |
| Middleware | local; roles: admin |
| Path parameters | — |
| Query access candidates | — |
| Body access candidates | companyId, transport |
| Controller HTTP codes | 200, 500 |
| Common response keys detected | message |

**Consumers**

- [src/components/admin/units/ListUnits.vue:417](https://github.com/fastuller88/tururuta-frontend-public/blob/7031b933308096a41cd9f9a25cd6730347cbbd27/src/components/admin/units/ListUnits.vue#L417) — connected component/root

## 79. POST `/lomodeboa/admin/template/new`


| Item | Evidence |
| --- | --- |
| Registration | Mounted · [api/routes/admin/lomodeboaAdminRoutes.js:66](https://github.com/fastuller88/tururuta-backend-public/blob/797aca048fe0adb4a45607ce24ea7bf8ac6b51ea/api/routes/admin/lomodeboaAdminRoutes.js#L66) |
| Handler | [api/controllers/admin/lomodeboaAdminController.js:469](https://github.com/fastuller88/tururuta-backend-public/blob/797aca048fe0adb4a45607ce24ea7bf8ac6b51ea/api/controllers/admin/lomodeboaAdminController.js#L469) · `lomodeboaAdminController.newTemplate` |
| Middleware | local; roles: admin |
| Path parameters | — |
| Query access candidates | — |
| Body access candidates | companyId, templates |
| Controller HTTP codes | 200, 500 |
| Common response keys detected | message |

**Consumers**

- [src/components/admin/template/NewTemplate.vue:315](https://github.com/fastuller88/tururuta-frontend-public/blob/7031b933308096a41cd9f9a25cd6730347cbbd27/src/components/admin/template/NewTemplate.vue#L315) — connected component/root

## 80. POST `/lomodeboa/admin/template/update`


| Item | Evidence |
| --- | --- |
| Registration | Mounted · [api/routes/admin/lomodeboaAdminRoutes.js:71](https://github.com/fastuller88/tururuta-backend-public/blob/797aca048fe0adb4a45607ce24ea7bf8ac6b51ea/api/routes/admin/lomodeboaAdminRoutes.js#L71) |
| Handler | [api/controllers/admin/lomodeboaAdminController.js:485](https://github.com/fastuller88/tururuta-backend-public/blob/797aca048fe0adb4a45607ce24ea7bf8ac6b51ea/api/controllers/admin/lomodeboaAdminController.js#L485) · `lomodeboaAdminController.updateTemplate` |
| Middleware | local; roles: admin |
| Path parameters | — |
| Query access candidates | — |
| Body access candidates | companyId, templates |
| Controller HTTP codes | 200, 500 |
| Common response keys detected | message |

**Consumers**

- [src/components/admin/template/NewTemplate.vue:347](https://github.com/fastuller88/tururuta-frontend-public/blob/7031b933308096a41cd9f9a25cd6730347cbbd27/src/components/admin/template/NewTemplate.vue#L347) — connected component/root

## 81. POST `/lomodeboa/admin/template/delete`


| Item | Evidence |
| --- | --- |
| Registration | Mounted · [api/routes/admin/lomodeboaAdminRoutes.js:76](https://github.com/fastuller88/tururuta-backend-public/blob/797aca048fe0adb4a45607ce24ea7bf8ac6b51ea/api/routes/admin/lomodeboaAdminRoutes.js#L76) |
| Handler | [api/controllers/admin/lomodeboaAdminController.js:155](https://github.com/fastuller88/tururuta-backend-public/blob/797aca048fe0adb4a45607ce24ea7bf8ac6b51ea/api/controllers/admin/lomodeboaAdminController.js#L155) · `lomodeboaAdminController.deleteTemplate` |
| Middleware | local; roles: admin |
| Path parameters | — |
| Query access candidates | — |
| Body access candidates | _id, companyId, template |
| Controller HTTP codes | 200, 500 |
| Common response keys detected | message |

**Consumers**

- [src/components/admin/template/ListTemplates.vue:166](https://github.com/fastuller88/tururuta-frontend-public/blob/7031b933308096a41cd9f9a25cd6730347cbbd27/src/components/admin/template/ListTemplates.vue#L166) — connected component/root

## 82. POST `/lomodeboa/admin/price/new`


| Item | Evidence |
| --- | --- |
| Registration | Mounted · [api/routes/admin/lomodeboaAdminRoutes.js:81](https://github.com/fastuller88/tururuta-backend-public/blob/797aca048fe0adb4a45607ce24ea7bf8ac6b51ea/api/routes/admin/lomodeboaAdminRoutes.js#L81) |
| Handler | [api/controllers/admin/lomodeboaAdminController.js:501](https://github.com/fastuller88/tururuta-backend-public/blob/797aca048fe0adb4a45607ce24ea7bf8ac6b51ea/api/controllers/admin/lomodeboaAdminController.js#L501) · `lomodeboaAdminController.newPrice` |
| Middleware | local; roles: admin |
| Path parameters | — |
| Query access candidates | — |
| Body access candidates | companyId, route |
| Controller HTTP codes | 200, 500 |
| Common response keys detected | message |

**Consumers**

- [src/components/admin/route/tabs/NewPriceTabFunctional.vue:487](https://github.com/fastuller88/tururuta-frontend-public/blob/7031b933308096a41cd9f9a25cd6730347cbbd27/src/components/admin/route/tabs/NewPriceTabFunctional.vue#L487) — no router/root connection located
- [src/components/admin/route/tabs/NewPriceTab.vue:666](https://github.com/fastuller88/tururuta-frontend-public/blob/7031b933308096a41cd9f9a25cd6730347cbbd27/src/components/admin/route/tabs/NewPriceTab.vue#L666) — connected component/root
- [src/components/admin/route/tabs/NewPriceTabWithSelects.vue:640](https://github.com/fastuller88/tururuta-frontend-public/blob/7031b933308096a41cd9f9a25cd6730347cbbd27/src/components/admin/route/tabs/NewPriceTabWithSelects.vue#L640) — no router/root connection located
- [src/components/admin/price/NewPriceOld.vue:401](https://github.com/fastuller88/tururuta-frontend-public/blob/7031b933308096a41cd9f9a25cd6730347cbbd27/src/components/admin/price/NewPriceOld.vue#L401) — no router/root connection located

## 83. POST `/lomodeboa/admin/price/update`


| Item | Evidence |
| --- | --- |
| Registration | Mounted · [api/routes/admin/lomodeboaAdminRoutes.js:85](https://github.com/fastuller88/tururuta-backend-public/blob/797aca048fe0adb4a45607ce24ea7bf8ac6b51ea/api/routes/admin/lomodeboaAdminRoutes.js#L85) |
| Handler | [api/controllers/admin/lomodeboaAdminController.js:549](https://github.com/fastuller88/tururuta-backend-public/blob/797aca048fe0adb4a45607ce24ea7bf8ac6b51ea/api/controllers/admin/lomodeboaAdminController.js#L549) · `lomodeboaAdminController.updatePrice` |
| Middleware | local; roles: admin |
| Path parameters | — |
| Query access candidates | — |
| Body access candidates | companyId, prices, route |
| Controller HTTP codes | 200 |
| Common response keys detected | message |

**Consumers**

- [src/components/admin/route/tabs/NewPriceTabFunctional.vue:542](https://github.com/fastuller88/tururuta-frontend-public/blob/7031b933308096a41cd9f9a25cd6730347cbbd27/src/components/admin/route/tabs/NewPriceTabFunctional.vue#L542) — no router/root connection located
- [src/components/admin/route/tabs/NewPriceTab.vue:721](https://github.com/fastuller88/tururuta-frontend-public/blob/7031b933308096a41cd9f9a25cd6730347cbbd27/src/components/admin/route/tabs/NewPriceTab.vue#L721) — connected component/root
- [src/components/admin/route/tabs/NewPriceTabWithSelects.vue:695](https://github.com/fastuller88/tururuta-frontend-public/blob/7031b933308096a41cd9f9a25cd6730347cbbd27/src/components/admin/route/tabs/NewPriceTabWithSelects.vue#L695) — no router/root connection located

## 84. POST `/lomodeboa/admin/price/delete`


| Item | Evidence |
| --- | --- |
| Registration | Mounted · [api/routes/admin/lomodeboaAdminRoutes.js:89](https://github.com/fastuller88/tururuta-backend-public/blob/797aca048fe0adb4a45607ce24ea7bf8ac6b51ea/api/routes/admin/lomodeboaAdminRoutes.js#L89) |
| Handler | [api/controllers/admin/lomodeboaAdminController.js:592](https://github.com/fastuller88/tururuta-backend-public/blob/797aca048fe0adb4a45607ce24ea7bf8ac6b51ea/api/controllers/admin/lomodeboaAdminController.js#L592) · `lomodeboaAdminController.deletePrice` |
| Middleware | local; roles: admin |
| Path parameters | — |
| Query access candidates | — |
| Body access candidates | companyId, price, route |
| Controller HTTP codes | 200, 500 |
| Common response keys detected | message |

**Consumers**

- [src/components/admin/route/tabs/PriceTab.vue:130](https://github.com/fastuller88/tururuta-frontend-public/blob/7031b933308096a41cd9f9a25cd6730347cbbd27/src/components/admin/route/tabs/PriceTab.vue#L130) — connected component/root

## 85. GET `/lomodeboa/admin/find/route/:id/:route`


| Item | Evidence |
| --- | --- |
| Registration | Mounted · [api/routes/admin/lomodeboaAdminRoutes.js:94](https://github.com/fastuller88/tururuta-backend-public/blob/797aca048fe0adb4a45607ce24ea7bf8ac6b51ea/api/routes/admin/lomodeboaAdminRoutes.js#L94) |
| Handler | [api/controllers/admin/lomodeboaAdminController.js:626](https://github.com/fastuller88/tururuta-backend-public/blob/797aca048fe0adb4a45607ce24ea7bf8ac6b51ea/api/controllers/admin/lomodeboaAdminController.js#L626) · `lomodeboaAdminController.findRoute` |
| Middleware | local; roles: admin, agent |
| Path parameters | id, route |
| Query access candidates | — |
| Body access candidates | — |
| Controller HTTP codes | 200, 500 |
| Common response keys detected | data, message |

**Consumers**

- [src/components/admin/route/tabs/NewPriceTabFunctional.vue:651](https://github.com/fastuller88/tururuta-frontend-public/blob/7031b933308096a41cd9f9a25cd6730347cbbd27/src/components/admin/route/tabs/NewPriceTabFunctional.vue#L651) — no router/root connection located
- [src/components/admin/route/tabs/NewPriceTab.vue:867](https://github.com/fastuller88/tururuta-frontend-public/blob/7031b933308096a41cd9f9a25cd6730347cbbd27/src/components/admin/route/tabs/NewPriceTab.vue#L867) — connected component/root
- [src/components/admin/route/tabs/NewPriceTabWithSelects.vue:860](https://github.com/fastuller88/tururuta-frontend-public/blob/7031b933308096a41cd9f9a25cd6730347cbbd27/src/components/admin/route/tabs/NewPriceTabWithSelects.vue#L860) — no router/root connection located
- [src/components/admin/route/tabs/PriceTab.vue:153](https://github.com/fastuller88/tururuta-frontend-public/blob/7031b933308096a41cd9f9a25cd6730347cbbd27/src/components/admin/route/tabs/PriceTab.vue#L153) — connected component/root
- [src/components/admin/route/tabs/ViewPriceTab.vue:152](https://github.com/fastuller88/tururuta-frontend-public/blob/7031b933308096a41cd9f9a25cd6730347cbbd27/src/components/admin/route/tabs/ViewPriceTab.vue#L152) — connected component/root
- [src/components/admin/route/tabs/RouteTab.vue:95](https://github.com/fastuller88/tururuta-frontend-public/blob/7031b933308096a41cd9f9a25cd6730347cbbd27/src/components/admin/route/tabs/RouteTab.vue#L95) — connected component/root

## 86. GET `/lomodeboa/global/list/companies`


| Item | Evidence |
| --- | --- |
| Registration | Mounted · [api/routes/global/lomodeboaGlobalRoutes.js:9](https://github.com/fastuller88/tururuta-backend-public/blob/797aca048fe0adb4a45607ce24ea7bf8ac6b51ea/api/routes/global/lomodeboaGlobalRoutes.js#L9) |
| Handler | [api/controllers/global/lomodeboaGlobalController.js:14](https://github.com/fastuller88/tururuta-backend-public/blob/797aca048fe0adb4a45607ce24ea7bf8ac6b51ea/api/controllers/global/lomodeboaGlobalController.js#L14) · `lomodeboaGlobalController.listAllCompanies` |
| Middleware | local; roles: global, super |
| Path parameters | — |
| Query access candidates | — |
| Body access candidates | — |
| Controller HTTP codes | 200, 500 |
| Common response keys detected | not extracted |

**Consumers**

- [BuscarFly frontend: src/components/HomeBelowFold.vue:457](https://github.com/fastuller88/buscarfly-frontend-public/blob/13eab4d2eda30c75e65b60efff5b85b668d244ef/src/components/HomeBelowFold.vue#L457) — static call reference

## 87. POST `/lomodeboa/global/all/tours`


| Item | Evidence |
| --- | --- |
| Registration | Mounted · [api/routes/global/lomodeboaGlobalRoutes.js:14](https://github.com/fastuller88/tururuta-backend-public/blob/797aca048fe0adb4a45607ce24ea7bf8ac6b51ea/api/routes/global/lomodeboaGlobalRoutes.js#L14) |
| Handler | [api/controllers/global/lomodeboaGlobalController.js:35](https://github.com/fastuller88/tururuta-backend-public/blob/797aca048fe0adb4a45607ce24ea7bf8ac6b51ea/api/controllers/global/lomodeboaGlobalController.js#L35) · `lomodeboaGlobalController.getNextToursAllCompanies` |
| Middleware | local; roles: global, super |
| Path parameters | — |
| Query access candidates | — |
| Body access candidates | departure, global, length |
| Controller HTTP codes | 500 |
| Common response keys detected | message |

**Consumers**

- [BuscarFly frontend: src/components/HomeBelowFold.vue:482](https://github.com/fastuller88/buscarfly-frontend-public/blob/13eab4d2eda30c75e65b60efff5b85b668d244ef/src/components/HomeBelowFold.vue#L482) — method invocation is commented out
