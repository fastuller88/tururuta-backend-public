var mongoose = require('mongoose');
mongoose.Promise = global.Promise;
let connection = null;
if(process.env.NODE_ENV === 'production')
	connection = mongoose.connect(process.env.MONGODB_URI, {useNewUrlParser: true});
else
	connection = mongoose.connect(process.env.MONGODB_URI, {useNewUrlParser: true});
//conexion produccion
//
var db = mongoose.connection;

db.on('error', console.error.bind(console, 'Error en la conexion de la base de datos:'));
db.once('open', function callback () {
  console.log("bd escuchando en modo " + (process.env.NODE_ENV));
});