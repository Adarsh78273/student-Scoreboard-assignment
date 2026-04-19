import { useState } from 'react';
import Header from './components/Header';
import StudentTable from './components/StudentTable';
import AddStudentForm from './components/AddStudentForm';
import './App.css';

function App() {
  const [students, setStudents] = useState([
    { id: 1, name: 'Aarav Sharma', score: 85 },
    { id: 2, name: 'Priya Patel', score: 42 },
    { id: 3, name: 'Rohan Gupta', score: 35 },
    { id: 4, name: 'Sneha Reddy', score: 78 },
  ]);

  const addStudent = (name, score) => {
    setStudents([
      ...students,
      { id: Date.now(), name, score: parseInt(score) },
    ]);
  };

  const updateScore = (id, newScore) => {
    setStudents(
      students.map((student) =>
        student.id === id ? { ...student, score: parseInt(newScore) } : student
      )
    );
  };

  return (
    <div className="app">
      <Header />
      <AddStudentForm onAddStudent={addStudent} />
      <StudentTable students={students} onUpdateScore={updateScore} />
    </div>
  );
}

export default App;