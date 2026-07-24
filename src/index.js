const {
    getAllProducts,
    getProductById,
    getProductsByCategory,
    getProductCount,
    getProductTitles,
    getAffordableProducts
}
    = require("./productService")

console.log(getAllProducts())

console.log("Product by id : 1")
console.log(getProductById(1))

console.log('Products by category : electronics')
console.log(getProductsByCategory("electronics"))

console.log(`Count of products : ${getProductCount()}`)

console.log(`Product titles : ${getProductTitles()}`)

console.log(getAffordableProducts(1000))
