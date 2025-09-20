const mongoose = require('mongoose');
const schema = new mongoose.Schema({
  name:{ type:String, required:true },
  address:String,
  phone:String
},{ timestamps:true });
module.exports = mongoose.model('Supplier', schema);
