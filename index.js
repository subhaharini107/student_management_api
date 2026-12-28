const express=require('express')

const app=express();

app.use(express.json())

const Student=[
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
    res.send(Student);
})

app.get('/student/:studId',(req,res)=>{
    let stud=Student.find(student=>student.id==req.params.studId);
    if(!stud){
       return res.status(404).send("Student Not Found");
    } 
    res.send(stud)
})

app.post('/student',(req,res)=>{
    const student={
        "id":Student.length+1,
        "name":req.body.name,
        "dept":req.body.dept,
        "age":req.body.age
    }
    Student.push(student);
    res.send(Student);
})

app.put('/student/:studId')


app.listen(3000,()=>{
    console.log(`Server running on http://localhost:3000`)
})