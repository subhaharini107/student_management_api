const express=require('express')

const app=express();

const student=[
  {
    "id": 1,
    "name": "Subha",
    "department": "CSE",
    "age": 22
  },
  {
    "id": 2,
    "name": "Harish",
    "department": "EEE",
    "age": 25
  },
  {
    "id": 3,
    "name": "Bava",
    "department": "Civil",
    "age": 21
  }
]

app.get('/student',(req,res)=>{
    res.send(student);
})


app.listen(3000,()=>{
    console.log(`Server running on http://localhost:3000`)
})