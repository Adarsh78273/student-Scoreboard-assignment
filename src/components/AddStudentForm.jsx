import { useState } from 'react';

function AddStudentForm({ onAddStudent }) {
  const [name, setName] = useState('');
  const [score, setScore] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (name.trim() && score !== '') {
      onAddStudent(name.trim(), score);
      setName('');
      setScore('');
    }
  };

  return (
    <form className="add-form" onSubmit={handleSubmit}>
      <h2>Add New Student</h2>
      <div className="form-group">
        <input
          type="text"
          placeholder="Student Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
        <input
          type="number"
          placeholder="Score (0-100)"
          value={score}
          onChange={(e) => setScore(e.target.value)}
          min="0"
          max="100"
          required
        />
        <button type="submit">Add Student</button>
      </div>
    </form>
  );
}

export default AddStudentForm;