import mongoose from 'mongoose'


export const connectDB = async ()=>{
  try {
     await mongoose.connect(
     process.env.MONGGODB_CONNECTION 
     );

     console.log("lien ket thanh cong");
     
  } catch (error) {
   console.log("loi khi ket noi csdl:",error);
    process.exit
  }
}