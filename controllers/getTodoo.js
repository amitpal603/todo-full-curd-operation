import  Todo from "../models/todoSchema.js";

 const getTodo = async(req,res) => {
     try {
         const getData = await Todo.find()

         if(!getData || getData.length === 0){
            res.json({
                success: true,
                message: 'There are not data'
            })
         }
         res.status(200).json({
            success: true,
            message: 'Data get SuccessFull..',
            data: getData
         })
     } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Internal Server Error'
        })
     }
}
 export default getTodo

