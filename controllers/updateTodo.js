import Todo from "../models/todoSchema.js";


const UpdateTodo = async(req,res) => {
    const {id} = req.params
    const {title,description} = req.body
    try {
        const update =  await Todo.findByIdAndUpdate(id,{title,description,updatedAt:Date.now()})
        
        
        res.status(200).json({
            success: true,
            message: `Update todo this id : ${id}`
        })
    } catch (error) {
         res.status(500).json({
            success: false,
            message: 'Internal Server Error'
        })
    }
}

export default UpdateTodo

