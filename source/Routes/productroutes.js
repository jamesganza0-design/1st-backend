import  { Router } from "express";
import {createProduct, deleteProduct, getAllproducts} from "../controller/productController.js";

const productRoutes=Router()
productRoutes.post("/create-product",createProduct)
productRoutes.get("/get-products",getAllproducts)
productRoutes.delete("/delete-product/:id",deleteProduct)


export default productRoutes