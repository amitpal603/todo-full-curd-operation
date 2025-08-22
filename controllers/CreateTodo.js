import Todo from "../models/todoSchema.js";


const createTodo = async(req,res) => {
    const {title,description} = req.body
    try {
        const create = new Todo({title,description})
        await create.save()
        
        res.status(201).json({
            success: true,
            message: 'create at new Todo data..'
        })
    } catch (error) {
         res.status(500).json({
            success: false,
            message: 'Internal Server Error'
        })
    }
}

export default createTodo

