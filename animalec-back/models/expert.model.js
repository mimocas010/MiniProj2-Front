const mongoose = require('mongoose');
const Schema = mongoose.Schema;
const CONFIG = require('../config/config');

const expertchema = new Schema({
  name: {
    type: String,
    required: true
  },
  affiliation: {
    type: String,
    required: true
  },
  specialty: {
    type: String,
    required: true
  },
  active: {
    type: Boolean,
    default: true
  }
}, { timestamps: true });

module.exports = global.mongoConnection.model(
  CONFIG.mongodb.collections.expert,
  expertchema
);
