

const express= require('express')
const app= express();


app.get("/",(req,res)=>{
    res.send(' home page')
})
app.get("/student",(req,res)=>{
    res.send(' login page')
})
app.post("/student",(req,res)=>
{
    res.send(' register page')
})
app.put("/student",(req,res)=>
{
    res.send(' update page')
})
app.delete("/student",(req,res)=>
{
    res.send(' delete page')
})


app.listen(3000)
