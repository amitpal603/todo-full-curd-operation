import express from 'express'
import getTodo from '../controllers/getTodoo.js'
import createTodo from '../controllers/CreateTodo.js'
import GetById from '../controllers/getById.js'
import UpdateTodo from '../controllers/updateTodo.js'
import DeleteTodo from '../controllers/deleteTodo.js'






const router = express.Router()

router.get('/get',getTodo)
router.post('/add',createTodo)
router.get('/get/:id',GetById)
router.put('/update/:id',UpdateTodo)
router.delete('/delete/:id',DeleteTodo)


export default router