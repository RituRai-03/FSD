const express=require('express');
const mongoose=require('mongoose');
const app=express();

app.use(express.urlencoded({extended:true}));

mongoose.connect("mongodb://localhost:27017/studentDB")
.then(()=>{
    console.log("Connected to MongoDB");
})
.catch((err)=>{
    console.log("Error connecting to MongoDB:", err);
});
const studentSchema=new mongoose.Schema({
    name:String,
    age:Number,
    grade:String
});

//Create student model

const student=mongoose.model("Student",studentSchema);

const path=require('path');
app.get('/',(req,res)=>{
    res.sendFile(path.join(__dirname,'index.html'));
});

app.post('/add-student',(req,res)=>{
    const newStudent=new student({
        name:req.body.name,
        age:req.body.age,
        grade:req.body.grade
    });
    newStudent.save();
    res.send("Student added successfully");
});

app.listen(3000,()=>{
    console.log("Server is running on port 3000");
});