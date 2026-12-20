const express = require('express');
const {query} = require ('express-validator')
const {createBookControllre, retriveBookControllre,upadateBookController,deleteBookController} = require ('../controllers/book-controller')


const { json } = require('body-parser');
const route = express.Router();



// @/book = post
route.post('/',createBookControllre);

// @/book = get

route.get('/',retriveBookControllre);

// @book = put
route.put('/:id',upadateBookController);

// @book = delete
route.delete('/:id',deleteBookController)


module.exports = route;