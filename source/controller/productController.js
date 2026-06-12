import Product from "../model/product model.js"

   export const createProduct=async(req,res)=>{


try {
       const{productName,productPrice,productDescription,productImage}=req.body
    const newProduct=await Product.create({
        productName,
        productPrice,
        productDescription,
        productImage
    })
        res.status(201).json({status:201,message:"product created successfully",newProduct})
}
catch (error) {
    res.status(500).json({message:"product created fail"})
}

}



  export const getAllproducts =async (req,res)=>{
    try {
        const getProducts = await Product.find()
       return res.status(201).json({status:201,message:"product founded successfully",getProducts})
        
    } catch (error) {
        return res.status(500).json({status:500,message:error.message})
    }

}
export const deleteProduct=async (req,res)=>{
   try {
    const{id}=req.params
    const deleteProduct = await Product.findByIdAndDelete(id)
    return res.status(201).json({status:201,message:"product deleted successfully",deleteProduct})
   } catch (error) {
    return res.status(500).json({status:500,message:error.message})
   } 
}



