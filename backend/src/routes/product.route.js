import { Router } from "express";
import { viewProducts, addProduct, updateProduct, deleteProduct, seedProducts } from "../controllers/product.controller.js";

const productRouter = Router()
productRouter.route('/view').get(viewProducts)
productRouter.route('/add').post(addProduct)
productRouter.route('/update/:id').patch(updateProduct)
productRouter.route('/delete/:id').delete(deleteProduct)
productRouter.route('/seed').post(seedProducts)

export default productRouter