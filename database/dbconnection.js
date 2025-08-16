

import { connect } from "mongoose";

 export const dbconn= connect('mongodb://localhost:27017/photo1').then(()=>{
  console.log('database connected successfully.');
  
 })