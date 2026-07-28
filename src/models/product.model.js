const mongoose = require("mongoose")

const ratingSchema = new mongoose.Schema({
    rate: {
        type: Number,
        required: true,
        min: 0,
        max: 5
    },
    count: {
        type: Number,
        required: true,
        min: 0,
        validate: {
            validator: Number.isInteger,
            message: "Only integer values are allowed"
        }
    }
}, { "_id": false }
);

const productSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
        trim: true
    },
    price: {
        type: Number,
        required: true,
        min: 0
    },
    description: {
        type: String,
        required: true,
        trim: true
    },
    category: {
        type: String,
        required: true,
        trim: true
    },
    image: {
        type: String,
        requried: true,
        trim: true
    },
    rating: {
        type: ratingSchema,
        required: true
    }
}, { timestamps: true }
)

const Product = mongoose.model("Product", productSchema)
module.exports = Product

