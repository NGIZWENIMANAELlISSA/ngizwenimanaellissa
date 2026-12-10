
import React, { useEffect, useState } from "react";

const initialUsers = [
  {
    id: 1,
    name: "School Administrator",
    username: "kabera",
    email: "admin@epgahondo.rw",
    phone: "",
    role: "Admin",
    password: "kabera@2007"
  }
];

const roles = [
  "Admin",
  "Headteacher",
  "Teacher",
  "Accountant",
  "Secretary",
  "Parent",
  "Student"
];

const allMenus = [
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
  "Users",
  "Settings"
];

const permissions = {
  Admin: allMenus,

  Headteacher: [
    "Dashboard", "Students", "Teachers", "Classes",
    "Attendance", "Examinations", "Results",
    "Parents", "Reports"
  ],

  Teacher: [
    "Dashboard", "Students", "Classes",
    "Attendance", "Examinations", "Results"
  ],

  Accountant: [
    "Dashboard", "School Fees", "Students", "Reports"
  ],

  Secretary: [
    "Dashboard", "Students", "Teachers", "Classes", "Parents"
  ],

  Parent: [
    "Dashboard", "Results", "Attendance"
  ],

  Student: [
    "Dashboard", "Results", "Attendance", "Classes"
  ]
};

export default function App() {
  // AUTHENTICATION
  const [page, setPage] = useState("login");
  // Load saved accounts and always make sure the first Admin account exists.
  const [users, setUsers] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem("epgahondo_users") || "[]");
      const hasAdmin = saved.some(u => u.role === "Admin");
      return hasAdmin ? saved : [...saved, ...initialUsers];
    } catch {
      return initialUsers;
    }
  });

  // Save user accounts in this browser after changes.
  useEffect(() => {
    localStorage.setItem("epgahondo_users", JSON.stringify(users));
  }, [users]);
  const [user, setUser] = useState(null);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [username, setUsername] = useState("");
  const [phone, setPhone] = useState("");
  const [role, setRole] = useState("Teacher");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  // FORGOT PASSWORD
  const [resetEmail, setResetEmail] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmNewPassword, setConfirmNewPassword] = useState("");

  // ADMIN CREDENTIALS
  const [adminUsername, setAdminUsername] = useState("");
  const [currentAdminPassword, setCurrentAdminPassword] = useState("");
  const [newAdminPassword, setNewAdminPassword] = useState("");
  const [confirmAdminPassword, setConfirmAdminPassword] = useState("");

  // GENERAL
  const [message, setMessage] = useState("");
  const [section, setSection] = useState("Dashboard");

  // STUDENTS
  const [students, setStudents] = useState([]);
  const [studentName, setStudentName] = useState("");
  const [studentClass, setStudentClass] = useState("P1");
  const [search, setSearch] = useState("");

  // STAFF
  const [teachers, setTeachers] = useState([]);
  const [teacherName, setTeacherName] = useState("");
  const [teacherSubject, setTeacherSubject] = useState("");

  // CLASSES
  const [classes] = useState([
    "Nursery 1", "Nursery 2", "Nursery 3",
    "P1", "P2", "P3", "P4", "P5", "P6"
  ]);

  // USERS
  const [newUserName, setNewUserName] = useState("");
  const [newUserEmail, setNewUserEmail] = useState("");
  const [newUserRole, setNewUserRole] = useState("Teacher");
  const [newUserPassword, setNewUserPassword] = useState("");

  // ATTENDANCE
  const [attendance, setAttendance] = useState([]);

  // RESULTS
  const [results, setResults] = useState([]);
  const [resultStudent, setResultStudent] = useState("");
  const [resultSubject, setResultSubject] = useState("");
  const [resultMark, setResultMark] = useState("");

  // SCHOOL FEES
  const [payments, setPayments] = useState([]);
  const [feeStudent, setFeeStudent] = useState("");
  const [feeAmount, setFeeAmount] = useState("");

  // OTHER
  const [parentName, setParentName] = useState("");
  const [parentPhone, setParentPhone] = useState("");

  const allowedMenus = permissions[user?.role] || [];

  function showMessage(text) {
    setMessage(text);
  }

  // REGISTER
  function register(e) {
    e.preventDefault();
    setMessage("");

    if (password.length < 6) {
      return showMessage("Password must contain at least 6 characters.");
    }

    if (password !== confirmPassword) {
      return showMessage("Passwords do not match.");
    }

    if (users.some(u => u.email.toLowerCase() === email.toLowerCase())) {
      return showMessage("Email is already registered.");
    }

    const newUser = {
      id: Date.now(),
      name,
      username: email.split("@")[0],
      email: email.toLowerCase(),
      phone,
      role,
      password
    };

    setUsers([...users, newUser]);
    setName("");
    setEmail("");
    setPhone("");
    setPassword("");
    setConfirmPassword("");
    setPage("login");
    showMessage("Account created. Please login.");
  }

  // LOGIN
  function login(e) {
    e.preventDefault();

    const account = users.find(u =>
      (
        u.username?.toLowerCase() === email.toLowerCase() ||
        u.email?.toLowerCase() === email.toLowerCase()
      ) &&
      u.password === password
    );

    if (!account) {
      return showMessage("Incorrect username/email or password.");
    }

    setUser(account);
    setSection("Dashboard");
    setEmail("");
    setPassword("");
    setMessage("");
  }

  // RESET PASSWORD - DEMO ONLY
  function resetPassword(e) {
    e.preventDefault();

    const account = users.find(
      u => u.email.toLowerCase() === resetEmail.toLowerCase()
    );

    if (!account) {
      return showMessage("Email account not found.");
    }

    if (newPassword.length < 6) {
      return showMessage("Password must contain at least 6 characters.");
    }

    if (newPassword !== confirmNewPassword) {
      return showMessage("Passwords do not match.");
    }

    setUsers(users.map(u =>
      u.id === account.id ? { ...u, password: newPassword } : u
    ));

    setResetEmail("");
    setNewPassword("");
    setConfirmNewPassword("");
    setEmail(account.username || account.email);
    setPage("login");
    showMessage("Password changed. Please login.");
  }

  // CHANGE ADMIN CREDENTIALS
  function changeAdminCredentials(e) {
    e.preventDefault();

    if (user?.role !== "Admin") {
      return showMessage("Only Admin can change credentials.");
    }

    if (user.password !== currentAdminPassword) {
      return showMessage("Current password is incorrect.");
    }

    if (!adminUsername.trim()) {
      return showMessage("Enter a new username.");
    }

    if (newAdminPassword.length < 6) {
      return showMessage("Password must contain at least 6 characters.");
    }

    if (newAdminPassword !== confirmAdminPassword) {
      return showMessage("New passwords do not match.");
    }

    if (users.some(u =>
      u.id !== user.id &&
      u.username?.toLowerCase() === adminUsername.trim().toLowerCase()
    )) {
      return showMessage("This username is already used.");
    }

    const updatedAdmin = {
      ...user,
      username: adminUsername.trim(),
      password: newAdminPassword
    };

    setUsers(users.map(u =>
      u.id === user.id ? updatedAdmin : u
    ));

    setUser(updatedAdmin);
    setAdminUsername("");
    setCurrentAdminPassword("");
    setNewAdminPassword("");
    setConfirmAdminPassword("");
    showMessage("Admin credentials updated successfully.");
  }

  // LOGOUT
  function logout() {
    setUser(null);
    setPage("login");
    setEmail("");
    setPassword("");
    setMessage("");
  }

  // ADD STUDENT
  function addStudent(e) {
    e.preventDefault();

    if (!studentName.trim()) return;

    setStudents([
      ...students,
      {
        id: Date.now(),
        name: studentName.trim(),
        class: studentClass
      }
    ]);

    setStudentName("");
    showMessage("Student registered successfully.");
  }

  function deleteStudent(id) {
    if (user.role !== "Admin" && user.role !== "Secretary") {
      return showMessage("You cannot delete students.");
    }

    if (window.confirm("Delete this student?")) {
      setStudents(students.filter(s => s.id !== id));
    }
  }

  // ADD TEACHER
  function addTeacher(e) {
    e.preventDefault();

    if (!teacherName.trim()) return;

    setTeachers([
      ...teachers,
      {
        id: Date.now(),
        name: teacherName,
        subject: teacherSubject
      }
    ]);

    setTeacherName("");
    setTeacherSubject("");
    showMessage("Teacher added successfully.");
  }

  // ADD USER - ADMIN
  function addUser(e) {
    e.preventDefault();

    if (user?.role !== "Admin") {
      return showMessage("Only Admin can create user accounts.");
    }

    if (newUserPassword.length < 6) {
      return showMessage("Password must contain at least 6 characters.");
    }

    if (users.some(u =>
      u.email.toLowerCase() === newUserEmail.toLowerCase()
    )) {
      return showMessage("Email already exists.");
    }

    const account = {
      id: Date.now(),
      name: newUserName,
      username: newUserEmail.split("@")[0],
      email: newUserEmail.toLowerCase(),
      phone: "",
      role: newUserRole,
      password: newUserPassword
    };

    setUsers([...users, account]);
    setNewUserName("");
    setNewUserEmail("");
    setNewUserPassword("");
    showMessage("User account created.");
  }

  // ATTENDANCE
  function markAttendance(student) {
    const today = new Date().toLocaleDateString();

    setAttendance(old => {
      const exists = old.some(a =>
        a.studentId === student.id && a.date === today
      );

      if (exists) return old;

      return [
        ...old,
        {
          studentId: student.id,
          name: student.name,
          date: today,
          status: "Present"
        }
      ];
    });
  }

  // RESULTS
  function addResult(e) {
    e.preventDefault();

    if (!resultStudent || !resultSubject || resultMark === "") {
      return showMessage("Complete all result fields.");
    }

    const mark = Number(resultMark);

    if (mark < 0 || mark > 100) {
      return showMessage("Marks must be between 0 and 100.");
    }

    setResults([
      ...results,
      {
        id: Date.now(),
        student: resultStudent,
        subject: resultSubject,
        mark
      }
    ]);

    setResultStudent("");
    setResultSubject("");
    setResultMark("");
    showMessage("Result saved successfully.");
  }

  // FEES
  function addPayment(e) {
    e.preventDefault();

    if (!feeStudent || Number(feeAmount) <= 0) {
      return showMessage("Enter valid payment information.");
    }

    setPayments([
      ...payments,
      {
        id: Date.now(),
        student: feeStudent,
        amount: Number(feeAmount),
        date: new Date().toLocaleDateString()
      }
    ]);

    setFeeStudent("");
    setFeeAmount("");
    showMessage("Payment recorded.");
  }

  const filteredStudents = students.filter(s =>
    s.name.toLowerCase().includes(search.toLowerCase())
  );

  const card = (title, value, icon) => (
    <div className="stat" key={title}>
      <span className="stat-icon">{icon}</span>
      <p>{title}</p>
      <h2>{value}</h2>
    </div>
  );

  const can = item => allowedMenus.includes(item);

  return (
    <div className="system">
      <style>{`
        * { box-sizing: border-box; }
        body {
          margin: 0;
          font-family: Arial, sans-serif;
          background: #f2f5fa;
        }
        button, input, select { font-family: inherit; }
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
        .auth-card h2 { color: #17375e; font-size: 21px; }
        .auth input, .auth select {
          width: 100%;
          padding: 13px;
          margin: 8px 0;
          border: 1px solid #dce3ec;
          border-radius: 7px;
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
        .switch, .forgot {
          text-align: center;
          color: #2463ad;
          cursor: pointer;
          margin-top: 18px;
          font-size: 14px;
        }
        .forgot { text-align: right; font-weight: bold; }
        .message {
          color: #c0392b;
          text-align: center;
          font-size: 13px;
          margin-top: 15px;
        }
        .layout { display: flex; min-height: 100vh; }
        .sidebar {
          width: 245px;
          background: #102b50;
          color: white;
          padding: 25px 15px;
          flex-shrink: 0;
        }
        .brand { font-size: 22px; font-weight: bold; margin-bottom: 6px; }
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
        .menu.active, .menu:hover { background: #2463ad; color: white; }
        .main { flex: 1; min-width: 0; }
        .topbar {
          background: white;
          padding: 20px 25px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 10px;
          flex-wrap: wrap;
        }
        .topbar h3 { color: #17375e; margin: 0; }
        .content { padding: 28px; }
        .dashboard-hero {
          color: white;
          padding: 30px;
          border-radius: 16px;
          margin-bottom: 22px;
          box-shadow: 0 8px 24px #102b5020;
        }
        .dashboard-hero h2 { margin: 10px 0; font-size: 27px; }
        .dashboard-hero p { margin: 0; max-width: 720px; line-height: 1.6; opacity: .94; }
        .dashboard-eyebrow { font-size: 11px; letter-spacing: 2px; font-weight: 800; opacity: .85; }
        .dashboard-role-pill { display: inline-block; margin-top: 18px; padding: 6px 12px; border: 1px solid #ffffff80; border-radius: 20px; font-size: 12px; }
        .admin-hero { background: linear-gradient(120deg,#102b50,#2463ad); }
        .headteacher-hero { background: linear-gradient(120deg,#174b45,#2a8a72); }
        .teacher-hero { background: linear-gradient(120deg,#49316f,#8660b5); }
        .accountant-hero { background: linear-gradient(120deg,#65421a,#b47b2c); }
        .secretary-hero { background: linear-gradient(120deg,#174a69,#348db1); }
        .parent-hero { background: linear-gradient(120deg,#783c58,#bd6688); }
        .student-hero { background: linear-gradient(120deg,#24577c,#39a0b5); }
        .dashboard-columns { display: grid; grid-template-columns: repeat(2,minmax(0,1fr)); gap: 18px; }
        .dashboard-shortcuts { display: flex; flex-wrap: wrap; gap: 10px; margin: 18px 0; }
        @media(max-width:750px) { .dashboard-columns { grid-template-columns: 1fr; } .dashboard-hero { padding: 22px; } }
        .welcome h2 { color: #17375e; }
        .welcome p { color: #77869a; }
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
        .stat-icon { font-size: 27px; }
        .stat p { color: #718096; }
        .stat h2 { color: #17375e; }
        .panel h3, .panel h2 { color: #17375e; }
        .panel input, .panel select {
          padding: 12px;
          border: 1px solid #ddd;
          border-radius: 7px;
          margin: 6px 0;
          width: 100%;
        }
        .panel label {
          display: block;
          color: #52647a;
          font-size: 13px;
          margin-top: 10px;
        }
        .primary {
          background: #2463ad;
          color: white;
          border: 0;
          padding: 12px 18px;
          border-radius: 7px;
          cursor: pointer;
        }
        .primary:hover { background: #174d8b; }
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
        th { background: #f7f9fc; color: #52647a; }
        .delete {
          background: #ffeaea;
          color: red;
          border: 0;
          padding: 8px;
          cursor: pointer;
          border-radius: 5px;
        }
        .table-wrap { overflow-x: auto; }
        .footer {
          text-align: center;
          padding: 20px;
          color: #8995a5;
        }
        .role-tag {
          display: inline-block;
          padding: 5px 9px;
          border-radius: 20px;
          background: #e6effb;
          color: #174d8b;
          font-size: 12px;
        }
        @media(max-width:900px) {
          .stats { grid-template-columns: repeat(2,1fr); }
        }
        @media(max-width:750px) {
          .layout { display: block; }
          .sidebar { width: 100%; }
          .sidebar nav {
            display: grid;
            grid-template-columns: repeat(2,1fr);
          }
          .content { padding: 15px; }
          .topbar { padding: 15px; }
        }
      `}</style>

      {!user ? (
        <div className="auth">
          <div className="auth-card">
            <h1>EP GAHONDO</h1>
            <p className="subtitle">SCHOOL MANAGEMENT SYSTEM</p>

            {page === "login" && (
              <>
                <h2>Login to your account</h2>
                <form onSubmit={login}>
                  <input
                    placeholder="Username or Email"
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
                  <p className="forgot" onClick={() => {
                    setMessage("");
                    setPage("forgot");
                  }}>
                    Forgot Password?
                  </p>
                  <button type="submit">LOGIN</button>
                </form>
                <p className="switch" onClick={() => {
                  setMessage("");
                  setPage("register");
                }}>
                  Don't have an account? Create Account
                </p>
              </>
            )}

            {page === "register" && (
              <>
                <h2>Create Account</h2>
                <form onSubmit={register}>
                  <input placeholder="Full Name" value={name}
                    onChange={e => setName(e.target.value)} required />
                  <input type="email" placeholder="Email Address"
                    value={email} onChange={e => setEmail(e.target.value)} required />
                  <input type="tel" placeholder="Phone Number"
                    value={phone} onChange={e => setPhone(e.target.value)} required />
                  <select value={role} onChange={e => setRole(e.target.value)}>
                    {["Teacher", "Secretary", "Accountant", "Parent", "Student"].map(r =>
                      <option key={r} value={r}>{r}</option>
                    )}
                  </select>
                  <input type="password" placeholder="Create Password"
                    value={password} onChange={e => setPassword(e.target.value)}
                    minLength={6} required />
                  <input type="password" placeholder="Confirm Password"
                    value={confirmPassword}
                    onChange={e => setConfirmPassword(e.target.value)} required />
                  <button type="submit">CREATE ACCOUNT</button>
                </form>
                <p className="switch" onClick={() => {
                  setMessage("");
                  setPage("login");
                }}>
                  Already have an account? Login
                </p>
              </>
            )}

            {page === "forgot" && (
              <>
                <h2>Reset Password</h2>
                <form onSubmit={resetPassword}>
                  <input type="email" placeholder="Registered Email"
                    value={resetEmail}
                    onChange={e => setResetEmail(e.target.value)} required />
                  <input type="password" placeholder="New Password"
                    value={newPassword}
                    onChange={e => setNewPassword(e.target.value)}
                    minLength={6} required />
                  <input type="password" placeholder="Confirm New Password"
                    value={confirmNewPassword}
                    onChange={e => setConfirmNewPassword(e.target.value)} required />
                  <button type="submit">RESET PASSWORD</button>
                </form>
                <p className="switch" onClick={() => {
                  setMessage("");
                  setPage("login");
                }}>
                  Back to Login
                </p>
              </>
            )}

            {message && <p className="message">{message}</p>}
          </div>
        </div>
      ) : (
        <div className="layout">
          <aside className="sidebar">
            <div className="brand">EP GAHONDO</div>
            <div className="school">SCHOOL MANAGEMENT SYSTEM</div>
            <div style={{ marginBottom: 18 }}>
              <span className="role-tag">{user.role}</span>
            </div>
            <nav>
              {allMenus.filter(item => can(item)).map(item => (
                <button
                  key={item}
                  className={`menu ${section === item ? "active" : ""}`}
                  onClick={() => {
                    setSection(item);
                    setMessage("");
                  }}
                >
                  {item === "Dashboard" ? "▦" : "●"} &nbsp; {item}
                </button>
              ))}
            </nav>
          </aside>

          <main className="main">
            <header className="topbar">
              <h3>{section}</h3>
              <div>
                {user.name} ({user.role}) &nbsp;
                <button className="primary" onClick={logout}>Logout</button>
              </div>
            </header>

            <section className="content">

              {section === "Dashboard" && (
                <div className={`role-dashboard dashboard-${user.role.toLowerCase()}`}>
                  {user.role === "Admin" && (
                    <>
                      <div className="dashboard-hero admin-hero">
                        <span className="dashboard-eyebrow">SCHOOL CONTROL CENTER</span>
                        <h2>Welcome back, {user.name}</h2>
                        <p>Manage E.P GAHONDO operations, users and school information from one place.</p>
                        <span className="dashboard-role-pill">Administrator</span>
                      </div>
                      <div className="stats">
                        {card("Total Students", students.length, "🎓")}
                        {card("Teachers", teachers.length, "👨‍🏫")}
                        {card("Classes", classes.length, "🏫")}
                        {card("Attendance Records", attendance.length, "📋")}
                      </div>
                      <div className="dashboard-columns">
                        <div className="panel">
                          <h3>Administration overview</h3>
                          <p>Registered user accounts: <b>{users.length}</b></p>
                          <p>Examination results recorded: <b>{results.length}</b></p>
                          <p>Fee payments recorded: <b>{payments.length}</b></p>
                        </div>
                        <div className="panel">
                          <h3>Quick administration</h3>
                          <p>Use Users to manage staff accounts and Settings to update your administrator credentials.</p>
                          <button className="primary" onClick={() => setSection("Users")}>Manage Users</button>
                        </div>
                      </div>
                    </>
                  )}

                  {user.role === "Headteacher" && (
                    <>
                      <div className="dashboard-hero headteacher-hero">
                        <span className="dashboard-eyebrow">SCHOOL LEADERSHIP</span>
                        <h2>Good day, {user.name}</h2>
                        <p>Your dashboard for supervising teaching, learners and school activities.</p>
                        <span className="dashboard-role-pill">Headteacher</span>
                      </div>
                      <div className="stats">
                        {card("Learners", students.length, "🎓")}
                        {card("Teaching Staff", teachers.length, "👩‍🏫")}
                        {card("Classes", classes.length, "🏫")}
                        {card("Attendance Records", attendance.length, "🗓️")}
                      </div>
                      <div className="panel"><h3>Leadership priorities</h3><p>Review attendance, follow examination progress, and coordinate teachers and classes.</p><p>Results entered: <b>{results.length}</b></p></div>
                    </>
                  )}

                  {user.role === "Teacher" && (
                    <>
                      <div className="dashboard-hero teacher-hero">
                        <span className="dashboard-eyebrow">TEACHING WORKSPACE</span>
                        <h2>Welcome to your class workspace, {user.name}</h2>
                        <p>Focus on learners, classroom attendance and examination results.</p>
                        <span className="dashboard-role-pill">Teacher</span>
                      </div>
                      <div className="stats">
                        {card("Learners in School", students.length, "🎓")}
                        {card("Available Classes", classes.length, "📚")}
                        {card("Attendance Records", attendance.length, "📝")}
                        {card("Results Recorded", results.length, "📊")}
                      </div>
                      <div className="panel"><h3>Your teaching tasks</h3><p>1. Open Students to view the learner list.</p><p>2. Use Attendance to record attendance.</p><p>3. Use Examinations and Results to manage assessment information.</p></div>
                    </>
                  )}

                  {user.role === "Accountant" && (
                    <>
                      <div className="dashboard-hero accountant-hero">
                        <span className="dashboard-eyebrow">FINANCE OFFICE</span>
                        <h2>Finance dashboard, {user.name}</h2>
                        <p>Monitor school fee records and keep track of payments entered in the system.</p>
                        <span className="dashboard-role-pill">Accountant</span>
                      </div>
                      <div className="stats">
                        {card("Payments Recorded", payments.length, "🧾")}
                        {card("Total Collected", `${payments.reduce((sum, item) => sum + Number(item.amount || 0), 0).toLocaleString()} RWF`, "💰")}
                        {card("Registered Learners", students.length, "🎓")}
                        {card("Reports Available", 1, "📈")}
                      </div>
                      <div className="panel"><h3>Finance tasks</h3><p>Record payments under School Fees and review the Reports section.</p></div>
                    </>
                  )}

                  {user.role === "Secretary" && (
                    <>
                      <div className="dashboard-hero secretary-hero">
                        <span className="dashboard-eyebrow">SCHOOL OFFICE</span>
                        <h2>Office workspace, {user.name}</h2>
                        <p>Keep learner, parent and staff records organized and up to date.</p>
                        <span className="dashboard-role-pill">Secretary</span>
                      </div>
                      <div className="stats">
                        {card("Registered Learners", students.length, "🎓")}
                        {card("Teachers", teachers.length, "👩‍🏫")}
                        {card("Classes", classes.length, "🏫")}
                        {card("Parent Records", parentName ? 1 : 0, "👪")}
                      </div>
                      <div className="panel"><h3>Office tasks</h3><p>Register learners, maintain staff information, and organize parent contact records.</p></div>
                    </>
                  )}

                  {user.role === "Parent" && (
                    <>
                      <div className="dashboard-hero parent-hero">
                        <span className="dashboard-eyebrow">FAMILY PORTAL</span>
                        <h2>Welcome, {user.name}</h2>
                        <p>Use this portal to follow school attendance and academic results shared with your account.</p>
                        <span className="dashboard-role-pill">Parent</span>
                      </div>
                      <div className="panel"><h3>Your learner information</h3><p>Your account is not yet linked to a specific learner. Ask the school administrator to connect your parent account to your child before personal results and attendance can be displayed.</p></div>
                      <div className="dashboard-shortcuts"><button className="primary" onClick={() => setSection("Results")}>View Results</button><button className="primary" onClick={() => setSection("Attendance")}>View Attendance</button></div>
                    </>
                  )}

                  {user.role === "Student" && (
                    <>
                      <div className="dashboard-hero student-hero">
                        <span className="dashboard-eyebrow">LEARNER PORTAL</span>
                        <h2>Keep learning, {user.name}!</h2>
                        <p>Your personal space for checking school results, attendance and class information.</p>
                        <span className="dashboard-role-pill">Student</span>
                      </div>
                      <div className="panel"><h3>Your student profile</h3><p>Your account is not yet linked to a learner record. Ask the school office to link it so your personal class, results and attendance can appear here.</p></div>
                      <div className="dashboard-shortcuts"><button className="primary" onClick={() => setSection("Results")}>My Results</button><button className="primary" onClick={() => setSection("Attendance")}>My Attendance</button><button className="primary" onClick={() => setSection("Classes")}>My Classes</button></div>
                    </>
                  )}
                </div>
              )}

              {section === "Students" && (
                <>
                  {(user.role === "Admin" || user.role === "Secretary") && (
                    <div className="panel">
                      <h3>Register New Student</h3>
                      <form onSubmit={addStudent}>
                        <input placeholder="Student Full Name"
                          value={studentName}
                          onChange={e => setStudentName(e.target.value)} required />
                        <select value={studentClass}
                          onChange={e => setStudentClass(e.target.value)}>
                          {classes.map(c => <option key={c}>{c}</option>)}
                        </select>
                        <button className="primary" type="submit">+ Add Student</button>
                      </form>
                    </div>
                  )}
                  <div className="panel">
                    <h3>Students List ({students.length})</h3>
                    <input placeholder="Search student..."
                      value={search} onChange={e => setSearch(e.target.value)} />
                    <div className="table-wrap">
                      <table>
                        <thead>
                          <tr><th>ID</th><th>Name</th><th>Class</th><th>Action</th></tr>
                        </thead>
                        <tbody>
                          {filteredStudents.map(s => (
                            <tr key={s.id}>
                              <td>{s.id}</td><td>{s.name}</td><td>{s.class}</td>
                              <td>
                                {(user.role === "Admin" || user.role === "Secretary") &&
                                  <button className="delete"
                                    onClick={() => deleteStudent(s.id)}>Delete</button>}
                              </td>
                            </tr>
                          ))}
                          {filteredStudents.length === 0 &&
                            <tr><td colSpan="4">No students found.</td></tr>}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </>
              )}

              {section === "Teachers" && (
                <>
                  {(user.role === "Admin" || user.role === "Headteacher" ||
                    user.role === "Secretary") && (
                    <div className="panel">
                      <h3>Add Teacher</h3>
                      <form onSubmit={addTeacher}>
                        <input placeholder="Teacher Full Name"
                          value={teacherName}
                          onChange={e => setTeacherName(e.target.value)} required />
                        <input placeholder="Subject"
                          value={teacherSubject}
                          onChange={e => setTeacherSubject(e.target.value)} required />
                        <button className="primary">Add Teacher</button>
                      </form>
                    </div>
                  )}
                  <div className="panel">
                    <h3>Teachers List</h3>
                    <div className="table-wrap">
                      <table>
                        <thead><tr><th>Name</th><th>Subject</th></tr></thead>
                        <tbody>
                          {teachers.map(t => (
                            <tr key={t.id}><td>{t.name}</td><td>{t.subject}</td></tr>
                          ))}
                          {teachers.length === 0 &&
                            <tr><td colSpan="2">No teachers registered.</td></tr>}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </>
              )}

              {section === "Classes" && (
                <div className="panel">
                  <h2>School Classes</h2>
                  <p>Nursery and Primary sections</p>
                  {classes.map(c =>
                    <p key={c}>🏫 {c}</p>
                  )}
                </div>
              )}

              {section === "Attendance" && (
                <div className="panel">
                  <h2>Student Attendance</h2>
                  <p>Mark students present for today.</p>
                  {students.map(s => (
                    <div key={s.id} style={{
                      display: "flex", justifyContent: "space-between",
                      padding: 12, borderBottom: "1px solid #eee"
                    }}>
                      <span>{s.name} ({s.class})</span>
                      <button className="primary"
                        onClick={() => markAttendance(s)}>
                        {attendance.some(a =>
                          a.studentId === s.id &&
                          a.date === new Date().toLocaleDateString()
                        ) ? "Marked" : "Present"}
                      </button>
                    </div>
                  ))}
                  <h3>Attendance Records: {attendance.length}</h3>
                </div>
              )}

              {section === "Examinations" && (
                <div className="panel">
                  <h2>Examinations</h2>
                  <p>Examination module for E.P GAHONDO.</p>
                  <p>Teachers can prepare and conduct examinations here.</p>
                </div>
              )}

              {section === "Results" && (
                <>
                  {(user.role === "Admin" || user.role === "Headteacher" ||
                    user.role === "Teacher") && (
                    <div className="panel">
                      <h3>Enter Student Results</h3>
                      <form onSubmit={addResult}>
                        <select value={resultStudent}
                          onChange={e => setResultStudent(e.target.value)} required>
                          <option value="">Select student</option>
                          {students.map(s =>
                            <option key={s.id} value={s.name}>{s.name}</option>
                          )}
                        </select>
                        <input placeholder="Subject" value={resultSubject}
                          onChange={e => setResultSubject(e.target.value)} required />
                        <input type="number" placeholder="Marks (0-100)"
                          value={resultMark}
                          onChange={e => setResultMark(e.target.value)}
                          min="0" max="100" required />
                        <button className="primary">Save Result</button>
                      </form>
                    </div>
                  )}
                  <div className="panel">
                    <h3>Results List</h3>
                    <div className="table-wrap">
                      <table>
                        <thead><tr>
                          <th>Student</th><th>Subject</th><th>Marks</th>
                        </tr></thead>
                        <tbody>
                          {results.map(r =>
                            <tr key={r.id}>
                              <td>{r.student}</td><td>{r.subject}</td><td>{r.mark}%</td>
                            </tr>
                          )}
                          {results.length === 0 &&
                            <tr><td colSpan="3">No results available.</td></tr>}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </>
              )}

              {section === "School Fees" && (
                <>
                  {(user.role === "Admin" || user.role === "Accountant") && (
                    <div className="panel">
                      <h3>Record School Fees Payment</h3>
                      <form onSubmit={addPayment}>
                        <select value={feeStudent}
                          onChange={e => setFeeStudent(e.target.value)} required>
                          <option value="">Select student</option>
                          {students.map(s =>
                            <option key={s.id} value={s.name}>{s.name}</option>
                          )}
                        </select>
                        <input type="number" placeholder="Amount in RWF"
                          value={feeAmount}
                          onChange={e => setFeeAmount(e.target.value)}
                          min="1" required />
                        <button className="primary">Record Payment</button>
                      </form>
                    </div>
                  )}
                  <div className="panel">
                    <h3>Payments ({payments.length})</h3>
                    <table>
                      <thead><tr>
                        <th>Student</th><th>Amount</th><th>Date</th>
                      </tr></thead>
                      <tbody>
                        {payments.map(p =>
                          <tr key={p.id}>
                            <td>{p.student}</td>
                            <td>{p.amount.toLocaleString()} RWF</td>
                            <td>{p.date}</td>
                          </tr>
                        )}
                        {payments.length === 0 &&
                          <tr><td colSpan="3">No payments recorded.</td></tr>}
                      </tbody>
                    </table>
                  </div>
                </>
              )}

              {section === "Parents" && (
                <div className="panel">
                  <h2>Parents Information</h2>
                  <form onSubmit={e => {
                    e.preventDefault();
                    showMessage("Parent information saved in this demo.");
                    setParentName("");
                    setParentPhone("");
                  }}>
                    <input placeholder="Parent Full Name"
                      value={parentName}
                      onChange={e => setParentName(e.target.value)} required />
                    <input placeholder="Phone Number"
                      value={parentPhone}
                      onChange={e => setParentPhone(e.target.value)} required />
                    <button className="primary">Save Parent</button>
                  </form>
                </div>
              )}

              {section === "Reports" && (
                <div className="panel">
                  <h2>School Reports</h2>
                  <p>Total students: {students.length}</p>
                  <p>Total teachers: {teachers.length}</p>
                  <p>Attendance records: {attendance.length}</p>
                  <p>Examination results: {results.length}</p>
                  <p>Total fees collected: {payments.reduce(
                    (sum, p) => sum + p.amount, 0
                  ).toLocaleString()} RWF</p>
                </div>
              )}

              {section === "Users" && user.role === "Admin" && (
                <>
                  <div className="panel">
                    <h2>Create User Account</h2>
                    <form onSubmit={addUser}>
                      <input placeholder="Full Name"
                        value={newUserName}
                        onChange={e => setNewUserName(e.target.value)} required />
                      <input type="email" placeholder="Email"
                        value={newUserEmail}
                        onChange={e => setNewUserEmail(e.target.value)} required />
                      <select value={newUserRole}
                        onChange={e => setNewUserRole(e.target.value)}>
                        {roles.filter(r => r !== "Admin").map(r =>
                          <option key={r}>{r}</option>
                        )}
                      </select>
                      <input type="password" placeholder="Temporary Password"
                        value={newUserPassword}
                        onChange={e => setNewUserPassword(e.target.value)}
                        minLength={6} required />
                      <button className="primary">Create Account</button>
                    </form>
                  </div>
                  <div className="panel">
                    <h2>Registered Users</h2>
                    <div className="table-wrap">
                      <table>
                        <thead><tr>
                          <th>Name</th><th>Email</th><th>Role</th>
                        </tr></thead>
                        <tbody>
                          {users.map(u =>
                            <tr key={u.id}>
                              <td>{u.name}</td>
                              <td>{u.email}</td>
                              <td>
                                <span className="role-tag">{u.role}</span>
                                {u.role === "Admin" && <strong style={{ marginLeft: 8 }}>Main Administrator</strong>}
                              </td>
                            </tr>
                          )}
                          {users.length === 0 && (
                            <tr><td colSpan="3">No user accounts found.</td></tr>
                          )}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </>
              )}

              {section === "Settings" && user.role === "Admin" && (
                <div className="panel">
                  <h2>Administrator Account Settings</h2>
                  <p>Change your administrator username and password.</p>
                  <form onSubmit={changeAdminCredentials}>
                    <label>New Admin Username</label>
                    <input type="text" value={adminUsername}
                      onChange={e => setAdminUsername(e.target.value)}
                      placeholder={user.username} required />

                    <label>Current Password</label>
                    <input type="password" value={currentAdminPassword}
                      onChange={e => setCurrentAdminPassword(e.target.value)}
                      placeholder="Current password" required />

                    <label>New Password</label>
                    <input type="password" value={newAdminPassword}
                      onChange={e => setNewAdminPassword(e.target.value)}
                      placeholder="New password" minLength={6} required />

                    <label>Confirm New Password</label>
                    <input type="password" value={confirmAdminPassword}
                      onChange={e => setConfirmAdminPassword(e.target.value)}
                      placeholder="Confirm new password" required />

                    <button className="primary" type="submit">
                      UPDATE ADMIN CREDENTIALS
                    </button>
                  </form>
                </div>
              )}

              {message && <div className="panel">{message}</div>}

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