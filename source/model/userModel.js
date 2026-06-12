import mongoose from "mongoose";
 
const userSchema=new mongoose.Schema({
FirstName:{
    type:String,
    required:[true,"please enter your name"]
},
lastName:{
    type:String,
    require:[true,"please enter your name"]
},
Email:{
    type:String,
    reqired:true,
    unique:true
},
Password:{
    type:String,
    reqired:true
}
})

const user=mongoose.Schema("user",userSchema)
export default user