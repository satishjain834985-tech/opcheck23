const express=require('express');
const app=express();



app.use('/solve',(req,res)=>{
   console.log(`request aayi he`);
   console.log(req.ip);
   res.status(200).json({
    message:"op"
   })
}) 


app.listen(2000,()=>{
    console.log(`Server is running`)
});
