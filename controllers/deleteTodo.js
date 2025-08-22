import Todo from "../models/todoSchema.js";


const DeleteTodo = async(req,res) => {
    const {id} = req.params
    try {
        const Delete =  await Todo.findByIdAndDelete(id)
        
        res.status(200).json({
            success: true,
            message: `Delete todo this id : ${id}`
        })
    } catch (error) {
         res.status(500).json({
            success: false,
            message: 'Internal Server Error'
        })
    }
}

export default DeleteTodo

