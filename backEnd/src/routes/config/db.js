import mongoose from 'mongoose'


 export const connectDB =async ()=>{
  try {
    await mongoose.connect(
      process.env.MONGGODB_CONNECTION
    ) 
    console.log("Ket noi csdl thanh cong");
    
  } catch (error) {
     console.error("Loi ket noi csdl",error);  
     process.exit(1)
    }
 }