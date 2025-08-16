
import express from 'express'
import { dbconn } from './database/dbconnection.js'
const app = express()
const port = 3000
app.use(express.json())
import { appError } from './src/utils/appError.js'
import { globalError } from './src/middleware/globalError.js'
import { photo } from './database/models/photo.model.js'
import { uploadMixOfFiles } from './src/fileUpload/fileUpload.js'

app.use('/uploads', express.static('uploads'))

app.post('/photos',uploadMixOfFiles([{ name: 'photo', maxCount: 1 }, { name: 'images', maxCount: 8 }]),async(req , res , next)=>{

        req.body.imgUrl = req.files.photo[0].filename
        req.body.images = req.files.images.map((val)=> val.filename)
       await photo.insertMany(req.body )
         console.log(req.files);

         res.json({message:"success"})
})

app.get('/photos',async(req , res , next)=>{

         let photos = await photo.find()

         res.json({message:" success ", photos})
})

app.use((req,res,next)=>{
    next (new appError (`route not found ${req.originalUrl}`,404))
 })

app.use(globalError)


app.get('/', (req, res) => res.send('Hello World!'))
app.listen(port, () => console.log(`Example app listening on port ${port}!`))