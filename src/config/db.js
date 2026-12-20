// connection data

const mongoose = require('mongoose');

const db = () => {
    mongoose.connect('mongodb://localhost:27017/book')
        .then((res) => {
            console.log('DB Connected!')
        })
        .catch((err) => {
            console.log("DB NOT Connected!");

        });

}
module.exports = db;