import express  from 'express'
import { configDotenv } from 'dotenv'
import { connectDB } from './config/db.js'
import todoRouter  from './routers/todoRouter.js'

configDotenv()
connectDB()

const app = express()
app.use(express.json())
app.use('/todo',todoRouter)

app.get('/',(req,res) => {
    res.status(200).json({
        success: true,
        message: 'Home page running'
    })
})

const PORT = process.env.PORT || 4000
app.listen(PORT,() => {
    console.log(`server listen on PORT no : ${PORT}`);
    
})