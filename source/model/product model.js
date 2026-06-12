import mongoose from "mongoose";

const productSchema=new mongoose.Schema({
productName:{
    type:String,
    required:[true,"please enter product name"]
},
productPrice:{
    type:Number,
    required:[true,"please product price is required"]
},
productDescription:{
    type:String,
    required:[true,"description is needed"]
}

})
const Product=mongoose.model("Product",productSchema)
export default Product