import StudentCard from "./StudentCard";

function StudentList({ students, onSelect }) {
  return (
    <div className="student-list">
      {students.map((student) => (
        <StudentCard
          key={student.regNo}
          student={student}
          onSelect={onSelect}
        />
      ))}
    </div>
  );
}

export default StudentList;