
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

// Role-specific navigation. Each link opens a real section in this app.
const navigationByRole = {
  Admin: [
    ["Dashboard", "Dashboard", "▦"], ["Students", "Students", "🎓"],
    ["Teachers", "Teachers", "👩‍🏫"], ["Classes", "Classes", "🏫"],
    ["Attendance", "Attendance", "📋"], ["Examinations", "Examinations", "📝"],
    ["Results", "Results", "📊"], ["School Fees", "School Fees", "💳"],
    ["Parents", "Parents", "👪"], ["Reports", "Reports", "📑"],
    ["Users & Roles", "Users", "👥"], ["Settings", "Settings", "⚙️"]
  ],
  Headteacher: [
    ["Dashboard", "Dashboard", "▦"], ["Students", "Students", "🎓"],
    ["Teachers", "Teachers", "👩‍🏫"], ["Classes", "Classes", "🏫"],
    ["Attendance", "Attendance", "📋"], ["Examinations", "Examinations", "📝"],
    ["Results", "Results", "📊"], ["Parents", "Parents", "👪"],
    ["Reports", "Reports", "📑"]
  ],
  Teacher: [
    ["Dashboard", "Dashboard", "▦"], ["My Classes", "Classes", "🏫"],
    ["Students", "Students", "🎓"], ["Attendance", "Attendance", "📋"],
    ["Examinations", "Examinations", "📝"], ["Results", "Results", "📊"]
  ],
  Accountant: [
    ["Dashboard", "Dashboard", "▦"], ["Fees & Payments", "School Fees", "💳"],
    ["Students", "Students", "🎓"],
    ["Financial Reports", "Reports", "📑"]
  ],
  Secretary: [
    ["Dashboard", "Dashboard", "▦"], ["Students", "Students", "🎓"],
    ["Teachers", "Teachers", "👩‍🏫"], ["Classes", "Classes", "🏫"],
    ["Parents", "Parents", "👪"]
  ],
  Parent: [
    ["Dashboard", "Dashboard", "▦"], ["My Children", "My Children", "👪"],
    ["My Child's Attendance", "My Attendance", "📋"],
    ["My Child's Results", "My Results", "📊"]
  ],
  Student: [
    ["Dashboard", "Dashboard", "▦"], ["My Profile", "My Profile", "👤"],
    ["My Classes", "Classes", "🏫"], ["My Attendance", "My Attendance", "📋"],
    ["My Results", "My Results", "📊"]
  ]
};

export default function App() {
  // AUTHENTICATION
  const [page, setPage] = useState("login");
  // Load saved accounts and always make sure the first Admin account exists.
  const [users, setUsers] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem("epgahondo_users") || "[]");
      const hasInitialAdmin = saved.some(u =>
        u.username?.toLowerCase() === "kabera" ||
        u.email?.toLowerCase() === "admin@epgahondo.rw"
      );
      return hasInitialAdmin ? saved : [...saved, ...initialUsers];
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
  const [students, setStudents] = useState(() => JSON.parse(localStorage.getItem("epgahondo_students") || "[]"));
  const [studentName, setStudentName] = useState("");
  const [studentClass, setStudentClass] = useState("P1");
  const [search, setSearch] = useState("");

  // STAFF
  const [teachers, setTeachers] = useState(() => JSON.parse(localStorage.getItem("epgahondo_teachers") || "[]"));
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
  const [attendance, setAttendance] = useState(() => JSON.parse(localStorage.getItem("epgahondo_attendance") || "[]"));

  // RESULTS
  const [results, setResults] = useState(() => JSON.parse(localStorage.getItem("epgahondo_results") || "[]"));
  const [resultStudent, setResultStudent] = useState("");
  const [resultSubject, setResultSubject] = useState("");
  const [resultMark, setResultMark] = useState("");

  // SCHOOL FEES
  const [payments, setPayments] = useState(() => JSON.parse(localStorage.getItem("epgahondo_payments") || "[]"));
  const [feeStudent, setFeeStudent] = useState("");
  const [feeAmount, setFeeAmount] = useState("");

  // Save school records locally so demo data remains after refreshing the page.
  useEffect(() => { localStorage.setItem("epgahondo_students", JSON.stringify(students)); }, [students]);
  useEffect(() => { localStorage.setItem("epgahondo_teachers", JSON.stringify(teachers)); }, [teachers]);
  useEffect(() => { localStorage.setItem("epgahondo_attendance", JSON.stringify(attendance)); }, [attendance]);
  useEffect(() => { localStorage.setItem("epgahondo_results", JSON.stringify(results)); }, [results]);
  useEffect(() => { localStorage.setItem("epgahondo_payments", JSON.stringify(payments)); }, [payments]);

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

    if (!newUserName.trim() || !newUserEmail.trim()) {
      return showMessage("Enter the user's full name and email.");
    }

    if (users.some(u => u.email?.toLowerCase() === newUserEmail.toLowerCase())) {
      return showMessage("Email already exists.");
    }

    const account = {
      id: Date.now(),
      name: newUserName.trim(),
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


  // ADMIN: change a staff member's role (the primary Admin account is protected).
  function updateUserRole(id, nextRole) {
    if (user?.role !== "Admin") return showMessage("Only Admin can change user roles.");
    if (nextRole === "Admin") return showMessage("A second Admin cannot be created from this screen.");
    setUsers(old => old.map(u => u.id === id && u.role !== "Admin" ? { ...u, role: nextRole } : u));
    showMessage("User role updated.");
  }

  function deleteUser(id) {
    if (user?.role !== "Admin") return showMessage("Only Admin can delete user accounts.");
    const target = users.find(u => u.id === id);
    if (!target || target.role === "Admin") return showMessage("The main Admin account cannot be deleted here.");
    if (window.confirm(`Delete account for ${target.name}?`)) {
      setUsers(old => old.filter(u => u.id !== id));
      showMessage("User account deleted.");
    }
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
        .sidebar nav {
          display: flex;
          flex-direction: column;
          gap: 3px;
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
            grid-template-columns: repeat(2,minmax(0,1fr));
            gap: 4px;
          }
          .menu { min-width: 0; }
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
              {(navigationByRole[user.role] || navigationByRole.Student).map(([label, target, icon]) => (
                <button
                  type="button"
                  key={`${label}-${target}`}
                  className={`menu ${section === target ? "active" : ""}`}
                  title={`Open ${label}`}
                  onClick={() => {
                    setSection(target);
                    setMessage("");
                  }}
                >
                  <span aria-hidden="true">{icon}</span> &nbsp; {label}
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
                <>
                  <div className="welcome">
                    <h2>Welcome, {user.name}!</h2>
                    <p>E.P GAHONDO School Management Dashboard</p>
                  </div>
                  <div className="stats">
                    {card("Total Students", students.length, "🎓")}
                    {card("Teachers", teachers.length, "👨‍🏫")}
                    {card("Classes", classes.length, "🏫")}
                    {card("Attendance", attendance.length, "📋")}
                  </div>
                  <div className="panel">
                    <h3>School Information</h3>
                    <p><b>School:</b> E.P GAHONDO</p>
                    <p><b>Location:</b> Nyabihu, Rwanda</p>
                    <p><b>Academic Year:</b> 2026 - 2027</p>
                    <p><b>Logged in as:</b> {user.role}</p>
                  </div>
                  <div className="panel">
                    <h3>{user.role} Dashboard</h3>
                    <p>{({
                      Admin: "Full school administration: manage every module, user account, role, school record and system setting.",
                      Headteacher: "Monitor teaching, staff, classes, attendance, examinations, results and school reports.",
                      Teacher: "Manage class activities, mark attendance and enter or review student results.",
                      Accountant: "Record school-fee payments and monitor fee and financial reports.",
                      Secretary: "Register students and maintain school, teacher and parent records.",
                      Parent: "Follow your linked child's attendance and examination results.",
                      Student: "View your own classes, attendance and examination results."
                    })[user.role] || "Your school workspace."}</p>
                    <h4>Modules you can access</h4>
                    {allowedMenus.map(m => <span key={m} className="role-tag" style={{ margin: 5 }}>{m}</span>)}
                  </div>
                  {user.role === "Admin" && <div className="panel">
                    <h3>Administration Overview</h3>
                    <p><b>Registered accounts:</b> {users.length}</p>
                    <p><b>Students:</b> {students.length} &nbsp; <b>Teachers:</b> {teachers.length}</p>
                    <p><b>Attendance records:</b> {attendance.length} &nbsp; <b>Results:</b> {results.length}</p>
                    <p><b>Fees collected:</b> {payments.reduce((sum, p) => sum + Number(p.amount || 0), 0).toLocaleString()} RWF</p>
                    <p>Use <b>Users</b> to create staff accounts and manage roles. Use <b>Settings</b> to change your own login details.</p>
                  </div>}
                </>
              )}

              {section === "My Profile" && user.role === "Student" && (
                <div className="panel">
                  <h2>My Student Profile</h2>
                  <p><b>Name:</b> {user.name}</p>
                  <p><b>Username:</b> {user.username || "Not set"}</p>
                  <p><b>Account role:</b> Student</p>
                  <p className="message">Student personal records can be connected to the school database by the administrator.</p>
                </div>
              )}

              {section === "My Children" && user.role === "Parent" && (
                <div className="panel">
                  <h2>My Children</h2>
                  <p>This page is reserved for children linked to your parent account.</p>
                  <p className="message">No child has been linked to this account yet. Please contact the school administrator or secretary.</p>
                </div>
              )}

              {(section === "My Attendance" || section === "My Results") &&
                (user.role === "Parent" || user.role === "Student") && (
                <div className="panel">
                  <h2>{section === "My Attendance" ? "My Attendance" : "My Results"}</h2>
                  <p>These records will show only the student or children connected to this account.</p>
                  <p className="message">Your school account must first be linked to the correct student record. Contact the school administrator if this page is empty.</p>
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
                    <p>Passwords are never displayed. The main Admin account is protected; only Admin can change staff roles or delete staff accounts.</p>
                    <div className="table-wrap">
                      <table>
                        <thead><tr>
                          <th>Name</th><th>Username</th><th>Email</th><th>Role</th><th>Actions</th>
                        </tr></thead>
                        <tbody>
                          {users.map(u =>
                            <tr key={u.id}>
                              <td>{u.name}</td>
                              <td>{u.role === "Admin" ? "Protected" : u.username}</td>
                              <td>{u.role === "Admin" ? "Protected administrator account" : u.email}</td>
                              <td>
                                {u.role === "Admin" ? <><span className="role-tag">Admin</span><strong style={{ marginLeft: 8 }}>Main Administrator</strong></> :
                                  <select value={u.role} onChange={e => updateUserRole(u.id, e.target.value)}>
                                    {roles.filter(r => r !== "Admin").map(r => <option key={r} value={r}>{r}</option>)}
                                  </select>}
                              </td>
                              <td>{u.role !== "Admin" && <button type="button" className="delete" onClick={() => deleteUser(u.id)}>Delete</button>}</td>
                            </tr>
                          )}
                          {users.length === 0 && (
                            <tr><td colSpan="5">No user accounts found.</td></tr>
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