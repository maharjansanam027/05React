import { useState } from "react";

function App() {
  // Your states here
  const [student, setStudent] = useState("");
  const [marks, setMarks] = useState("");
  const [students, setStudents] = useState([]);

  // Your addStudent function here

  function addStudent(e) {
    e.preventDefault();
    const details = {
      name:student,
      marks:marks
    }
    setStudents([...students, details]);
    setStudent("")
    setMarks("")
  }

  return (
    <div>
      <h1>Student Management</h1>

      {/* Your inputs and button */}
      <form onSubmit={addStudent}>
        <label>Student Name</label>
        <input
          type="text"
          placeholder="Enter student name"
          value={student}
          onChange={(e) => setStudent(e.target.value)}
        />

        <label>Student Marks</label>
        <input
          type="text"
          placeholder="Enter Marks"
          value={marks}
          onChange={(e) => setMarks(Number(e.target.value))}
        />

        <button>Add Student</button>
      </form>

      {/* Display students here */}

      <div className="display">
        <h2>Student list</h2>

        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Marks</th>
            </tr>
          </thead>
          <tbody>
            {students.map((student,index) => (
              <tr key={index}>
                <td>{student.name}</td>
                <td>{student.marks}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default App;
