const express = require('express');

function createStudentRouter() {
  const router = express.Router();
  // Students are kept in memory until the server restarts.
  const students = [
    { id: 1, name: 'Abebe Kebede', department: 'Software Engineering', year: 3 },
    { id: 2, name: 'Sara Tadesse', department: 'Computer Science', year: 2 }
  ];
  let nextId = 3;

  function findStudent(id) {
    if (!/^[1-9]\d*$/.test(id)) return undefined;
    return students.find(student => student.id === Number(id));
  }

  function validText(value) {
    return typeof value === 'string' && value.trim().length > 0;
  }

  function validYear(value) {
    return Number.isSafeInteger(value) && value > 0;
  }

  // CREATE
  router.post('/', (req, res) => {
    const { name, department, year } = req.body || {};
    if (!validText(name) || !validText(department) || !validYear(year)) {
      return res.status(400).json({ error: 'Provide a name, department, and positive integer year.' });
    }
    const newStudent = { id: nextId++, name: name.trim(), department: department.trim(), year };
    students.push(newStudent);
    return res.status(201).json(newStudent);
  });

  // READ ALL
  router.get('/', (_req, res) => res.status(200).json(students));

  // READ ONE
  router.get('/:id', (req, res) => {
    const student = findStudent(req.params.id);
    return student ? res.status(200).json(student) : res.status(404).json({ error: 'Student not found' });
  });

  // UPDATE selected fields
  router.put('/:id', (req, res) => {
    const student = findStudent(req.params.id);
    if (!student) return res.status(404).json({ error: 'Student not found' });
    const { name, department, year } = req.body || {};
    if ((name === undefined && department === undefined && year === undefined) ||
        (name !== undefined && !validText(name)) ||
        (department !== undefined && !validText(department)) ||
        (year !== undefined && !validYear(year))) {
      return res.status(400).json({ error: 'Provide valid name, department, or positive integer year.' });
    }
    if (name !== undefined) student.name = name.trim();
    if (department !== undefined) student.department = department.trim();
    if (year !== undefined) student.year = year;
    return res.status(200).json(student);
  });

  // DELETE
  router.delete('/:id', (req, res) => {
    const student = findStudent(req.params.id);
    if (!student) return res.status(404).json({ error: 'Student not found' });
    students.splice(students.indexOf(student), 1);
    return res.status(200).json({ message: 'Student deleted successfully', student });
  });

  return router;
}

module.exports = createStudentRouter;
