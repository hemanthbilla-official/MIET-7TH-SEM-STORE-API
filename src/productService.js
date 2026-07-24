/**
 * getAllProducts()
 * getProductById(productId)
 * getProductsByCategory(category)
 */
const products = require("./productData")

function getAllProducts() {
    return products
}

function getProductById(productId) {
    return products.find((product) => product.id === productId)
}

function getProductsByCategory(category) {
    return products.filter((product) => product.category === category)
}

function getProductCount() {
    return products.length
}

function getProductTitles() {
    return products.map((product) => product.title)
}

function getAffordableProducts(maxPrice) {
    return products.filter((product) => product.price <= maxPrice)
}

module.exports = {
    getAffordableProducts,
    getAllProducts,
    getProductById,
    getProductsByCategory,
    getProductCount,
    getProductTitles
}
