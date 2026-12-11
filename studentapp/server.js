import express from 'express';
import mongoose from 'mongoose';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

app.use(express.urlencoded({ extended: true }));

mongoose
  .connect('mongodb://localhost:27017/studentDB')
  .then(() => {
    console.log('Connected to MongoDB');
  })
  .catch((err) => {
    console.log('Error connecting to MongoDB:', err);
  });

const studentSchema = new mongoose.Schema({
  name: String,
  age: Number,
  grade: String,
});

const Student = mongoose.model('Student', studentSchema);

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

app.post('/add-student', async (req, res) => {
  try {
    const newStudent = new Student({
      name: req.body.name,
      age: req.body.age,
      grade: req.body.grade,
    });
    await newStudent.save();
    res.send('Student added successfully');
  } catch (err) {
    console.error('Error saving student:', err);
    res.status(500).send('Failed to add student');
  }
});

app.listen(3000, () => {
  console.log('Server is running on port 3000');
});