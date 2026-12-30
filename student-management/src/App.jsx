import { useState } from "react";
import Header from "./components/Header";
import StudentList from "./components/StudentList";
import StudentDetails from "./components/StudentDetails";
import Modal from "./components/Modal";
import "./App.css";

function App() {
  const students = [
    {
      name: "Rahul",
      regNo: "101",
      department: "CSE",
      cgpa: 8.7,
      status: "Active"
    },
    {
      name: "Priya",
      regNo: "102",
      department: "ECE",
      cgpa: 9.1,
      status: "Active"
    },
    {
      name: "Arjun",
      regNo: "103",
      department: "IT",
      cgpa: 7.8,
      status: "Active"
    }
  ];

  const [selectedStudent, setSelectedStudent] = useState(null);
  const [isOpen, setIsOpen] = useState(false);

  function handleSelect(student) {
    setSelectedStudent(student);
    setIsOpen(true);
  }

  function handleClose() {
    setIsOpen(false);
    setSelectedStudent(null);
  }

  return (
    <div>
      <Header />

      <StudentList
        students={students}
        onSelect={handleSelect}
      />

      <Modal open={isOpen} onClose={handleClose}>
        {selectedStudent && (
          <StudentDetails student={selectedStudent} />
        )}
      </Modal>
    </div>
  );
}

export default App;