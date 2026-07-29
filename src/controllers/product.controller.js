const Product = require('../models/product.model')
const mongoose = require("mongoose")

async function getProductById(request, response) {
    try {
        const { id } = request.params
        if (!mongoose.isValidObjectId(id)) {
            return response.status(400).json({
                "message": "Invalid object id"
            })
        }
        const product = await Product.findById(id);
        if (!product) {
            return response.status(404).json({
                "message": "Product not found"
            })
        }
        return response.json(product)
    } catch (error) {
        console.log(error);
        return response.status(500).json({
            "message": "Unable to retrieve product"
        })
    }
}

async function getAllProducts(request, response) {
    try {
        const products = await Product.find();
        return response.json(products)
    } catch (error) {
        console.log(error)
        return response.status(500).json({
            message: "Unable to retrieve products"
        })
    }
}

async function createProduct(request, response) {
    try {
        const product = await Product.create(request.body);
        return response.status(201).json(product)
    } catch (error) {
        console.log(error)
        return response.status(500).json({
            message: "Unable to add product"
        })
    }
}

async function updateProduct(request, response) {
    try {
        const { id } = request.params
        if (!mongoose.isValidObjectId(id)) {
            return response.status(400).json({
                "message": "Invalid object ID"
            })
        }
        const updatedProduct = await Product.findByIdAndUpdate(
            id,
            request.body,
            { returnDocument: "after", runValidators: true }
        )
        if (!updatedProduct) {
            return response.status(404).json({
                "message": "Product not found"
            })
        }
        return response.json(updatedProduct)
    } catch (error) {
        console.log(error)
        return response.status(500).json({ "message": "internal server error" })
    }
}

async function deleteProduct(request, response) {
    try {
        const { id } = request.params
        if (!mongoose.isValidObjectId(id)) {
            return response.status(400).json({
                "message": "Invalid object ID"
            })
        }
        const deletedProduct = await Product.findByIdAndDelete(id)
        if (!deletedProduct) {
            return response.status(404).json({
                "message": "Product not found"
            })
        }
        return response.json({
            "message": "Product deleted successfully"
        })
    }
    catch (error) {
        console.log(error)
        return response.status(500).json({ "message": "internal server error" })
    }
}

module.exports = {
    getAllProducts,
    createProduct,
    getProductById,
    updateProduct,
    deleteProduct
}