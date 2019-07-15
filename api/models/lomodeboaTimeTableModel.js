"use strict";
var mongoose = require("mongoose");
var Schema = mongoose.Schema;

//let RouteSchema = mongoose.model("Routes");

//let Company = require('./lomodeboaCompanyModel');


//let User = require('./lomodeboaUserModel');


var PaymentSchema = new Schema({
  id_payment: {type: Schema.Types.ObjectId, ref: 'Payments'},
  id_booking: String,
  channel: String,
  total: String,
  status: String
});


var BktSchema = new Schema({
  name: String,
  track: String,
  is_local_sale: Boolean,
  is_payment: Boolean,
  status: String,
  code: String,
  time_expire: Number,
  date_created: String,
  date_sale: String,
  id_ticket: Schema.Types.ObjectId,
  ticket_code: String,
  id_booking: String,
  seller: {type: Schema.Types.ObjectId, ref: 'Users'},
  number: String,
  departure: String,
  shortdate: String,
  id_tour: String,
  route: {},
  unity:{},
  driver:{},
  passanger: {},
  payments:[PaymentSchema]
});


var SeatSchema = new Schema({
  _id: Schema.Types.ObjectId,
  number: Number,
  booking_tracks: [BktSchema]
});

var ShipmentSchema = new Schema({
  _id: Schema.Types.ObjectId,
  track: {},
  is_local_sale: Boolean,
  is_payment: Boolean,
  status: String,
  date_created: String,
  // id_ticket: Schema.Types.ObjectId,
  ticket_code: String,
  seller: {type: Schema.Types.ObjectId, ref: 'Users'},
  whosend: {},
  whoreceive: {},
  payments:[PaymentSchema]
});




var TourSchema = new Schema({
  _id: Schema.Types.ObjectId,
  id_company: {type: Schema.Types.ObjectId, ref: 'Companies_'},
  id_timetable: Schema.Types.ObjectId,
  date: String,
  shortdate: String,
  departure: String,
  lead: Number,
  overbooking: Boolean,
  unity: {},
  driver: {},
  prices: {
    _id: Schema.Types.ObjectId,
    name: String
  },
  route: {},
  //amount_seats_booking: Number,
  seats:[SeatSchema],
  date_created: String,
  company: {},
  shipments: [ShipmentSchema]
});




var CounterSchema = new Schema({
  _id: {
    type: String
  },
  id_company: Schema.Types.ObjectId,
  sequence_value: {
    type: Number
  }
})


module.exports = mongoose.model('Counters', CounterSchema);
module.exports = mongoose.model("Tours", TourSchema);


