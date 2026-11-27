
import React, { useState } from "react";

export default function App() {
  // AUTHENTICATION
  const [page, setPage] = useState("login");
  const [user, setUser] = useState(null);
  const [users, setUsers] = useState([]);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [role, setRole] = useState("Teacher");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  // FORGOT PASSWORD
  const [resetEmail, setResetEmail] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmNewPassword, setConfirmNewPassword] = useState("");
  const [message, setMessage] = useState("");

  // DASHBOARD
  const [section, setSection] = useState("Dashboard");

  // STUDENTS
  const [students, setStudents] = useState([]);
  const [studentName, setStudentName] = useState("");
  const [studentClass, setStudentClass] = useState("P1");
  const [search, setSearch] = useState("");

  const menu = [
    "Dashboard",
    "Students",
    "Teachers",
    "Classes",
    "Attendance",
    "Examinations",
    "Results",
    "School Fees",
    "Parents",
    "Reports",
    "Settings"
  ];

  // REGISTRATION
  function register(e) {
    e.preventDefault();
    setMessage("");

    if (password.length < 6) {
      setMessage("Password must contain at least 6 characters.");
      return;
    }

    if (password !== confirmPassword) {
      setMessage("Passwords do not match.");
      return;
    }

    if (users.some(u => u.email.toLowerCase() === email.toLowerCase())) {
      setMessage("This email is already registered.");
      return;
    }

    const newUser = {
      id: Date.now(),
      name,
      email: email.toLowerCase(),
      phone,
      role,
      password
    };

    setUsers([...users, newUser]);

    setName("");
    setPhone("");
    setPassword("");
    setConfirmPassword("");
    setMessage("Account created successfully. Please login.");
    setPage("login");
  }

  // LOGIN
  function login(e) {
    e.preventDefault();
    setMessage("");

    const account = users.find(
      u =>
        u.email === email.toLowerCase() &&
        u.password === password
    );

    if (!account) {
      setMessage("Incorrect email or password.");
      return;
    }

    setUser(account);
    setSection("Dashboard");
    setPassword("");
  }

  // FORGOT PASSWORD
  function resetPassword(e) {
    e.preventDefault();
    setMessage("");

    const account = users.find(
      u => u.email === resetEmail.toLowerCase()
    );

    if (!account) {
      setMessage("Email account not found.");
      return;
    }

    if (newPassword.length < 6) {
      setMessage("Password must contain at least 6 characters.");
      return;
    }

    if (newPassword !== confirmNewPassword) {
      setMessage("New passwords do not match.");
      return;
    }

    setUsers(users.map(u =>
      u.id === account.id
        ? { ...u, password: newPassword }
        : u
    ));

    setEmail(resetEmail.toLowerCase());
    setPassword("");
    setResetEmail("");
    setNewPassword("");
    setConfirmNewPassword("");

    setMessage("Password changed successfully. Please login.");
    setPage("login");
  }

  // LOGOUT
  function logout() {
    setUser(null);
    setEmail("");
    setPassword("");
    setMessage("");
    setPage("login");
  }

  // ADD STUDENT
  function addStudent(e) {
    e.preventDefault();

    if (!studentName.trim()) return;

    setStudents([
      ...students,
      {
        id: Date.now(),
        name: studentName,
        class: studentClass
      }
    ]);

    setStudentName("");
  }

  function deleteStudent(id) {
    if (window.confirm("Are you sure you want to delete this student?")) {
      setStudents(students.filter(s => s.id !== id));
    }
  }

  const filteredStudents = students.filter(s =>
    s.name.toLowerCase().includes(search.toLowerCase())
  );

  // DASHBOARD CARD
  const card = (title, number, icon) => (
    <div className="stat">
      <span className="stat-icon">{icon}</span>
      <p>{title}</p>
      <h2>{number}</h2>
    </div>
  );

  return (
    <div className="system">

      <style>{`
        * {
          box-sizing: border-box;
        }

        body {
          margin: 0;
          font-family: Arial, sans-serif;
          background: #f2f5fa;
        }

        button, input, select {
          font-family: inherit;
        }

        .auth {
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 20px;
          background: linear-gradient(135deg,#102b50,#2473b9);
        }

        .auth-card {
          background: white;
          width: 100%;
          max-width: 430px;
          padding: 32px;
          border-radius: 15px;
          box-shadow: 0 10px 35px #0003;
        }

        .auth-card h1 {
          color: #16385e;
          text-align: center;
          margin-bottom: 5px;
        }

        .subtitle {
          text-align: center;
          color: #77869a;
          margin-bottom: 25px;
        }

        .auth-card h2 {
          color: #17375e;
          font-size: 21px;
        }

        .auth input, .auth select {
          width: 100%;
          padding: 13px;
          margin: 8px 0;
          border: 1px solid #dce3ec;
          border-radius: 7px;
          outline-color: #2463ad;
        }

        .auth button {
          width: 100%;
          background: #2463ad;
          color: white;
          border: 0;
          padding: 14px;
          border-radius: 7px;
          cursor: pointer;
          margin-top: 12px;
          font-weight: bold;
        }

        .switch {
          text-align: center;
          color: #2463ad;
          cursor: pointer;
          margin-top: 18px;
          font-size: 14px;
        }

        .switch:hover {
          text-decoration: underline;
        }

        .forgot {
          text-align: right;
          color: #2463ad;
          cursor: pointer;
          font-size: 14px;
          font-weight: bold;
          margin-top: 10px;
        }

        .message {
          color: #d13c3c;
          text-align: center;
          font-size: 13px;
          margin-top: 15px;
        }

        .layout {
          display: flex;
          min-height: 100vh;
        }

        .sidebar {
          width: 245px;
          background: #102b50;
          color: white;
          padding: 25px 15px;
          flex-shrink: 0;
        }

        .brand {
          font-size: 22px;
          font-weight: bold;
          margin-bottom: 6px;
        }

        .school {
          font-size: 11px;
          color: #b8c9df;
          margin-bottom: 30px;
        }

        .menu {
          width: 100%;
          text-align: left;
          padding: 13px;
          border: 0;
          background: transparent;
          color: #dce8f5;
          margin: 3px 0;
          cursor: pointer;
          border-radius: 7px;
        }

        .menu.active, .menu:hover {
          background: #2463ad;
          color: white;
        }

        .main {
          flex: 1;
          min-width: 0;
        }

        .topbar {
          background: white;
          padding: 20px 25px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 10px;
        }

        .topbar h3 {
          color: #17375e;
          margin: 0;
        }

        .content {
          padding: 28px;
        }

        .welcome h2 {
          color: #17375e;
        }

        .welcome p {
          color: #77869a;
        }

        .stats {
          display: grid;
          grid-template-columns: repeat(4,1fr);
          gap: 16px;
          margin: 25px 0;
        }

        .stat, .panel {
          background: white;
          padding: 22px;
          border-radius: 11px;
          box-shadow: 0 3px 12px #00000008;
          margin-bottom: 18px;
        }

        .stat-icon {
          font-size: 27px;
        }

        .stat p {
          color: #718096;
        }

        .stat h2 {
          color: #17375e;
        }

        .panel h3 {
          color: #17375e;
        }

        .panel input, .panel select {
          padding: 12px;
          border: 1px solid #ddd;
          border-radius: 7px;
          margin: 6px 0;
          width: 100%;
        }

        .primary {
          background: #2463ad;
          color: white;
          border: 0;
          padding: 12px 18px;
          border-radius: 7px;
          cursor: pointer;
        }

        .primary:hover {
          background: #174d8b;
        }

        table {
          width: 100%;
          border-collapse: collapse;
          margin-top: 15px;
        }

        th, td {
          padding: 13px;
          border-bottom: 1px solid #eee;
          text-align: left;
        }

        th {
          background: #f7f9fc;
          color: #52647a;
        }

        .delete {
          background: #ffeaea;
          color: red;
          border: 0;
          padding: 8px;
          cursor: pointer;
          border-radius: 5px;
        }

        .footer {
          text-align: center;
          padding: 20px;
          color: #8995a5;
        }

        .table-wrap {
          overflow-x: auto;
        }

        @media(max-width:750px) {
          .layout {
            display: block;
          }

          .sidebar {
            width: 100%;
          }

          .sidebar nav {
            display: grid;
            grid-template-columns: repeat(2,1fr);
          }

          .stats {
            grid-template-columns: repeat(2,1fr);
          }

          .content {
            padding: 15px;
          }

          .topbar {
            padding: 15px;
          }
        }
      `}</style>

      {!user ? (

        // AUTHENTICATION PAGES

        <div className="auth">
          <div className="auth-card">

            <h1>EP GAHONDO</h1>
            <p className="subtitle">
              SCHOOL MANAGEMENT SYSTEM
            </p>

            {/* LOGIN */}

            {page === "login" && (
              <>
                <h2>Login to your account</h2>

                <form onSubmit={login}>
                  <input
                    type="email"
                    placeholder="Email Address"
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    required
                  />

                  <input
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                    required
                  />

                  <p
                    className="forgot"
                    onClick={() => {
                      setMessage("");
                      setPage("forgot");
                    }}
                  >
                    Forgot Password?
                  </p>

                  <button type="submit">
                    LOGIN
                  </button>
                </form>

                <p
                  className="switch"
                  onClick={() => {
                    setMessage("");
                    setPage("register");
                  }}
                >
                  Don't have an account? Create Account
                </p>
              </>
            )}

            {/* REGISTRATION */}

            {page === "register" && (
              <>
                <h2>Create Account</h2>

                <form onSubmit={register}>
                  <input
                    placeholder="Full Name"
                    value={name}
                    onChange={e => setName(e.target.value)}
                    required
                  />

                  <input
                    type="email"
                    placeholder="Email Address"
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    required
                  />

                  <input
                    type="tel"
                    placeholder="Phone Number"
                    value={phone}
                    onChange={e => setPhone(e.target.value)}
                    required
                  />

                  <select
                    value={role}
                    onChange={e => setRole(e.target.value)}
                  >
                    <option value="Teacher">Teacher</option>
                    <option value="Secretary">Secretary</option>
                    <option value="Accountant">Accountant</option>
                    <option value="Administrator">Administrator</option>
                  </select>

                  <input
                    type="password"
                    placeholder="Create Password"
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                    minLength={6}
                    required
                  />

                  <input
                    type="password"
                    placeholder="Confirm Password"
                    value={confirmPassword}
                    onChange={e => setConfirmPassword(e.target.value)}
                    required
                  />

                  <button type="submit">
                    CREATE ACCOUNT
                  </button>
                </form>

                <p
                  className="switch"
                  onClick={() => {
                    setMessage("");
                    setPage("login");
                  }}
                >
                  Already have an account? Login
                </p>
              </>
            )}

            {/* FORGOT PASSWORD */}

            {page === "forgot" && (
              <>
                <h2>Forgot Password?</h2>

                <p>
                  Enter your registered email and create a new password.
                </p>

                <form onSubmit={resetPassword}>
                  <input
                    type="email"
                    placeholder="Registered Email"
                    value={resetEmail}
                    onChange={e => setResetEmail(e.target.value)}
                    required
                  />

                  <input
                    type="password"
                    placeholder="New Password"
                    value={newPassword}
                    onChange={e => setNewPassword(e.target.value)}
                    minLength={6}
                    required
                  />

                  <input
                    type="password"
                    placeholder="Confirm New Password"
                    value={confirmNewPassword}
                    onChange={e => setConfirmNewPassword(e.target.value)}
                    required
                  />

                  <button type="submit">
                    RESET PASSWORD
                  </button>
                </form>

                <p
                  className="switch"
                  onClick={() => {
                    setMessage("");
                    setPage("login");
                  }}
                >
                  Back to Login
                </p>
              </>
            )}

            {message && (
              <p className="message">{message}</p>
            )}

          </div>
        </div>

      ) : (

        // MAIN SCHOOL DASHBOARD

        <div className="layout">

          <aside className="sidebar">

            <div className="brand">
              EP GAHONDO
            </div>

            <div className="school">
              SCHOOL MANAGEMENT SYSTEM
            </div>

            <nav>
              {menu.map(item => (
                <button
                  key={item}
                  className={`menu ${section === item ? "active" : ""}`}
                  onClick={() => setSection(item)}
                >
                  {item === "Dashboard" ? "▦" : "●"} &nbsp;
                  {item}
                </button>
              ))}
            </nav>

          </aside>

          <main className="main">

            <header className="topbar">
              <h3>{section}</h3>

              <div>
                {user.name} ({user.role}) &nbsp;

                <button
                  className="primary"
                  onClick={logout}
                >
                  Logout
                </button>
              </div>
            </header>

            <section className="content">

              {/* DASHBOARD */}

              {section === "Dashboard" && (
                <>
                  <div className="welcome">
                    <h2>Welcome, {user.name}!</h2>
                    <p>
                      E.P GAHONDO School Management Dashboard
                    </p>
                  </div>

                  <div className="stats">
                    {card("Total Students", students.length, "🎓")}
                    {card("Teachers", 0, "👨‍🏫")}
                    {card("Classes", 0, "🏫")}
                    {card("Attendance", "0%", "📋")}
                  </div>

                  <div className="panel">
                    <h3>School Information</h3>
                    <p><b>School:</b> E.P GAHONDO</p>
                    <p><b>Location:</b> Nyabihu, Rwanda</p>
                    <p><b>Academic Year:</b> 2026 - 2027</p>
                    <p><b>Logged in as:</b> {user.role}</p>
                  </div>
                </>
              )}

              {/* STUDENTS */}

              {section === "Students" && (
                <>
                  <div className="panel">
                    <h3>Register New Student</h3>

                    <form onSubmit={addStudent}>
                      <input
                        placeholder="Student Full Name"
                        value={studentName}
                        onChange={e => setStudentName(e.target.value)}
                        required
                      />

                      <select
                        value={studentClass}
                        onChange={e => setStudentClass(e.target.value)}
                      >
                        {["P1","P2","P3","P4","P5","P6"].map(c => (
                          <option key={c}>{c}</option>
                        ))}
                      </select>

                      <button className="primary" type="submit">
                        + Add Student
                      </button>
                    </form>
                  </div>

                  <div className="panel">
                    <h3>Students List ({students.length})</h3>

                    <input
                      placeholder="Search student..."
                      value={search}
                      onChange={e => setSearch(e.target.value)}
                    />

                    <div className="table-wrap">
                      <table>
                        <thead>
                          <tr>
                            <th>ID</th>
                            <th>Name</th>
                            <th>Class</th>
                            <th>Action</th>
                          </tr>
                        </thead>

                        <tbody>
                          {filteredStudents.map(s => (
                            <tr key={s.id}>
                              <td>{s.id}</td>
                              <td>{s.name}</td>
                              <td>{s.class}</td>
                              <td>
                                <button
                                  className="delete"
                                  onClick={() => deleteStudent(s.id)}
                                >
                                  Delete
                                </button>
                              </td>
                            </tr>
                          ))}

                          {filteredStudents.length === 0 && (
                            <tr>
                              <td colSpan="4">No students found.</td>
                            </tr>
                          )}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </>
              )}

              {/* OTHER MODULES */}

              {section !== "Dashboard" &&
                section !== "Students" && (
                  <div className="panel">
                    <h2>{section}</h2>

                    <p>
                      Welcome to the {section} module.
                    </p>

                    <p>
                      This module will be connected to the EP GAHONDO
                      school database during the next development stage.
                    </p>

                    <button
                      className="primary"
                      onClick={() => setSection("Dashboard")}
                    >
                      Back to Dashboard
                    </button>
                  </div>
                )}

            </section>

            <div className="footer">
              © 2026 E.P GAHONDO School Management System
            </div>

          </main>
        </div>
      )}

    </div>
  );
}
