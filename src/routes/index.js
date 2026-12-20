const express = require('express');
const bookroutes = require('./book-routes');

const routes = express.Router();


// middleware use

// @book
routes.use('/book',bookroutes);

module.exports = routes;