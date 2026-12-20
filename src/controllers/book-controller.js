const {validationResult} = require('express-validator');
const Book = require('../models/book-model');


const createBookControllre = async (req, res) => {
        console.log("book creatred.");

        console.log("request", req.body);

        try {
            const data = req.body;

            if (data.name == "") {
                return res.status(400).json({ message: "name required", status: "false", data: null });
            }
            if (data.title == "") {
                return res.status(400).json({ message: "title required", status: "false", data: null });
            }
            if (data.des == "") {
                return res.status(400).json({ message: "des required", status: "false", data: null });
            }

            const record = await Book.create(data);

            res.status(201).json({ message: "Book Created.", status: "true", data: record });

        } catch (err) {

            return res.status(500).json({ message: "Server Error.", status: "false" });

        }
    };


    const retriveBookControllre = async (req, res) => {

        try {
            console.log("book Retrive.");
            const record = await Book.find();

           return res.status(200).json({ message: "Book Retrive.", status: "true", data: record});

        } catch (err) {

            return res.status(500).json({ message: "Server Error.", status: "false", data: null });

        }
    };

    const upadateBookController = async (req, res) => {

    try {
        console.log("book Updated.");

        const { id } = req.params;
        const data = req.body;

        const exist = await Book.findById(id);

        if (!exist) {
            return res.status(404).json({ message: 'book not found or deleted', status: false, data: null });
        }

        if (data.name == "") {
            return res.status(404).json({ message: 'book name not found', status: false, data: null });
        }
        if (data.title == "") {
            return res.status(404).json({ message: 'book title not found', status: false, data: null });
        }
        if (data.des == "") {
            return res.status(404).json({ message: 'book des not found', status: false, data: null });
        }

        const record = await Book.findOneAndReplace({_id:id}, data,{returnDocument:'after',runValidators:true})

        res.status(201).json({ message: 'Book data created', status: true, data: record });

    } catch (error) {
        return res.status(500).json({ message: 'Server Error',status: false, data: null });
    }

}

const deleteBookController = async (req, res) => {
    try {
        console.log("book deleted.");

        const { id } = req.params;

        const exist = await Book.findById(id);

        if (!exist) {
            return res.status(404).json({ message: 'data deleted.', status: false, data: null });
        }

        const record = await Book.findByIdAndDelete(id);

        res.status(200).json({ message: 'book data Deleted', status: true, data: record });


    } catch (error) {
        return res.status(500).json({ message: 'Server Error',status: false, data: null });
    }
}



module.exports = {createBookControllre, retriveBookControllre,upadateBookController,deleteBookController}; 