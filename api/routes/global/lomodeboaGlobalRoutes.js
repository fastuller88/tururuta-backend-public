"use strict";
const roles = require('../../services/roles');
var middleware = require('../../services/middleware');

module.exports = function(app) {
  var lomodeboaGlobalController = require("../../controllers/global/lomodeboaGlobalController");

  //recuperar datos minimos de la empresa
  app
    .route("/lomodeboa/global/list/companies")
    .get(middleware.ensureAuthenticated(roles.global, roles.super), lomodeboaGlobalController.listAllCompanies);

  //recuperar siguientes tours de todas las empresas
  app
    .route("/lomodeboa/global/list/tours")
    .post(middleware.ensureAuthenticated(roles.global, roles.super), lomodeboaGlobalController.getNextToursAllCompanies);    

};
