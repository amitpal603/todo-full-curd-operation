import mongoose from "mongoose";

const todoSchema =  new mongoose.Schema({
    title:{
        type:String,
        required: true,
        trim: true
    },
    description:{
        type: String,
        required:true,
        trim:true,
        minLength: 10,
        maxLength: 50
    }
},{timestamps:true})

  const Todo = mongoose.model('Todo',todoSchema) 

  export default Todo
