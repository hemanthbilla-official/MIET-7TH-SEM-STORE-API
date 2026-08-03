const express = require("express")
const {
    getAllProducts,
    createProduct,
    getProductById,
    updateProduct,
    deleteProduct
} = require('../controllers/product.controller')
const { protect, authorize } = require('../middleware/auth.middleware')

const router = express.Router()

router.get('/', getAllProducts)
router.get('/:id', getProductById)

router.post('/', protect, authorize("admin"), createProduct)
router.put('/:id', protect, authorize("admin"), updateProduct)
router.delete('/:id', protect, authorize("admin"), deleteProduct)


module.exports = router

