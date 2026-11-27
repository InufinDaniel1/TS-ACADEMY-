import express from "express";

const app = express();
const PORT = 5000;
app.use(express.json());

const students = [];

//get all student profile
app.get("/students", (req, res) => {
  res.json(students);
});

//set new student profile
app.post("/createProfile", (req, res) => {
  const { name, age, Class, grade } = req.body;

  const newProfile = {
    id: Date.now(),
    name,
    age,
    Class,
    grade,
  };

  students.push(newProfile);
  res.status(201).json(students);
});

//get one student profile
app.get("/student/:id", (req, res) => {
  const ID = req.params.id;
  const singleStudent = students.find((student) => Number(ID) === student.id);

  if (!singleStudent) {
    return res.status(404).send("result not found");
  }
  res.status(200).json(singleStudent);
});

//update one student profile
app.put("/student/:id", (req, res) => {
  const ID = req.params.id;
  const { name, age, grade } = req.body;
  let singleStudent = students.find((student) => Number(ID) === student.id);

  if (!singleStudent) {
    return res.status(404).send("result not found");
  }

  singleStudent.name = name;
  singleStudent.age = age;
  singleStudent.grade = grade;

  res.status(200).json(singleStudent);
});

//delete student profile
app.delete("/student/:id", (req, res) => {
  const id = req.params.id;
  const singleStudent = students.find((student) => Number(id) === student.id);

  if (!singleStudent) {
    return res.status(404).send("result not found");
  }

  let newStudents = students.filter(
    (student) => singleStudent.id !== student.id,
  );

  students = newStudents;
  res.status(200).json(students);
});

app.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`);
});
