import { useEffect, useState, React } from 'react';
import axios from 'axios';

function Student() {

    // const API = "https://jsonplaceholder.typicode.com/users";
    const API = 'http://localhost:8081/books'

    // const [users, setUsers] = useState([]);

    // useEffect(() => {
    //     fetchUsers();
    // }, []);

    // const fetchUsers = async () => {
    //     const response = await axios.get(API);
    //     setUsers(response.data);
    // };

    // Array to store students data
    const [students, setStudents] = useState([]);

    // Form input states
    const [name, setName] = useState("");
    const [course, setCourse] = useState("");
    const [marks, setMarks] = useState("");
    const [editId, seEditId] = useState(null);

    const saveStudent = (e) => {
        e.preventDefault();

        if(!name || !course || !marks) {
            alert("Please fill all the fields")
            return;
        }

        const student = {
            id : editId || Date.now(),      // key prop
            // id : students.length + 1,
            name : name,
            course : course,
            marks : marks
        };

        if(editId == null) {
            // Create new student
            // Add new Student to the students array
            setStudents([...students, student])
        }
        else {
            // Update existing student
            setStudents(students.map((s) => s.id === editId ? student : s))
            seEditId(null)   // Reset editId after updating student
        }

        // Make input fields empty after adding student
        setName("");
        setCourse("");
        setMarks("");
    }

    const editStudent = (students) => {
        seEditId(students.id)

        // Fill form with existing data of the student to be edited
        setName(students.name);
        setCourse(students.course);
        setMarks(students.marks);
        // alert("Do you want to edit this student?")
    }

    const deleteStudent = (id) => {
        // Keep all students except the one to be deleted
        setStudents(students.filter((student) => student.id !== id))
        // alert("Do you want to delete this student?")
    }


    return (
        <>
        <h1>Student Management System</h1>
        <form>
            <input type="text" placeholder='Enter Name' 
            value={name} onChange={(e) => setName(e.target.value)} required/>
            <input type="text" placeholder='Enter Email' 
            value={course} onChange={(e) => setCourse(e.target.value)} required/>
            <input type="number" placeholder='Enter Marks' 
            value={marks} onChange={(e) => setMarks(e.target.value)} required/>
            <button onClick={saveStudent}>{editId === null ? "AddStudent" : "UpdateStudent"}</button>
        </form>

        <hr />

        <h2>Students List</h2>

        <table className="table table-bordered table-hover table-striped shadow">
          <thead className="table-dark">
            <tr>
                <th scope="col">ID</th>
                <th scope="col">Name</th>
                <th scope="col">Course</th>
                <th scope="col">Marks</th>
                <th scope="col">Action</th>
            </tr>
          </thead>

          <tbody>
            {students.map((student) => {
                return (
                    <tr key={student.id}>
                        <td>{student.id}</td>
                        <td>{student.name}</td>
                        <td>{student.course}</td>
                        <td>{student.marks}</td>
                        <td><button onClick={() => editStudent(student)}>Edit</button> <button onClick={() => deleteStudent(student.id)}>Delete</button></td>
                    </tr>
                )
            })}
          </tbody>
        </table>

        </>
    )
}
export default Student;
