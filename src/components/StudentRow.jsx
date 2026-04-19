function StudentRow({ student, onUpdateScore }) {
  const isPass = student.score >= 40;

  return (
    <tr className="student-row">
      <td>{student.name}</td>
      <td className="score-cell">{student.score}</td>
      <td>
        <span className={`status ${isPass ? 'pass' : 'fail'}`}>
          {isPass ? 'Pass' : 'Fail'}
        </span>
      </td>
      <td>
        <input
          type="number"
          className="score-input"
          value={student.score}
          onChange={(e) => onUpdateScore(student.id, e.target.value)}
          min="0"
          max="100"
        />
      </td>
    </tr>
  );
}

export default StudentRow;
