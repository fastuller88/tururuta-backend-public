'use strict';
//const service = require ('../services/index');
var uuid = require('uuid');
var dias_expiracion = 1095;
var mongoose = require('mongoose');
const moment = require('moment')
var mail = require('../services/mail');
var services = require('../services/');
var emailCheck = require('email-check');
var bcrypt = require('bcryptjs');
var kickbox = require('kickbox').client('EXAMPLE_KICKBOX_KEY_NOT_VALID').kickbox();
var BCRYPT_SALT_ROUNDS = 12;
moment.locale('es');
var mensajes = require('../services/contentMail')
var cabecera = '<div style="background:#004fa6"><img src="http://mitierra.sot.gob.ec/static/img/banner_sot_correo.png" /></div>';
const config = require('../../config')
var footer = ""
var frontend = "http://localhost:8080";
if (process.env.NODE_ENV === 'production')
    frontend = 'https://tururuta.com';
var url_imagen = frontend + '/static/img';


Usuario = mongoose.model('Users');

let CompanyModel = mongoose.model('Companies_');

exports.reset_password_token = function(req, res) {
    var isUserValid = false;
    var isTokenValid = false;
    var mensaje = "Nada";
    var token = req.body.token;
    const isNew = req.body.isNew;
    var query = { reset_password_token: token };
    Usuario.find((query), function(err, user) {
        if (err)
            res.send(err);
        if (user.length > 0) {
            if (services.verificarTokenReset(token)) {
                bcrypt.hash(req.body.password, BCRYPT_SALT_ROUNDS)
                    .then(function(hashedPassword) {
                        var query2 = { _id: user[0]._id };
                        var update = { password: hashedPassword, reset_password_token: "ninguna", status: "enable" };
                        Usuario.findOneAndUpdate(
                            query2,
                            update,
                            function(err, user) {
                                var cuerpoMail = llenarPlantillaConfirmacionResetPwdMail(user, isNew);
                                mail.enviarMail(cuerpoMail);
                                res.status(200).send({ message: "ok" })
                            });
                    })
            } else res.status(200).send({ message: "El tiempo ha caducado" })
        } else res.status(200).send({ message: "No se encuentra el usuario" })
    });
};

exports.reset_password = function(req, res) {
    console.log(req.params.email)
    var query = { email: req.params.email, status: "enable" };
    Usuario.findOneAndUpdate(
        query, { $set: { reset_password_token: services.createTokenReset(req.params.email) } }, { new: true },
        function(err, user) {
            if (err) res.status(500).send({ message: 'No se encuentra usuario: ${err}' });
            if (user) {
                var cuerpoMail = llenarPlantillaResetPasswordMail(user);
                mail.enviarMail(cuerpoMail);
                res.status(200).send({ message: 'ok' })
            } else res.status(200).send({ message: 'No existe el usuario' })
        });
};

exports.verificar_email_existe = function(req, res) {
    kickbox.verify(req.params.email, function(err, response) {
        // Let's see some results
        if (response.body.result === "deliverable")
            res.status(200).send({ message: 'ok' })
        else
            res.status(200).send({ message: 'El email no es posible registrar' })
    });
};



//verificar si ya existe el dominio
exports.isDomainTaked = function(req, res) {
    console.log("consultando dominio para " + req.params.domain);
    var query = { domain: req.params.domain };
    CompanyModel.find((query), function(err, company) {
        if (err)
            res.send(err);
        if (company.length > 0) {
            console.log("dominio existe")
            res.status(200).send({ message: 'fail' })
        } else {
            console.log("dominio no existe")
            res.status(200).send({ message: 'ok' })
        }

    });
};


exports.verificar_usuario_email = function(req, res) {
    console.log("consultando correo para " + req.params.email)
    var query = { email: req.params.email, status: { $in: ['pending', 'enable', 'disabled'] } };
    Usuario.find((query), function(err, user) {
        if (err)
            res.send(err);
        if (user.length > 0) {
            console.log("correo existe");
            res.status(200).send({ message: 'fail' })
        } else {
            console.log("correo no existe")
            res.status(200).send({ message: 'ok' })
        }

    });
};


function updateTokenUser(query, token) {
    return new Promise((resolve, reject) => {
        Usuario.updateOne(
            query, { $set: { "token": token } },
            function(err, usr) {
                if (err)
                    reject(err);
                else
                    resolve()
            }
        );
    });
}

exports.verificar_usuario = function(req, res) {
    console.log("intentando iniciar sesión")
    var query = { email: req.params.email, status: "enable" };
    var respuesta = 'idToken: null';
    Usuario.findOne((query), function(err, user) {
        if (err) {
            res.send(err);
            console.log(err);
        } else {
            console.log(user)
            if (user) {
                bcrypt.compare(req.params.password, user.password).then(function(samepassword) {
                    if (samepassword) {
                        let token = services.createToken(user);
                        updateTokenUser(query, token).then(result => {
                            CompanyModel.findOne(({ _id: user.company }), function(err, company) {
                                if (company)
                                    res.status(200).send({
                                        idToken: token,
                                        localId: user._id,
                                        expiresIn: moment().add(dias_expiracion, 'days').unix(),
                                        companyId: user.company,
                                        logo: company.logo,
                                        userEmail: user.email,
                                        domain: company.domain,
                                        private: company.private,
                                        role: user.role,
                                        office: user.place ? {office: user.place.nameStation, county:  user.place.county} : '',
                                        accounting: company.accounting ? company.accounting.connection : false
                                    })
                                else
                                     res.status(500).send({ message: 'No se encuentra la empresa' })

                            })
                        }).catch(err => {
                            res.status(500).send({ message: 'Problemas actualizando token' })
                        })
                    } else { res.status(500).send({ message: 'Contraseña incorrecta' }) }
                })
            } else {
                console.log("usuario no encontrado");
                res.status(500).send({ message: 'No se encuentra el usuario' })
            }
        }
    });
};


exports.getUsers = function(req, res) {
    var query = { company: req.params.company, status: { $in: ['pending', 'enable', 'disabled'] } };
    Usuario.find((query), function(err, users) {
        if (err)
            res.status(500).send(err)
        res.status(200).send(users)
    });
}


exports.getUserByToken = function(req, res) {
    console.log("recuperando usuario por token")
    var query = { token: req.params.token, status: "enable" };

    Usuario.findOne(query).populate('company', 'name domain logo private accounting')
        .exec(function(err, user) {
            if (err)
                res.status(500).send({ message: err });
            else {
                if (user) {
                    console.log("++++ usuario encontrado con este token")
                    console.log(user.accounting)
                    let data = {
                        idToken: user.token,
                        localId: user._id,
                        expiresIn: moment().add(dias_expiracion, 'days').unix(),
                        companyId: user.company._id,
                        userEmail: user.email,
                        logo: user.company.logo,
                        domain: user.company.domain,
                        private: user.company.private,
                        role: user.role,
                        office: user.place ? {office: user.place.nameStation, county:  user.place.county}: '',
                        accounting: user.company.accounting ? user.company.accounting.connection : false
                    }
                    //console.log(data)
                    res.status(200).send({ data });
                } else {
                    console.log("--- ningun usuario encontrado con este token")
                    res.status(200).send({});
                }

            }
        });

}

//cuando crea una cuenta se crea el usuario y la company
exports.createUserAndCompany = function(req, res) {
    console.log("intentado crear usuario");
    bcrypt.hash(req.body.password, BCRYPT_SALT_ROUNDS)
        .then(function(hashedPassword) {
            const new_user = new Usuario({
                _id: mongoose.Types.ObjectId(),
                name: req.body.user,
                phone: req.body.telefono,
                email: req.body.email,
                password: hashedPassword,
                role: "administrator"
            });
            let token = services.createToken(new_user);
            new_user.token = token;
            new_user.save((err, user) => {
                if (err) {
                    console.log(err)
                    res.status(500).send({ message: 'Error al crear usuario: ${err}' })
                } else {
                    console.log("usuario creado " + new_user.name);
                    createCompanie(new_user, user._id, req.body).then(function(company) {
                        res.status(200).send({
                            idToken: token,
                            localId: new_user._id,
                            expiresIn: moment().add(dias_expiracion, 'days').unix(),
                            companyId: company._id,
                            userEmail: new_user.email,
                            logo: company.logo,
                            role: new_user.role
                        })
                        var cuerpoMail = llenarPlantillaSingUpMail(new_user);
                        mail.enviarMail(cuerpoMail);
                    })
                }
            });
        })
};



exports.createUser = function(req, res) {
    console.log("intentado crear usuario nuevo para una company");

    console.log(req.body)

    const new_user = new Usuario({
        _id: mongoose.Types.ObjectId(),
        name: req.body.name,
        phone: req.body.phone,
        email: req.body.email,
        role: req.body.role,
        status: 'pending',
        company: mongoose.Types.ObjectId(req.body.company),
        password: 'EXAMPLE_VALUE_NOT_VALID',
        place: req.body.place,
        reset_password_token: services.createTokenReset(req.body.email)
    });
    // console.log(new_user)

    new_user.save((err, user) => {
        if (err) {
            console.log(err)
            res.status(500).send({ message: 'Error al crear usuario: ${err}' })
        } else {
            console.log("usuario creado " + new_user.name);
            var cuerpoMail = llenarPlantillaResetPasswordMailForNewUser(user).then(res => {
                mail.enviarMail(res);
            });
            res.status(200).send({ message: "OK" });
        }
    });

};

exports.updateUser = function(req, res) {
    console.log("intentando actualizar información de usuario")
    const data = req.body.data;
    const userId = req.body.userId;
    const companyId = req.body.companyId;
    let query = { _id: userId, company: companyId };
    //TODO: si el status: "deleted" se tiene que validar que no sea el mismo usuario y que por lo menos exista un administrador
    Usuario.updateOne(query, data,
        function(err, user) {
            if (err)
                res.status(500).send({ message: err });
            else {
                console.log("usuario actualizado")
                res.status(200).send({ message: "OK", user: user });
            }
        });
};


exports.logout = function(req, res) {

};


function createCompanie(data, idUser, comp) {
    return new Promise((resolve, reject) => {
        let timezones = {
            default: comp.timezone[comp.timezone.length - 1],
            options: comp.timezone
        }
        let newCompany = new CompanyModel({
            _id: mongoose.Types.ObjectId(),
            "name": comp.name,
            "domain": comp.domain,
            "country": comp.country,
            "timezones": timezones,
            "currencies": comp.currencies,
            "alt_spellings": comp.altSpellings,
            "languages": comp.languages,
            "address": "",
            "email": data.email,
            "phone": data.telefono,
            "web": "",
            "web_shop" : "",
            "logo": "",
            "timetables": [{
                _id: mongoose.Types.ObjectId(),
                name: 'Default',
                active: true,
                date_created: moment().format()
            }],
            "transports": [{
                _id: mongoose.Types.ObjectId(),
                number: 'Default',
                owner: 'Default',
                floor: '1',
                company: comp.name,
                color: "#5151c9",
                type: 'bus',
                seats: [{ floor: '1', number: '8' }]
            }]
        });
        newCompany.save((err, company) => {
            if (err) {
                console.log(err);
            } else {
                console.log('Saved companie for new user!! ' + company);
                updateUserCompany(idUser, company._id)
                resolve(company)
            }
        })
    })
}

function updateUserCompany(idUser, idCompany) {
    let query = { _id: idUser };
    let update = { company: idCompany };
    Usuario.findOneAndUpdate(
        query,
        update,
        function(err, user) {
            console.log("Updated company in user")
        });
}


function llenarPlantillaSingUpMail(usr) {
    return {
        destinatario: usr.email,
        asunto: `Bienvenido a ${config.APP_NAME}`,
        html: mensajes.message_welcome()

    }
}

function llenarPlantillaResetPasswordMail(usr) {
    let enlace = frontend + "/account/reset?token=" + usr.reset_password_token;
    return {
        destinatario: usr.email,
        asunto: "Restablecer contraseña",
        html: mensajes.reset_pass_message(enlace)
    }
}

function llenarPlantillaResetPasswordMailForNewUser(usr) {
    let query = { "_id": usr.company }
    return new Promise((resolve, reject) => {
        CompanyModel.findOne((query), function(err, company) {
            if (err) {
                reject()
            } else {
                let enlace = frontend + "/account/invite?token=" + usr.reset_password_token + "&domain=" + company.domain;
                resolve({
                    destinatario: usr.email,
                    asunto: `Bienvenido a ${config.APP_NAME}/${company.domain}`,
                    html: mensajes.reset_pass_new_user_message(enlace, company.domain)
                })
            }
        });
    });
}


function llenarPlantillaConfirmacionResetPwdMail(usr, isNew) {
    let mensaje = ""
    let enlace = frontend + "/account/login";
    console.log("+++++++++++++++++++++++++++--" + (String(isNew) == String("true")) + "************************************")
    if (String(isNew) == String("true"))
        mensaje = {
            destinatario: usr.email,
            asunto: "Contraseña establecida correctamente",
            html: mensajes.reset_pass_confirm_message("establecida", enlace)
        }
    else
        mensaje = {
            destinatario: usr.email,
            asunto: "Confirmación de cambio de contraseña",
            html: mensajes.reset_pass_confirm_message("restablecida", enlace)
        }
    return mensaje;
}