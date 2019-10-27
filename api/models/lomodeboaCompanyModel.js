"use strict";

var mongoose = require("mongoose");

var Schema = mongoose.Schema;

var RouteSchema = {};

var ScheduleSchema = {};

var PlaceSchema = {};

var CompanySchema = {};

var TransportSchema = {};

var TemaplateSchema = {};

var TimeTableSchema = {};

var DriverSchema = {};

CompanySchema = new Schema({
    _id: Schema.Types.ObjectId,
    name: {
        type: String,
    },
    type: {
        type: String,
    },    
    legal_name: {
        type: String,
    },
    number_identification: {
        type: String,
    },
    domain: {
        type: String,
    },
    languages: [],
    alt_spellings: {},
    currencies: [{
        code: String,
        name: String,
        symbol: String
    }],
    timezones: {},
    address: {
        type: String,
    },
    country: {
        type: String,
    },
    email_notifications: {
        type: String,
    },
    email_support: {
        type: String,
    },
    phone: {
        type: String,
    },
    web: {
        type: String,
    },
    web_shop: {
        type: String,
    },    
    logo: String,
    status: {
        type: String,
        default: 'initial'
    },
    private: {
        type: Boolean,
        default: true
    },
    terms_service: {
        type: String,
    },
    date_created: {
        type: Date,
        default: Date.now
    },
    date_last_update: {
        type: Date,
        default: Date.now
    },
    payout: [],
    accounting: {
        method: { type: Schema.Types.ObjectId, ref: 'Accounting_Methods' },
        name: String,
        credentials: [],
        connection: {
            type: Boolean,
            default: false
        }
    },
    routes: [RouteSchema],
    transports: [TransportSchema],
    drivers: [DriverSchema],
    templates: [TemaplateSchema],
    timetables: [TimeTableSchema]
});

TimeTableSchema = new Schema({
    _id: Schema.Types.ObjectId,
    name: String,
    active: Boolean,
    date_created: String
});

TemaplateSchema = new Schema({
    _id: Schema.Types.ObjectId,
    name: String,
    active: Boolean,
    tours: [{
        _id: String,
        departure: String,
        overbooking: Boolean,
        lead: String,
        route: RouteSchema
    }]
});

TransportSchema = new Schema({
    _id: {
        type: Schema.Types.ObjectId
    },
    number: String,
    plate: String,
    owner: String,
    floor: String,
    color: String,
    company: String,
    type: String,
    seats: [new Schema({ floor: Number, number: String })]
});

DriverSchema = new Schema({
    _id: Schema.Types.ObjectId,
    name: String,
    type_license: String,
    number_license: String
});



PlaceSchema = new Schema({
    _id: {
        type: String
    },
    administrative: {
        type: String
    },
    city: {
        type: String
    },
    country: {
        type: String
    },
    countryCode: {
        type: String
    },
    county: {
        type: String
    },
    latlng: {
        lat: {
            type: String
        },
        lng: {
            type: String
        }
    },
    name: {
        type: String
    },
    address: String,
    suburb: {
        type: String
    },
    type: {
        type: String
    },
    value: {
        type: String
    },
    accounting: {}
});

RouteSchema = new Schema({
    _id: {
        type: Schema.Types.ObjectId
    },
    trayecto: {
        type: String
    },
    name: {
        type: String
    },
    trayecto_corto: {
        type: String
    },
    trayecto_extendido: {
        type: String
    },
    // isreserva: {
    //   type: Boolean
    // },
    fecha_creacion: {
        type: Date,
        default: Date.now
    },
    tracks: [ScheduleSchema]
});

ScheduleSchema = new Schema({
    _id: String,
    lugar_origen: [PlaceSchema],
    lugar_destino: [PlaceSchema],
    tramo: {
        type: String
    },
    tramo_corto: {
        type: String
    },
    tramo_extendido: {
        type: String
    },
    hora_salida: {
        type: String
    },
    duracion: {
        type: String
    },
    isreservable: {
        type: Boolean
    }
});

module.exports = mongoose.model("Companies_", CompanySchema);
module.exports = mongoose.model("Routes", RouteSchema);
module.exports = mongoose.model("Schedules", ScheduleSchema);