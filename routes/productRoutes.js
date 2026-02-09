import express from 'express'
import { createProduct, getProducts, getProductsById, updateProduct, deleteProduct } from '../controllers/productController.js'

const router = express.Router();


router.post('/', createProduct)
router.get('/', getProducts)
router.get('/:id', getProductsById)
router.put('/:id', updateProduct)
router.delete('/', deleteProduct)

export default router;



