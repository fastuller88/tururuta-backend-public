'use strict'

const jwt = require('jwt-simple')
const moment = require('moment')
const config = require('../../config')
var dias_expiracion = 1095;

function createToken (user) {
	const payload = {
		sub: user._id,
		iat: moment().unix(),
		exp: moment().add(dias_expiracion, 'days').unix(),
	}
	return jwt.encode(payload, config.SECRET_TOKEN)
}

function createTokenReset (email) {
	const payload = {
		sub: email,
		iat: moment().unix(),
		exp: moment().add(15, 'minutes').unix(),
	}
	return jwt.encode(payload, config.SECRET_TOKEN)
}

function verificarTokenReset (token) {
  var respuesta = false;
  try{
	  var payload = jwt.decode(token, config.SECRET_TOKEN);
	  if(payload.exp >= moment().unix()) 
	     respuesta = true;
	  else respuesta = false;
	  return respuesta;
	}
	catch(e){
	  return false;
	}
}

exports.createToken = createToken;
exports.createTokenReset = createTokenReset;
exports.verificarTokenReset = verificarTokenReset;