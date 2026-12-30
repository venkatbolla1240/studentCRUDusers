import React, { useEffect, useState } from "react";
import { getStudents, addStudent, updateStudent, deleteStudent, login } from "./services/studentService";
import "./App.css";

const emptyStudent = { studentId: "", name: "", email: "", course: "", age: "", city: "" };

function App() {
    const [user, setUser] = useState(() => {
        try { return JSON.parse(localStorage.getItem("studentCrudUser")) || null; }
        catch { return null; }
    });
    const [loginForm, setLoginForm] = useState({ email: "", password: "" });
    const [loginError, setLoginError] = useState("");
    const [students, setStudents] = useState([]);
    const [student, setStudent] = useState(emptyStudent);
    const [editId, setEditId] = useState(null);
    const [message, setMessage] = useState("");
    const isAdmin = user?.role === "admin";

    const loadStudents = async () => {
        try { setStudents(await getStudents()); }
        catch (error) {
            if (error.response?.status === 401) logout();
            else setMessage(error.response?.data?.message || "Unable to load students");
        }
    };

    useEffect(() => { if (user) loadStudents(); }, [user]);

    const handleLogin = async (e) => {
        e.preventDefault();
        setLoginError("");
        try {
            const result = await login(loginForm.email, loginForm.password);
            localStorage.setItem("studentCrudToken", result.token);
            localStorage.setItem("studentCrudUser", JSON.stringify(result.user));
            setUser(result.user);
            setLoginForm({ email: "", password: "" });
        } catch (error) {
            setLoginError(error.response?.data?.message || "Unable to log in. Check the backend configuration.");
        }
    };

    const logout = () => {
        localStorage.removeItem("studentCrudToken");
        localStorage.removeItem("studentCrudUser");
        setUser(null);
        setStudents([]);
        setStudent(emptyStudent);
        setEditId(null);
        setMessage("");
    };

    const handleChange = (e) => setStudent({ ...student, [e.target.name]: e.target.value });
    const clearForm = () => { setStudent(emptyStudent); setEditId(null); };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const studentData = { ...student, age: Number(student.age) };
            if (editId) {
                if (!isAdmin) return;
                await updateStudent(editId, studentData);
                setMessage("Student Updated Successfully");
            } else {
                await addStudent(studentData);
                setMessage("Student Added Successfully");
            }
            clearForm();
            await loadStudents();
        } catch (error) {
            setMessage(error.response?.data?.message || "Operation Failed");
        }
    };

    const handleEdit = (s) => {
        if (!isAdmin) return;
        setStudent({ studentId: s.studentId, name: s.name, email: s.email, course: s.course, age: s.age, city: s.city });
        setEditId(s._id);
        setMessage("");
    };

    const handleDelete = async (id) => {
        if (!isAdmin || !window.confirm("Are you sure you want to delete?")) return;
        try {
            await deleteStudent(id);
            setMessage("Student Deleted Successfully");
            await loadStudents();
        } catch (error) {
            setMessage(error.response?.data?.message || "Delete Failed");
        }
    };

    if (!user) {
        return (
            <div className="container login-container">
                <h1>Student Management System</h1>
                <h2>Login</h2>
                {loginError && <p className="message error-message">{loginError}</p>}
                <form className="login-form" onSubmit={handleLogin}>
                    <input type="email" placeholder="Email Address" value={loginForm.email} onChange={(e) => setLoginForm({ ...loginForm, email: e.target.value })} required />
                    <input type="password" placeholder="Password" value={loginForm.password} onChange={(e) => setLoginForm({ ...loginForm, password: e.target.value })} required />
                    <button type="submit">Login</button>
                </form>
            </div>
        );
    }

    return (
        <div className="container">
            <div className="top-bar">
                <div><span className="welcome">Welcome, {user.username}</span><span className={`role-label ${isAdmin ? "admin-role" : "user-role"}`}>{isAdmin ? "ADMIN" : "USER"}</span></div>
                <button type="button" className="logout" onClick={logout}>Logout</button>
            </div>
            <h1>Student Management System</h1>
            <h2>{editId ? "Update Student" : "Add New Student"}</h2>
            {message && <p className="message">{message}</p>}
            <form onSubmit={handleSubmit}>
                <input type="text" name="studentId" placeholder="Student ID" value={student.studentId} onChange={handleChange} required />
                <input type="text" name="name" placeholder="Student Name" value={student.name} onChange={handleChange} required />
                <input type="email" name="email" placeholder="Email Address" value={student.email} onChange={handleChange} required />
                <input type="text" name="course" placeholder="Course" value={student.course} onChange={handleChange} required />
                <input type="number" name="age" placeholder="Age" value={student.age} onChange={handleChange} min="1" required />
                <input type="text" name="city" placeholder="City" value={student.city} onChange={handleChange} required />
                <button type="submit">{editId ? "Update Student" : "Add Student"}</button>
                <button type="button" className="clear" onClick={clearForm}>Clear</button>
            </form>
            <h2>Student Details</h2>
            <table>
                <thead><tr>
                    <th>Student ID</th><th>Name</th><th>Email</th><th>Course</th><th>Age</th><th>City</th>
                    {isAdmin && <th>Actions</th>}
                </tr></thead>
                <tbody>
                    {students.length === 0 ? <tr><td colSpan={isAdmin ? 7 : 6}>No Students Found</td></tr> : students.map((s) => (
                        <tr key={s._id}>
                            <td>{s.studentId}</td><td>{s.name}</td><td>{s.email}</td><td>{s.course}</td><td>{s.age}</td><td>{s.city}</td>
                            {isAdmin && <td>
                                <button type="button" onClick={() => handleEdit(s)} className="edit">Edit</button>
                                <button type="button" onClick={() => handleDelete(s._id)} className="delete">Delete</button>
                            </td>}
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default App;
