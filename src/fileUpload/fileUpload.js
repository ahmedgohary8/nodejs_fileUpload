
import multer from "multer"
import { v4 as uuidv4 } from 'uuid';
import { appError } from "../utils/appError.js";


const fileUpload = ()=>{

  const storage = multer.diskStorage({
    destination: (req, file, cb)=>{
            cb(null, 'uploads/')
      },
  
         filename: (req, file, cb)=>{
         cb(null,uuidv4() + "-" + file.originalname )
      } 
  })
  
  function fileFilter (req, file, cb) {
      if (file.mimetype.startsWith('image')){
          cb( null , true)
      } else{
             cb( new appError('images only', 401), false)
      }
  }
    const upload = multer({
     storage , fileFilter,limits:{
         fileSize : 1 * 1024 * 1024 ,
     }
})
return upload
}

export const uploadSingleFile = (fieldName)=>{
                                      
  return fileUpload().single(fieldName)
}


export const uploadMixOfFiles = (arrayOfFields)=>{

  return fileUpload().fields(arrayOfFields)
}

