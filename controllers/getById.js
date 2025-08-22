import Todo from "../models/todoSchema.js";


const GetById = async(req,res) => {
    const {id} = req.params
    try {
        const getById = await Todo.findById(id)
        
        res.status(200).json({
            success: true,
            data:getById
        })
    } catch (error) {
         res.status(500).json({
            success: false,
            message: 'Internal Server Error'
        })
    }
}

export default GetById
