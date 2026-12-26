const express = require('express');
const router = express.Router();


let students = [
  { id: 1, name: 'Abebe Kebede', department: 'Software Engineering', year: 3 },
  { id: 2, name: 'Sara Tadesse', department: 'Computer Science', year: 2 }
];
let nextId = 3;

// 1. CREATE: 
router.post('/', (req, res) => {
  const { name, department, year } = req.body;

  if (!name || !department || !year) {
    return res.status(400).json({ 
      error: 'Please provide name, department, and year.' 
    });
  }

  const newStudent = {
    id: nextId++,
    name,
    department,
    year
  };

  students.push(newStudent);
  res.status(201).json(newStudent);
});

// 2. READ ALL
router.get('/', (req, res) => {
  res.status(200).json(students);
});

// 3. READ ONE
router.get('/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const student = students.find(s => s.id === id);

  if (!student) {
    return res.status(404).json({ error: 'Student not found' });
  }

  res.status(200).json(student);
});

// 4. UPDATE
router.put('/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const student = students.find(s => s.id === id);

  if (!student) {
    return res.status(404).json({ error: 'Student not found' });
  }

  const { name, department, year } = req.body;

  if (name) student.name = name;
  if (department) student.department = department;
  if (year) student.year = year;

  res.status(200).json(student);
});

// 5. DELETE
router.delete('/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const index = students.findIndex(s => s.id === id);

  if (index === -1) {
    return res.status(404).json({ error: 'Student not found' });
  }

  const deletedStudent = students.splice(index, 1);
  res.status(200).json({ 
    message: 'Student deleted successfully', 
    student: deletedStudent[0] 
  });
});

module.exports = router;
