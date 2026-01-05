// IMPORTS
const express = require('express')
const dotenv = require('dotenv')
dotenv.config()
const mongoose = require('mongoose')
const Car = require('./models/car.js')
const methodOverride = require('method-override')
const morgan = require('morgan')

// GLOBAL VARIABLE
const app = express()
const PORT = process.env.PORT || 3000
// having a variable port allows you to easily change for deployment later

mongoose.connect(process.env.MONGODB_URI) 
// connected to mongoDB url through ^ this 
mongoose.connection.on('connected', () => {
    console.log(`Connected to MongoDB ${mongoose.connection.name}`)
})
// when connection is on, run this and it will console log that "you are connected"


// MIDDLEWARE
app.use(express.urlencoded({ extended: false }))
app.use(methodOverride("_method"))
app.use(morgan('dev'))

// ROUTES

// HOME ROUTE
app.get('/', (req, res) => {
    res.render('home.ejs')
})

// INDEX ROUTE
app.get('/cars', async (req, res) => {
    const allCars = await Car.find({})
    console.log(allCars)
    res.render('cars/index.ejs', {
        cars: allCars
    })
})

// NEW ROUTE
app.get('/cars/new', (req, res) => {
    res.render('cars/new.ejs')
})

// DELETE ROUTE
app.delete('/cars/:carId', async (req,res) => {
    const foundCar = await Car.findByIdAndDelete(req.params.carId)
    res.redirect('/cars')
})

// UPDATE ROUTE
app.put("/cars/:carId", async (req,res) => {
    if(req.body.isReadyToDrive === 'on') {
        req.body.isReadyToDrive = true
    } else {
        req.body.isReadyToDrive = false
    }

    await Car.findByIdAndUpdate(req.params.carId, req.body)

    res.redirect(`/cars/${req.params.carId}`)
})

// CREATE ROUTE
app.post('/cars', async (req, res) => {
    if(req.body.isReadyToDrive === 'on'){
        req.body.isReadyToDrive = true
    } else {
        req.body.isReadyToDrive = false
    }
    console.log(req.body)
    await Car.create(req.body)
    res.redirect('/cars')
})

// EDIT ROUTE
app.get('/cars/:carId/edit', async (req, res) => {
    const foundCar = await Car.findById(req.params.carId)
    // res.send(`this is the edit route for ${foundCar.name}`)
    res.render("cars/edit.ejs", {
        car: foundCar
    })
})

// SHOW ROUTE
app.get("/cars/:carId", async (req,res) => {
    const foundCar = await Car.findById(req.params.carId)
    console.log(foundCar)
    // res.send(`this is the show page for car with id ${req.params.carId}`)
    res.render("cars/show.ejs", {
        car: foundCar
    })
})






// APP LISTENER
app.listen(PORT, () => {
    console.log(`Listening on port: ${PORT}`)
})