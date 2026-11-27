import {Router} from 'express'
const commentsController = Router()

commentsController.get('/health' , (req,res)=>{
    res.json({message:"Comments service is healthy"})
})


export default commentsController;