const express=require("express")
const app=express()
const router=express.Router();
app.use(express.json())
app.use(express.urlencoded({extended:true}))
let Router=async(req,res,next)=>{
 let {stack,level,package,message}=req.body
       try{
         let responce=await fetch("http://4.224.186.213/evaluation-service/logs",
            {
                method:"POST",
                headers:{
                'Content-Type': 'application/json',
                'Authorization': 'Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiJuaWtoaWxzcmVkZHkwNzEwNUBnbWFpbC5jb20iLCJleHAiOjE3ODI3MTg0OTYsImlhdCI6MTc4MjcxNzU5NiwiaXNzIjoiQWZmb3JkIE1lZGljYWwgVGVjaG5vbG9naWVzIFByaXZhdGUgTGltaXRlZCIsImp0aSI6IjQ0YmY2ZWJlLWYzOTMtNGFjYS1hMjk2LWFiODQxMzc2YTQwMiIsImxvY2FsZSI6ImVuLUlOIiwibmFtZSI6Im5pa2hpbCBzIHJlZGR5Iiwic3ViIjoiODgwNmNhZTQtOGZlNi00OTRiLTg5ZTMtOTQzNzJhMzFkZjlmIn0sImVtYWlsIjoibmlraGlsc3JlZGR5MDcxMDVAZ21haWwuY29tIiwibmFtZSI6Im5pa2hpbCBzIHJlZGR5Iiwicm9sbE5vIjoiMWNkMjNjczEwNyIsImFjY2Vzc0NvZGUiOiJBcG5wVG0iLCJjbGllbnRJRCI6Ijg4MDZjYWU0LThmZTYtNDk0Yi04OWUzLTk0MzcyYTMxZGY5ZiIsImNsaWVudFNlY3JldCI6IkZEbldoR1NXamZaQ1R6ZGsifQ.K73fHAxy9aN_PP-PtaqYCI8eSqM2u1h2lws-kDqA6t8',
                
                },
                body: JSON.stringify({stack,level,package,message})
            }
         )
         let data=await responce.json()
         console.log(data)
        
         next()
       }catch(err){
            console.log(err)
       }
};
module.exports =Router;