const express=require('express')

const app=express();

app.use(express.json())

const Student=[
  {
    "id": 1,
    "name": "Subha",
    "dept": "CSE",
    "age": 22
  },
  {
    "id": 2,
    "name": "Harish",
    "dept": "EEE",
    "age": 25
  },
  {
    "id": 3,
    "name": "Bava",
    "dept": "Civil",
    "age": 21
  },
  { 
    "id":4,
    "name": "Nithiya", 
    "dept": "CSE" , 
    "age":22 }
]

app.get('/student',(req,res)=>{
    res.send(Student);
})

app.get('/student/:studId',(req,res)=>{
    let stud=Student.find(student=>student.id===Number(req.params.studId));
    if(!stud){
       return res.status(404).send("Student Not Found");
    } 
    res.send(stud)
})

app.post('/student',(req,res)=>{
    const student={
        "id": Student.length>0 ? Student[Student.length-1].id +1 : 1,
        "name":req.body.name,
        "dept":req.body.dept,
        "age":req.body.age
    }
    Student.push(student);
    res.status(202).send(Student);
})

app.put('/student/:studId',(req,res)=>{
    let stud=Student.findIndex(student=>student.id===Number(req.params.studId));
    if(stud===-1){
       return res.status(404).send("Student Not Found");
    }
     Student[stud]={
         "id":Student[stud].id,
         "name":req.body.name,
        "dept":req.body.dept,
        "age":req.body.age
     }//if any feild not updated it makes as undefined
     res.send(Student[stud])
})

app.patch('/student/:studId',(req,res)=>{
    let stud=Student.findIndex(student=>student.id===Number(req.params.studId));
    if(stud===-1){
       return res.status(404).send("Student Not Found");
    }
     Student[stud]={
        ...Student[stud],//unpack all the field
        ...req.body, // unpack all the needed update
        id:Student[stud].id
     }
     res.send(Student[stud])
})
app.delete('/student/:id',(req,res)=>{
    const stud=Student.findIndex(student=>student.id===Number(req.params.studId));
    if(stud===-1){
        return res.status(404).send("Student not found");
    }
    const deleteStud=Student.splice(stud,1);
    res.send("Deleted Successfully")
    res.send(Student)
})

app.listen(3000,()=>{
    console.log(`Server running on http://localhost:3000`)
})