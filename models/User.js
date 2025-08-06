const mongoose = require('mongoose');
const passportLocalMongoose = require('passport-local-mongoose');

const userSchema = new mongoose.Schema({
  fullName: { type: String, required: true },
  email: { type: String, unique: true, required: true },
  phone: { type: String },
  age:{type:Number},
  nin:{type:String},
  role: { type: String, enum: ['YoungFarmer', 'SalesRep', 'BrooderManager'], required: true }
}, { timestamps: true });


userSchema.plugin(passportLocalMongoose, {
  usernameField: 'email' // tells it to use email instead of username
});

module.exports = mongoose.model('User', userSchema);
