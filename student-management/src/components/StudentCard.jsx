function StudentCard({ student, onSelect }) {
  return (
    <div className="card">
      <h3>{student.name}</h3>
      <p>Register No: {student.regNo}</p>
      <p>Department: {student.department}</p>

      <button onClick={() => onSelect(student)}>
        View Details
      </button>
    </div>
  );
}

export default StudentCard;