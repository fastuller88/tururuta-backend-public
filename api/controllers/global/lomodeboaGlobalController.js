"use strict";
var uuid = require("uuid");
var mongoose = require("mongoose");
var _ = require("underscore");
const moment = require('moment-timezone');

let CompanyModel = mongoose.model("Companies_");
let CompanyPlacesModel = mongoose.model("Company_Places");
let Tour = mongoose.model('Tours');
const config = require('../../../config');
var frontend = config.URLWEB;


exports.listAllCompanies = function(req, res) {
    console.log('Intentando recuperar empresas')
    CompanyModel.find({ "status": "valid" }, function(err, companies) {
        if (err)
            res.status(500).send(err)
        else {
            let companyParse = _.map(companies, company => {
                let c = {
                    name: company.name,
                    logo: config.URLWEB + company.logo,
                    domain: company.domain,
                }
                return c;
            });
            res.status(200).send(companyParse)
        }
    });
};



exports.getNextToursAllCompanies = function(req, res) {
    console.log('Intentando recuperar tours de todas las empresas');
    const data = req.body;
    let isGlobal = data.global ? true : false;
    let date_salida = data.departure;
    let resultado_horarios = [];
    let horaSalida = "00:00"

    //TODO: CAMBIAR POR UTC DINAMICO DE LA EMPRESA
    const utcDeparture = 'America/Guayaquil';
    const nowDate = moment().tz(utcDeparture).format("YYYY-MM-DD");
    let filter = { "shortdate": nowDate }

    Tour.find(filter).populate('id_company', 'name domain logo private name address web_shop web').
    exec(function(err, data) {
        if (err) {
            res.status(500).send({ message: 'Error al buscar horarios: ${err}' })
        } else {
            let len = data.length;
            console.log("Numero de tours resultado :" + len)
            let tracks = [];
            _.each(data, (tour) => {
                // tour.company.logo = frontend + tour.company.logo;
                // let amountSeatsUnity = tour.unity ? getAoumntSeatsUnity(tour.unity.seats) : 0;
                _.each(tour.route.tracks, trk => {
                    let track = JSON.parse(JSON.stringify(trk));
                    let logo = ""
                    logo = frontend + tour.id_company.logo;
                    track.company = {}
                    track.company = tour.id_company;
                    track.company.logo = logo;
                    console.log(track.company)
                    // track.company = tour.company;
                    track.idTour = tour._id;
                    const isActiveSaleInternet = trk.prices.types[1].active;
                    track.isActiveSaleInternet = isActiveSaleInternet;
                    track.hasUnity = tour.unity ? true : false;
                    const utcDeparture = track.lugar_origen.timezone ? track.lugar_origen.timezone.zoneName : 'America/Guayaquil';
                    const nowDate = moment().tz(utcDeparture).format("YYYY-MM-DD");
                    let dateSalidaConvert = moment(date_salida, "DD-MM-YYYY").format("YYYY-MM-DD")
                    if (dateSalidaConvert.toString() == nowDate.toString()) {
                        // console.log("misma fecha")
                        let lead = tour.lead;
                        horaSalida = moment().add(lead, "m");
                        horaSalida = moment(horaSalida).tz(utcDeparture).format('HH:mm').toString();
                    }

                    if (track.isbooking && track.shortdate == dateSalidaConvert && track.departure >= horaSalida && track.master_path) {
                        // track.amount_seats_booking = getAmoutSeatsAviablesInTour(track.tramo_extendido, tour.seats);
                        // track.amount_seats_unity = amountSeatsUnity;
                        tracks.push(track);
                    }
                });
            });

            // console.log(attrArrival)
            // let result = _.filter(tracks, track => {
            //     return track.lugar_origen[attrDeparture] == salida.name && track.lugar_destino[attrArrival] == destino.name
            // });

            let toursOrden = _.sortBy(tracks, 'departure');

            //filtrar repetidos
            var uniqueTours = _.map(_.groupBy(toursOrden, function(tour) {
                return tour.company.name;
            }), function(grouped) {
                return grouped[0];
            });
            res.send(uniqueTours)

        }
    });
};