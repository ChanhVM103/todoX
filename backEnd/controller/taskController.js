import Task from "../src/model/Task.js"

export const getAllTask = async (req, res)=>{
     try {
        const tasks= await Task.find()
        res.status(200).json(tasks)
     } catch (error) {
        console.error("Loi khi goi api", error);
        res.status(500).json({message: "Loi he thong"})
     }
}

export const createTask =(req, res)=>{
    res.status(201).json({message :"Nhiem vu moi them thanh cong"})
}

export const updateTask =(req, res)=>{
    res.status(200).json({message :"Nhiem vu moi cap nhat thanh cong"})
}

export const deleteTask=(req, res)=>{
    res.status(200).json({message :"Nhiem vu xoa thanh cong"})
} 