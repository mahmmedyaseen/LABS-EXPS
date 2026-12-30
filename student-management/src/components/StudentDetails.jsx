function StudentDetails({ student }) {
  return (
    <div>
      <h2>{student.name}</h2>
      <p>Register Number: {student.regNo}</p>
      <p>Department: {student.department}</p>
      <p>CGPA: {student.cgpa}</p>
      <p>Status: {student.status}</p>
    </div>
  );
}

export default StudentDetails;