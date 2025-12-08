const mongoose = require('mongoose');
const Schema = mongoose.Schema;
const CONFIG = require('../config/config');

const sponsorSchema = new Schema({
  name: {
    type: String,
    required: true
  },
  website: {
    type: String,
    required: true
  },
  email: {
    type: String,
    required: true,
    lowercase: true
  },
  description: {
    type: String,
    default: ""
  },
  Animals: [{
    type: String,
    default: []
  }],
  active: {
    type: Boolean,
    default: true
  }
});


module.exports = global.mongoConnection.model(
  CONFIG.mongodb.collections.sponsor,
  sponsorSchema
);