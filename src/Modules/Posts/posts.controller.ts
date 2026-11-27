import {Router} from 'express'
const postsController = Router()

postsController.get('/health' , (req,res)=>{
    res.json({message:"Posts service is healthy"})
})


export default postsController