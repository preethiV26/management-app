
import { useState } from 'react';
import './App.css';

function App() {
  const [students, setStudents] = useState(() => {
    return JSON.parse(localStorage.getItem('students') || '[]');
  });

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [course, setCourse] = useState('');
  const [search, setSearch] = useState('');
  const [editId, setEditId] = useState(null);

  const saveStudents = (data) => {
    setStudents(data);
    localStorage.setItem('students', JSON.stringify(data));
  };

  const addStudent = (e) => {
    e.preventDefault();

    if (editId !== null) {
      const updated = students.map((student) =>
        student.id === editId
          ? { ...student, name, email, course }
          : student
      );
      saveStudents(updated);
      setEditId(null);
    } else {
      const newStudent = {
        id: Date.now(),
        name,
        email,
        course
      };
      saveStudents([...students, newStudent]);
    }

    setName('');
    setEmail('');
    setCourse('');
  };

  const editStudent = (student) => {
    setName(student.name);
    setEmail(student.email);
    setCourse(student.course);
    setEditId(student.id);
    document.getElementById('registration')?.scrollIntoView({
      behavior: 'smooth'
    });
  };

  const deleteStudent = (id) => {
    if (window.confirm('Delete this student?')) {
      saveStudents(students.filter((student) => student.id !== id));
    }
  };

  const filteredStudents = students.filter((student) =>
    student.name.toLowerCase().includes(search.toLowerCase())
  );

  const courses = new Set(students.map((s) => s.course)).size;

  return (
    <div className="app">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-icon">S</div>
          <div>
            <h2>Student Hub</h2>
            <small>MANAGEMENT PORTAL</small>
          </div>
        </div>

        <p className="menu-label">MAIN MENU</p>
        <a className="menu-item active" href="#dashboard">▦ Dashboard</a>
        <a className="menu-item" href="#directory">♙ Students</a>
        <a className="menu-item" href="#registration">＋ Registration</a>

        <div className="sidebar-bottom">
          <div className="admin-card">
            <div className="avatar">A</div>
            <div>
              <strong>Administrator</strong>
              <small>Admin account</small>
            </div>
          </div>
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <div>
            <p className="eyebrow">OVERVIEW</p>
            <h1>Dashboard</h1>
          </div>
          <div className="profile">
            <span className="profile-dot"></span>
            Admin Panel
          </div>
        </header>

        <section className="welcome" id="dashboard">
          <div>
            <span className="welcome-tag">STUDENT MANAGEMENT SYSTEM</span>
            <h2>Welcome back!</h2>
            <p>Everything you need to manage your students, all in one place.</p>
            <a href="#registration" className="welcome-button">
              + Add New Student
            </a>
          </div>
          <div className="welcome-art">✦</div>
        </section>

        <section className="stats">
          <div className="stat-card orange-card">
            <div className="stat-top">
              <span>Total Students</span>
              <span className="stat-icon">♙</span>
            </div>
            <h2>{students.length}</h2>
            <p>Registered students</p>
          </div>

          <div className="stat-card peach-card">
            <div className="stat-top">
              <span>Available Courses</span>
              <span className="stat-icon">▤</span>
            </div>
            <h2>{courses}</h2>
            <p>Courses selected</p>
          </div>

          <div className="stat-card cream-card">
            <div className="stat-top">
              <span>Active Records</span>
              <span className="stat-icon">✓</span>
            </div>
            <h2>{students.length}</h2>
            <p>Student profiles</p>
          </div>
        </section>

        <section className="panel registration-panel" id="registration">
          <div className="section-heading">
            <div>
              <p className="eyebrow">STUDENT DETAILS</p>
              <h2>{editId !== null ? 'Edit Student' : 'Register a Student'}</h2>
            </div>
            <span className="section-number">01</span>
          </div>

          <form onSubmit={addStudent}>
            <div className="form-field">
              <label>Full Name</label>
              <input
                type="text"
                placeholder="Enter student name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>

            <div className="form-field">
              <label>Email Address</label>
              <input
                type="email"
                placeholder="Enter email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="form-field">
              <label>Select Course</label>
              <select
                value={course}
                onChange={(e) => setCourse(e.target.value)}
                required
              >
                <option value="">Choose a course</option>
                <option value="B.Tech AIDS">B.Tech AIDS</option>
                <option value="B.Tech CSE">B.Tech CSE</option>
                <option value="B.Tech ECE">B.Tech ECE</option>
              </select>
            </div>

            <div className="form-actions">
              <button type="submit" className="primary-button">
                {editId !== null ? 'Update Student →' : 'Register Student →'}
              </button>
              {editId !== null && (
                <button
                  type="button"
                  className="cancel-button"
                  onClick={() => {
                    setEditId(null);
                    setName('');
                    setEmail('');
                    setCourse('');
                  }}
                >
                  Cancel
                </button>
              )}
            </div>
          </form>
        </section>

        <section className="panel directory-panel" id="directory">
          <div className="section-heading directory-heading">
            <div>
              <p className="eyebrow">STUDENT DATABASE</p>
              <h2>Student Directory</h2>
            </div>
            <span className="record-count">{students.length} Records</span>
          </div>

          <input
            className="search-box"
            type="text"
            placeholder="⌕   Search students by name..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>STUDENT</th>
                  <th>EMAIL ADDRESS</th>
                  <th>COURSE</th>
                  <th>ACTIONS</th>
                </tr>
              </thead>
              <tbody>
                {filteredStudents.map((student) => (
                  <tr key={student.id}>
                    <td>
                      <div className="student-name">
                        <span className="student-avatar">
                          {student.name.charAt(0).toUpperCase()}
                        </span>
                        <strong>{student.name}</strong>
                      </div>
                    </td>
                    <td>{student.email}</td>
                    <td><span className="course-badge">{student.course}</span></td>
                    <td>
                      <button className="edit-button" onClick={() => editStudent(student)}>Edit</button>
                      <button className="delete-button" onClick={() => deleteStudent(student.id)}>Delete</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {filteredStudents.length === 0 && (
            <div className="empty-state">
              <div>♙</div>
              <h3>No students found</h3>
              <p>Register a student to see their details here.</p>
            </div>
          )}
        </section>

        <footer>STUDENT HUB · Student Management Portal</footer>
      </main>
    </div>
  );
}

export default App;
