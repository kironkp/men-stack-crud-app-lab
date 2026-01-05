const mongoose = require('mongoose')

// SCHEMA
const carSchema = new mongoose.Schema({
    name: String,
    isReadyToDrive: Boolean,
})

// MODEL
const Car = mongoose.model('Car', carSchema)

module.exports = Car