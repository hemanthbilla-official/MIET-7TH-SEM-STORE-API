const express = require("express")
const { getAllProducts, getProductById } = require('./productService')

const app = express()
const PORT = 3000

app.get('/', (request, response) => {
    return response.json({
        "message": "Store API is running"
    })
})
app.get('/products', (request, response) => {
    const products = getAllProducts()
    return response.json(products)
})
app.get('/products/:id', (request, response) => {
    const { id } = request.params // equivalent to const id = req.params.id
    const product = getProductById(Number(id))
    if (!product) {
        return response.status(404).json({
            "error": "Product not found"
        })
    }
    return response.json(product)
})

app.listen(PORT, (err) => {
    if (err) {
        console.log(err);
        return
    }
    console.log(`Server started at http://localhost:${PORT}`)
})
