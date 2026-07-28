const Product = require('../models/product.model')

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
module.exports = {
    getAllProducts,
    createProduct
}