import React, { useState } from 'react';

const initialStudents = [
  { id: 1, name: 'Ashish', course: 'B.Tech CSE' },
  { id: 2, name: 'Ravi', course: 'B.Tech ECE' },
  { id: 3, name: 'Priya', course: 'B.Tech IT' },
  { id: 4, name: 'Sneha', course: 'B.Tech EEE' },
  { id: 5, name: 'Kiran', course: 'B.Tech MECH' },
];

function StudentManager() {
  const [students, setStudents] = useState(initialStudents);
  const [newStudent, setNewStudent] = useState({ id: '', name: '', course: '' });

  const handleChange = (e) => {
    setNewStudent({ ...newStudent, [e.target.name]: e.target.value });
  };

  const handleAdd = () => {
    if (!newStudent.id || !newStudent.name || !newStudent.course) {
      alert('Please fill all fields!');
      return;
    }
    setStudents([...students, newStudent]);
    setNewStudent({ id: '', name: '', course: '' });
  };

  const handleDelete = (id) => {
    setStudents(students.filter((s) => s.id !== id));
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Student Manager</h1>

      {/* Input Form */}
      <div style={styles.form}>
        <input
          style={styles.input}
          type="text"
          name="id"
          placeholder="Student ID"
          value={newStudent.id}
          onChange={handleChange}
        />
        <input
          style={styles.input}
          type="text"
          name="name"
          placeholder="Student Name"
          value={newStudent.name}
          onChange={handleChange}
        />
        <input
          style={styles.input}
          type="text"
          name="course"
          placeholder="Course"
          value={newStudent.course}
          onChange={handleChange}
        />
        <button style={styles.addBtn} onClick={handleAdd}>
          Add Student
        </button>
      </div>

      {/* Student List */}
      {students.length === 0 ? (
        <p style={styles.empty}>No students available</p>
      ) : (
        <table style={styles.table}>
          <thead>
            <tr style={styles.tableHeader}>
              <th style={styles.th}>ID</th>
              <th style={styles.th}>Name</th>
              <th style={styles.th}>Course</th>
              <th style={styles.th}>Action</th>
            </tr>
          </thead>
          <tbody>
            {students.map((s) => (
              <tr key={s.id} style={styles.tableRow}>
                <td style={styles.td}>{s.id}</td>
                <td style={styles.td}>{s.name}</td>
                <td style={styles.td}>{s.course}</td>
                <td style={styles.td}>
                  <button
                    style={styles.deleteBtn}
                    onClick={() => handleDelete(s.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

const styles = {
  container: {
    maxWidth: '800px',
    margin: '30px auto',
    fontFamily: 'Arial, sans-serif',
    padding: '20px',
    backgroundColor: '#f9f9f9',
    borderRadius: '10px',
    boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
  },
  title: {
    textAlign: 'center',
    color: '#003087',
    marginBottom: '20px',
  },
  form: {
    display: 'flex',
    gap: '10px',
    marginBottom: '20px',
    flexWrap: 'wrap',
  },
  input: {
    padding: '8px 12px',
    borderRadius: '5px',
    border: '1px solid #ccc',
    fontSize: '14px',
    flex: 1,
  },
  addBtn: {
    padding: '8px 20px',
    backgroundColor: '#003087',
    color: 'white',
    border: 'none',
    borderRadius: '5px',
    cursor: 'pointer',
    fontSize: '14px',
  },
  table: {
    width: '100%',
    borderCollapse: 'collapse',
  },
  tableHeader: {
    backgroundColor: '#003087',
    color: 'white',
  },
  th: {
    padding: '10px',
    textAlign: 'left',
    color: 'white',
  },
  tableRow: {
    borderBottom: '1px solid #ddd',
    backgroundColor: 'white',
  },
  td: {
    padding: '10px',
  },
  deleteBtn: {
    padding: '5px 12px',
    backgroundColor: '#C0001A',
    color: 'white',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
  },
  empty: {
    textAlign: 'center',
    color: '#888',
    fontSize: '16px',
    marginTop: '20px',
  },
};

export default StudentManager;