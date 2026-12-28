
import React, { useState } from "react";
import {
  HeartPulse, LayoutDashboard, Users, CalendarDays,
  FileText, Pill, Bot, ClipboardList, Settings,
  Bell, Search, Menu, ChevronDown, Plus, ArrowUpRight,
  TrendingUp, TrendingDown, Clock, CheckCircle2,
  AlertCircle, MoreHorizontal, Activity, Stethoscope,
  Upload, Send, X, Download, Eye, Filter,
  UserRound, CalendarCheck, Sparkles, Package,
  LogOut, ShieldCheck, Trash2, ArrowUpRightFromSquare
} from "lucide-react";
import {
  ResponsiveContainer, AreaChart, Area, XAxis, YAxis,
  CartesianGrid, Tooltip, BarChart, Bar
} from "recharts";

const chartData = [
  { day: "Mon", patients: 34, appointments: 21 },
  { day: "Tue", patients: 48, appointments: 29 },
  { day: "Wed", patients: 39, appointments: 26 },
  { day: "Thu", patients: 65, appointments: 38 },
  { day: "Fri", patients: 52, appointments: 31 },
  { day: "Sat", patients: 72, appointments: 45 },
  { day: "Sun", patients: 45, appointments: 28 }
];

const initialPatients = [
  { id: 1, name: "Rahul Sharma", email: "rahul@example.com", age: 24, gender: "Male", department: "General Medicine", status: "Active", initials: "RS", color: "blue" },
  { id: 2, name: "Priya Verma", email: "priya@example.com", age: 32, gender: "Female", department: "Cardiology", status: "Active", initials: "PV", color: "purple" },
  { id: 3, name: "Aman Singh", email: "aman@example.com", age: 45, gender: "Male", department: "Endocrinology", status: "Active", initials: "AS", color: "orange" },
  { id: 4, name: "Sneha Gupta", email: "sneha@example.com", age: 28, gender: "Female", department: "Neurology", status: "Inactive", initials: "SG", color: "pink" },
  { id: 5, name: "Karan Mehta", email: "karan@example.com", age: 39, gender: "Male", department: "Orthopedics", status: "Active", initials: "KM", color: "green" }
];

const initialAppointments = [
  { id: 1, patient: "Rahul Sharma", doctor: "Dr. Ananya Rao", department: "General Medicine", date: "2026-12-26", time: "09:00 AM", status: "Confirmed" },
  { id: 2, patient: "Priya Verma", doctor: "Dr. Arjun Mehta", department: "Cardiology", date: "2026-12-26", time: "10:30 AM", status: "Pending" },
  { id: 3, patient: "Aman Singh", doctor: "Dr. Ananya Rao", department: "Endocrinology", date: "2026-12-27", time: "11:00 AM", status: "Confirmed" },
  { id: 4, patient: "Sneha Gupta", doctor: "Dr. Meera Shah", department: "Neurology", date: "2026-12-27", time: "02:00 PM", status: "Cancelled" }
];

const initialMedicines = [
  { id: 1, name: "Paracetamol 500mg", category: "Pain Relief", stock: 120, expiry: "2027-05-20", price: 25 },
  { id: 2, name: "Vitamin C Tablets", category: "Supplements", stock: 15, expiry: "2027-01-15", price: 80 },
  { id: 3, name: "Antiseptic Solution", category: "First Aid", stock: 8, expiry: "2026-12-30", price: 110 },
  { id: 4, name: "Bandage Roll", category: "Medical Supplies", stock: 75, expiry: "2028-08-12", price: 35 },
  { id: 5, name: "Saline Solution", category: "General", stock: 42, expiry: "2027-09-10", price: 65 }
];

const menuItems = [
  { label: "Overview", icon: LayoutDashboard, section: "WORKSPACE" },
  { label: "Patients", icon: Users },
  { label: "Appointments", icon: CalendarDays },
  { label: "Medical Reports", icon: FileText, section: "AI & INTELLIGENCE" },
  { label: "AI Assistant", icon: Bot },
  { label: "Clinical Notes", icon: ClipboardList, section: "MANAGEMENT" },
  { label: "Pharmacy", icon: Pill },
];

function App() {
  const [page, setPage] = useState("Overview");
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [mobileMenu, setMobileMenu] = useState(false);
  const [role, setRole] = useState("Administrator");
  const [patients, setPatients] = useState(initialPatients);
  const [appointments, setAppointments] = useState(initialAppointments);
  const [medicines, setMedicines] = useState(initialMedicines);
  const [search, setSearch] = useState("");
  const [modal, setModal] = useState("");
  const [notifications, setNotifications] = useState(false);

  const navigate = (name) => {
    setPage(name);
    setMobileMenu(false);
    setSearch("");
  };

  const addPatient = (data) => {
    const name = data.name.trim();
    if (!name) return;
    setPatients(prev => [...prev, {
      id: Date.now(),
      name,
      email: data.email,
      age: data.age,
      gender: data.gender,
      department: data.department,
      status: "Active",
      initials: name.split(" ").map(x => x[0]).slice(0,2).join("").toUpperCase(),
      color: "blue"
    }]);
    setModal("");
  };

  const addAppointment = (data) => {
    setAppointments(prev => [...prev, {
      id: Date.now(),
      ...data,
      status: "Pending"
    }]);
    setModal("");
    navigate("Appointments");
  };

  const updateAppointment = (id, status) => {
    setAppointments(prev => prev.map(a => a.id === id ? {...a, status} : a));
  };

  const addMedicine = (data) => {
    setMedicines(prev => [...prev, {
      id: Date.now(),
      name: data.name,
      category: data.category,
      stock: Number(data.stock),
      expiry: data.expiry,
      price: Number(data.price)
    }]);
    setModal("");
  };

  const filteredPatients = patients.filter(p =>
    `${p.name} ${p.email} ${p.department}`.toLowerCase().includes(search.toLowerCase())
  );

  const filteredAppointments = appointments.filter(a =>
    `${a.patient} ${a.doctor} ${a.department}`.toLowerCase().includes(search.toLowerCase())
  );

  const filteredMedicines = medicines.filter(m =>
    `${m.name} ${m.category}`.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="app-shell">
      <aside className={`sidebar ${sidebarOpen ? "" : "sidebar-mini"} ${mobileMenu ? "mobile-visible" : ""}`}>
        <div className="logo-area">
          <div className="logo-mark"><HeartPulse size={23}/></div>
          {sidebarOpen && <div className="logo-name">MediFlow<span> AI</span></div>}
          <button className="sidebar-close" onClick={() => setMobileMenu(false)}><X size={18}/></button>
        </div>

        <div className="workspace-switch">
          <div className="workspace-icon"><Activity size={19}/></div>
          {sidebarOpen && <div><b>City Care Hospital</b><small>Healthcare workspace</small></div>}
          {sidebarOpen && <ChevronDown size={15} className="workspace-arrow"/>}
        </div>

        <nav className="sidebar-navigation">
          {menuItems.map((item, i) => (
            <React.Fragment key={item.label}>
              {item.section && <div className="nav-section">{sidebarOpen ? item.section : ""}</div>}
              <button
                className={`nav-link ${page === item.label ? "nav-active" : ""}`}
                onClick={() => navigate(item.label)}
                title={item.label}
              >
                <item.icon size={19}/>
                {sidebarOpen && <span>{item.label}</span>}
                {item.label === "AI Assistant" && sidebarOpen && <span className="ai-tag">AI</span>}
              </button>
            </React.Fragment>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <div className="support-card">
            <div className="support-icon"><ShieldCheck size={20}/></div>
            {sidebarOpen && <div><b>Secure workspace</b><small>Demo environment</small></div>}
          </div>
          <button className="nav-link" onClick={() => setPage("Settings")}><Settings size={19}/>{sidebarOpen && "Settings"}</button>
          <button className="nav-link" onClick={() => setPage("Home")}><LogOut size={19}/>{sidebarOpen && "Exit dashboard"}</button>
          {sidebarOpen && <div className="sidebar-version">MEDIFLOW AI · VERSION 1.0</div>}
        </div>
      </aside>

      <main className="main-content">
        <header className="top-header">
          <div className="header-left">
            <button className="icon-button menu-button" onClick={() => window.innerWidth <= 800 ? setMobileMenu(!mobileMenu) : setSidebarOpen(!sidebarOpen)}><Menu size={20}/></button>
            <div className="breadcrumb"><span>Workspace</span><span>/</span><b>{page}</b></div>
          </div>
          <div className="header-right">
            <div className="header-search">
              <Search size={17}/>
              <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search records..." />
              <kbd>⌘ K</kbd>
            </div>
            <div className="notification-wrap">
              <button className="icon-button notification-button" onClick={() => setNotifications(!notifications)}>
                <Bell size={19}/><span className="notification-dot"/>
              </button>
              {notifications && <div className="notification-popover"><b>Notifications</b><p>Low stock: Antiseptic Solution</p><p>2 appointments need review</p><button onClick={() => setNotifications(false)}>Close</button></div>}
            </div>
            <div className="header-divider"/>
            <div className="user-profile">
              <div className="user-avatar">AD</div>
              <div className="user-info"><b>Admin User</b><small>{role}</small></div>
              <select aria-label="Demo role" value={role} onChange={e => setRole(e.target.value)}>
                <option>Administrator</option>
                <option>Doctor</option>
                <option>Patient</option>
                <option>Pharmacist</option>
              </select>
            </div>
          </div>
        </header>

        <div className="content-area">
          {page === "Overview" && <Dashboard patients={patients} appointments={appointments} medicines={medicines} navigate={navigate}/>}
          {page === "Patients" && <Patients patients={filteredPatients} onAdd={() => setModal("patient")}/>}
          {page === "Appointments" && <Appointments appointments={filteredAppointments} patients={patients} onAdd={() => setModal("appointment")} onUpdate={updateAppointment}/>}
          {page === "Medical Reports" && <Reports/>}
          {page === "AI Assistant" && <Assistant/>}
          {page === "Pharmacy" && <Pharmacy medicines={filteredMedicines} onAdd={() => setModal("medicine")} setMedicines={setMedicines}/>}
          {page === "Clinical Notes" && <ClinicalNotes patients={patients}/>}
          {page === "Settings" && <SettingsPage role={role}/>}
          {page === "Home" && <HomePage navigate={navigate}/>}
        </div>

        <footer className="app-footer">
          <span>© 2026 MediFlow AI. All rights reserved.</span>
          <span><span className="footer-dot"/> All systems operational <span className="footer-separator">·</span> Demo environment</span>
        </footer>
      </main>

      {modal && <Modal title={modal === "patient" ? "Register new patient" : modal === "appointment" ? "Create appointment" : "Add medicine"} onClose={() => setModal("")}>
        {modal === "patient" && <PatientForm onSubmit={addPatient}/>}
        {modal === "appointment" && <AppointmentForm patients={patients} onSubmit={addAppointment}/>}
        {modal === "medicine" && <MedicineForm onSubmit={addMedicine}/>}
      </Modal>}
    </div>
  );
}

function PageTitle({ eyebrow, title, subtitle, action }) {
  return (
    <div className="page-title-row">
      <div><div className="eyebrow">{eyebrow}</div><h1>{title}</h1><p>{subtitle}</p></div>
      {action}
    </div>
  );
}

function Dashboard({ patients, appointments, medicines, navigate }) {
  const confirmed = appointments.filter(a => a.status === "Confirmed").length;
  const lowStock = medicines.filter(m => m.stock < 20).length;

  return (
    <div className="page-container">
      <PageTitle eyebrow="MONDAY, DECEMBER 26, 2026" title="Good morning, Admin 👋" subtitle="Here's what's happening across your healthcare workspace today."
        action={<button className="primary-button" onClick={() => navigate("Appointments")}><Plus size={17}/> New appointment</button>}
      />

      <div className="welcome-banner">
        <div className="welcome-copy"><div className="welcome-pill"><Sparkles size={13}/> MEDIFLOW INTELLIGENCE</div><h2>Better care starts with<br/> smarter workflows.</h2><p>Manage patients, streamline operations and organize your healthcare workspace in one place.</p><button onClick={() => navigate("AI Assistant")}>Explore AI assistant <ArrowUpRight size={16}/></button></div>
        <div className="welcome-art"><div className="art-circle"><HeartPulse size={78}/></div><div className="art-chip chip-one"><Activity size={17}/> Intelligent care</div><div className="art-chip chip-two"><CheckCircle2 size={17}/> Connected records</div></div>
      </div>

      <div className="section-heading-row"><div><h2>Overview</h2><p>Your hospital at a glance</p></div><button className="text-button">Last 7 days <ChevronDown size={15}/></button></div>

      <div className="stats-grid">
        <StatCard title="Total patients" value={patients.length.toLocaleString()} change="Current records" icon={Users} tone="blue"/>
        <StatCard title="Appointments" value={appointments.length.toString()} change={`${confirmed} confirmed`} icon={CalendarDays} tone="purple"/>
        <StatCard title="Medical reports" value="24" change="Sample data" icon={FileText} tone="orange"/>
        <StatCard title="Low stock alerts" value={lowStock.toString()} change="Requires attention" icon={Package} tone="green"/>
      </div>

      <div className="analytics-grid">
        <div className="surface-card chart-card">
          <div className="card-heading"><div><h3>Patient activity</h3><p>Weekly patient registrations and appointments</p></div><button className="more-button"><MoreHorizontal/></button></div>
          <div className="chart-legend"><span><i className="legend-blue"/> Patients</span><span><i className="legend-purple"/> Appointments</span></div>
          <div className="chart-area"><ResponsiveContainer width="100%" height="100%"><AreaChart data={chartData}><defs><linearGradient id="patientFill" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#3686d8" stopOpacity={0.2}/><stop offset="100%" stopColor="#3686d8" stopOpacity={0}/></linearGradient></defs><CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#edf1f6"/><XAxis dataKey="day" axisLine={false} tickLine={false} tick={{fill:"#94a3b8",fontSize:11}}/><YAxis axisLine={false} tickLine={false} tick={{fill:"#94a3b8",fontSize:11}}/><Tooltip/><Area type="monotone" dataKey="patients" stroke="#3686d8" strokeWidth={2.5} fill="url(#patientFill)"/><Area type="monotone" dataKey="appointments" stroke="#9272dc" strokeWidth={2.5} fill="transparent"/></AreaChart></ResponsiveContainer></div>
        </div>
        <div className="surface-card department-card">
          <div className="card-heading"><div><h3>Department activity</h3><p>Sample appointment distribution</p></div><MoreHorizontal size={20}/></div>
          <div className="department-chart"><ResponsiveContainer width="100%" height="100%"><BarChart data={[{name:"General",value:45},{name:"Cardio",value:32},{name:"Neuro",value:24},{name:"Ortho",value:39}]}><CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#edf1f6"/><XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill:"#94a3b8",fontSize:10}}/><YAxis hide/><Tooltip/><Bar dataKey="value" fill="#4b91d5" radius={[5,5,0,0]} barSize={23}/></BarChart></ResponsiveContainer></div>
          <div className="department-note"><Activity size={15}/> Illustrative sample data</div>
        </div>
      </div>

      <div className="bottom-grid">
        <div className="surface-card">
          <div className="card-heading"><div><h3>Recent appointments</h3><p>Latest activity in your hospital</p></div><button className="text-button" onClick={() => navigate("Appointments")}>View all <ArrowUpRight size={15}/></button></div>
          <div className="appointment-list">
            {appointments.slice(0,4).map(a => <div className="appointment-item" key={a.id}><div className="patient-avatar">{a.patient.split(" ").map(x=>x[0]).join("")}</div><div className="appointment-person"><b>{a.patient}</b><small>{a.doctor}</small></div><div className="appointment-time"><b>{a.time}</b><small>{a.date}</small></div><Status value={a.status}/></div>)}
          </div>
        </div>
        <div className="surface-card quick-card">
          <div className="card-heading"><div><h3>Quick actions</h3><p>Get things done faster</p></div></div>
          <button onClick={() => navigate("Patients")}><span className="quick-icon blue-tone"><Users/></span><span><b>Patient records</b><small>Manage patient information</small></span><ArrowUpRight size={16}/></button>
          <button onClick={() => navigate("Medical Reports")}><span className="quick-icon purple-tone"><FileText/></span><span><b>Analyze a report</b><small>Open medical report workspace</small></span><ArrowUpRight size={16}/></button>
          <button onClick={() => navigate("AI Assistant")}><span className="quick-icon orange-tone"><Bot/></span><span><b>AI assistant</b><small>Explore intelligent assistance</small></span><ArrowUpRight size={16}/></button>
        </div>
      </div>

      <div className="safety-notice"><ShieldCheck size={19}/><div><b>Responsible healthcare technology</b><p>MediFlow AI is currently a demonstration platform. AI-generated information is not a substitute for professional medical judgement.</p></div></div>
    </div>
  );
}

function StatCard({title,value,change,icon:Icon,tone}) {
  return <div className="stat-card"><div className={`stat-icon ${tone}`}><Icon size={21}/></div><div className="stat-label">{title}</div><div className="stat-value">{value}</div><div className="stat-change"><TrendingUp size={13}/>{change}</div></div>;
}

function Status({value}) {
  const cls = value === "Confirmed" || value === "Active" ? "success" : value === "Pending" ? "warning" : value === "Cancelled" ? "danger" : "neutral";
  return <span className={`status-badge ${cls}`}><i/>{value}</span>;
}

function Patients({patients,onAdd}) {
  return <div className="page-container">
    <PageTitle eyebrow="HOSPITAL MANAGEMENT" title="Patients" subtitle="Manage patient profiles and organize medical records."
      action={<button className="primary-button" onClick={onAdd}><Plus size={17}/> Add patient</button>}/>
    <div className="stats-grid compact-stats"><StatCard title="Total patients" value={patients.length} change="Records in current view" icon={Users} tone="blue"/><StatCard title="Active patients" value={patients.filter(p=>p.status==="Active").length} change="Currently active" icon={Activity} tone="green"/><StatCard title="Departments" value="5" change="Available departments" icon={Stethoscope} tone="purple"/><StatCard title="New registrations" value="12" change="Illustrative sample" icon={UserRound} tone="orange"/></div>
    <div className="surface-card table-surface"><div className="table-toolbar"><div><h3>Patient directory</h3><p>{patients.length} patient records found</p></div><button className="secondary-button"><Filter size={16}/> Filters</button></div>
      <div className="table-scroll"><table><thead><tr><th>PATIENT</th><th>AGE / GENDER</th><th>DEPARTMENT</th><th>EMAIL</th><th>STATUS</th><th>ACTION</th></tr></thead><tbody>
        {patients.map(p=><tr key={p.id}><td><div className="table-person"><div className={`person-avatar ${p.color}`}>{p.initials}</div><b>{p.name}</b></div></td><td>{p.age} / {p.gender}</td><td>{p.department}</td><td>{p.email}</td><td><Status value={p.status}/></td><td><button className="row-action" title="View record"><Eye size={17}/></button></td></tr>)}
        {patients.length===0&&<tr><td colSpan="6" className="empty-state">No matching patients found.</td></tr>}
      </tbody></table></div>
    </div>
  </div>;
}

function Appointments({appointments,patients,onAdd,onUpdate}) {
  return <div className="page-container">
    <PageTitle eyebrow="SCHEDULING & OPERATIONS" title="Appointments" subtitle="Schedule consultations and manage your appointment calendar."
      action={<button className="primary-button" onClick={onAdd}><Plus size={17}/> Book appointment</button>}/>
    <div className="stats-grid compact-stats"><StatCard title="Total appointments" value={appointments.length} change="All records" icon={CalendarDays} tone="blue"/><StatCard title="Confirmed" value={appointments.filter(a=>a.status==="Confirmed").length} change="Ready for consultation" icon={CheckCircle2} tone="green"/><StatCard title="Pending" value={appointments.filter(a=>a.status==="Pending").length} change="Awaiting review" icon={Clock} tone="orange"/><StatCard title="Cancelled" value={appointments.filter(a=>a.status==="Cancelled").length} change="Cancelled records" icon={AlertCircle} tone="purple"/></div>
    <div className="surface-card table-surface"><div className="table-toolbar"><div><h3>Appointment schedule</h3><p>Manage bookings and consultation status</p></div><span className="date-indicator"><CalendarDays size={15}/> December 2026</span></div>
      <div className="table-scroll"><table><thead><tr><th>PATIENT</th><th>DOCTOR</th><th>DEPARTMENT</th><th>DATE</th><th>TIME</th><th>STATUS</th><th>ACTION</th></tr></thead><tbody>
        {appointments.map(a=><tr key={a.id}><td><b>{a.patient}</b></td><td>{a.doctor}</td><td>{a.department}</td><td>{a.date}</td><td>{a.time}</td><td><Status value={a.status}/></td><td><select className="table-select" value={a.status} onChange={e=>onUpdate(a.id,e.target.value)}><option>Pending</option><option>Confirmed</option><option>Cancelled</option></select></td></tr>)}
      </tbody></table></div>
    </div>
  </div>;
}

function Reports() {
  const [file,setFile] = useState(null);
  const [prepared,setPrepared] = useState(false);
  return <div className="page-container">
    <PageTitle eyebrow="AI & INTELLIGENCE" title="Medical report analyzer" subtitle="A workspace for extracting and organizing medical document information."/>
    <div className="report-intro"><div className="report-ai-icon"><Sparkles size={25}/></div><div><h2>Understand medical documents more clearly.</h2><p>Upload a medical report to prepare it for OCR extraction and AI-assisted summarization.</p></div></div>
    <div className="report-workspace">
      <div className="surface-card upload-panel"><div className="upload-illustration"><Upload size={29}/></div><h3>Upload medical document</h3><p>Choose a PDF, PNG or JPG file from your device.</p><label className="file-picker"><input type="file" accept=".pdf,.png,.jpg,.jpeg" onChange={e=>{setFile(e.target.files[0]);setPrepared(false);}}/><Upload size={17}/> Browse files</label>{file&&<div className="selected-file"><FileText size={17}/><span>{file.name}</span><button onClick={()=>setFile(null)}><X size={15}/></button></div>}<button className="primary-button full-width" disabled={!file} onClick={()=>setPrepared(true)}>Prepare document <ArrowUpRight size={16}/></button>{prepared&&<div className="inline-success"><CheckCircle2 size={16}/> File selected. Backend processing is not connected yet.</div>}<small>Supported formats: PDF, JPG, PNG · Demo file size limit: 10 MB</small></div>
      <div className="surface-card analysis-panel"><div className="card-heading"><div><h3>Analysis pipeline</h3><p>How your document will be processed</p></div><Sparkles size={20}/></div>{[{n:"01",title:"Document extraction",desc:"OCR identifies text and report sections."},{n:"02",title:"Information structuring",desc:"Organize values, units and reference ranges."},{n:"03",title:"AI-assisted summary",desc:"Prepare an understandable, source-linked summary."},{n:"04",title:"Professional review",desc:"A qualified clinician checks the results."}].map(s=><div className="pipeline-step" key={s.n}><div>{s.n}</div><section><b>{s.title}</b><small>{s.desc}</small></section><CheckCircle2 size={17}/></div>)}</div>
    </div>
    <div className="safety-notice"><ShieldCheck size={19}/><div><b>Medical safety</b><p>This interface does not interpret or diagnose medical conditions. Do not upload real patient documents until secure backend storage, access control and privacy safeguards are implemented.</p></div></div>
  </div>;
}

function Assistant() {
  const [input,setInput] = useState("");
  const [messages,setMessages] = useState([{from:"ai",text:"Hello! I'm MediFlow AI. I can help explain general healthcare terms, guide you around the platform and assist with administrative tasks. What would you like help with?"}]);
  const send = (e) => {
    e.preventDefault();
    if(!input.trim()) return;
    setMessages(prev=>[...prev,{from:"user",text:input},{from:"ai",text:"Thanks for your question. This is a frontend demonstration, so I haven't connected a real AI model yet. Once the backend is integrated, I can provide general information and platform assistance. I cannot diagnose or prescribe medication."}]);
    setInput("");
  };
  return <div className="page-container">
    <PageTitle eyebrow="AI & INTELLIGENCE" title="MediFlow AI assistant" subtitle="A conversational interface for general information and healthcare workflow assistance."/>
    <div className="assistant-layout">
      <div className="surface-card assistant-main"><div className="assistant-top"><div className="assistant-logo"><Bot size={23}/></div><div><b>MediFlow Assistant</b><small><i/> Demo mode · Backend not connected</small></div><span className="ai-tag">AI POWERED DESIGN</span></div>
        <div className="chat-window">{messages.map((m,i)=><div key={i} className={`chat-message ${m.from==="user"?"chat-user":""}`}><div className="chat-avatar">{m.from==="ai"?<Bot size={17}/>:<UserRound size={17}/>}</div><div><b>{m.from==="ai"?"MediFlow AI":"You"}</b><p>{m.text}</p></div></div>)}</div>
        <form className="chat-compose" onSubmit={send}><input value={input} onChange={e=>setInput(e.target.value)} placeholder="Ask a general question..."/><button className="primary-button" type="submit"><Send size={17}/></button></form>
        <div className="chat-disclaimer">For general information only. Not for emergencies, diagnosis or treatment decisions.</div>
      </div>
      <div className="surface-card assistant-side"><h3>Suggested topics</h3>{["Explain common medical terms","How do I book an appointment?","How to upload a medical report?","Hospital department information"].map((x,i)=><button key={i} onClick={()=>setInput(x)}><Sparkles size={15}/>{x}<ArrowUpRight size={14}/></button>)}<div className="safety-mini"><ShieldCheck size={19}/><p>Clinical decisions must always be reviewed by qualified professionals.</p></div></div>
    </div>
  </div>;
}

function Pharmacy({medicines,onAdd,setMedicines}) {
  return <div className="page-container">
    <PageTitle eyebrow="INVENTORY MANAGEMENT" title="Pharmacy" subtitle="Monitor medicine stock, expiry dates and inventory levels."
      action={<button className="primary-button" onClick={onAdd}><Plus size={17}/> Add medicine</button>}/>
    <div className="stats-grid compact-stats"><StatCard title="Inventory items" value={medicines.length} change="Registered products" icon={Package} tone="blue"/><StatCard title="Low stock" value={medicines.filter(m=>m.stock<20).length} change="Below 20 units" icon={AlertCircle} tone="orange"/><StatCard title="Available stock" value={medicines.reduce((a,m)=>a+m.stock,0)} change="Total units" icon={Pill} tone="green"/><StatCard title="Categories" value={new Set(medicines.map(m=>m.category)).size} change="Inventory categories" icon={ClipboardList} tone="purple"/></div>
    <div className="surface-card table-surface"><div className="table-toolbar"><div><h3>Medicine inventory</h3><p>Inventory and expiry overview</p></div><button className="secondary-button"><Filter size={16}/> Filter</button></div>
      <div className="table-scroll"><table><thead><tr><th>MEDICINE</th><th>CATEGORY</th><th>STOCK</th><th>EXPIRY DATE</th><th>UNIT PRICE</th><th>STATUS</th><th>ACTION</th></tr></thead><tbody>
        {medicines.map(m=><tr key={m.id}><td><b>{m.name}</b></td><td>{m.category}</td><td><b>{m.stock}</b> units</td><td>{m.expiry}</td><td>₹{m.price}</td><td><Status value={m.stock<20?"Pending":"Active"}/></td><td><button className="row-action" onClick={()=>setMedicines(prev=>prev.map(x=>x.id===m.id?{...x,stock:x.stock+10}:x))} title="Add 10 units"><Plus size={17}/></button></td></tr>)}
      </tbody></table></div>
    </div>
    <div className="safety-notice"><AlertCircle size={19}/><div><b>Inventory reminder</b><p>Low-stock products need pharmacist review. This demo does not validate prescriptions or authorize medicine dispensing.</p></div></div>
  </div>;
}

function ClinicalNotes({patients}) {
  const [patient,setPatient] = useState("");
  const [notes,setNotes] = useState("");
  const [saved,setSaved] = useState(false);
  return <div className="page-container"><PageTitle eyebrow="CLINICAL WORKSPACE" title="Clinical documentation" subtitle="Prepare structured consultation drafts for professional review."/>
    <div className="clinical-grid"><div className="surface-card clinical-form"><h3>New consultation draft</h3><p>Enter clinician-provided information.</p><label>Patient reference</label><select value={patient} onChange={e=>setPatient(e.target.value)}><option value="">Select patient</option>{patients.map(p=><option key={p.id}>{p.name}</option>)}</select><label>Consultation date</label><input type="date" defaultValue="2026-12-26"/><label>Consultation notes</label><textarea rows="9" value={notes} onChange={e=>{setNotes(e.target.value);setSaved(false);}} placeholder="Enter consultation notes provided by a qualified clinician..."/><button className="primary-button" onClick={()=>setSaved(true)} disabled={!patient||!notes.trim()}><FileText size={16}/> Save local draft</button>{saved&&<div className="inline-success"><CheckCircle2 size={16}/> Draft saved in this page session.</div>}</div>
      <div className="surface-card documentation-info"><div className="quick-icon purple-tone"><Sparkles/></div><h3>AI documentation workflow</h3><p>When connected to the backend, AI can help organize clinician-provided notes into structured sections.</p>{["Consultation overview","Patient history","Clinician observations","Follow-up instructions"].map(x=><div className="doc-row" key={x}><CheckCircle2 size={16}/>{x}</div>)}<div className="safety-mini"><ShieldCheck size={19}/><p>AI-generated clinical documentation must be checked and approved by the treating clinician.</p></div></div></div>
  </div>;
}

function SettingsPage({role}) {
  return <div className="page-container"><PageTitle eyebrow="PREFERENCES" title="Settings" subtitle="Application workspace configuration."/><div className="surface-card settings-card"><h3>Workspace information</h3><p>Hospital: City Care Hospital</p><p>Current demonstration role: {role}</p><p>Application: MediFlow AI</p><div className="safety-notice"><ShieldCheck/><div><b>Security configuration pending</b><p>Production authentication, permissions, encryption and audit logging will be implemented in the backend stage.</p></div></div></div></div>;
}

function HomePage({navigate}) {
  return <div className="page-container"><PageTitle eyebrow="MEDIFLOW AI" title="Welcome to your workspace" subtitle="Your healthcare management platform is ready for exploration." action={<button className="primary-button" onClick={()=>navigate("Overview")}>Go to dashboard <ArrowUpRight size={16}/></button>}/><div className="welcome-banner"><div className="welcome-copy"><h2>One platform.<br/>Connected healthcare.</h2><p>Explore the modules available in this demonstration.</p><button onClick={()=>navigate("Overview")}>Open dashboard <ArrowUpRight size={16}/></button></div></div></div>;
}

function Modal({title,onClose,children}) {
  return <div className="modal-backdrop" onMouseDown={e=>{if(e.target===e.currentTarget)onClose();}}><div className="modal-card"><div className="modal-heading"><h2>{title}</h2><button className="icon-button" onClick={onClose}><X/></button></div>{children}</div></div>;
}

function PatientForm({onSubmit}) {
  const [data,setData] = useState({name:"",email:"",age:"",gender:"Male",department:"General Medicine"});
  const update = e=>setData({...data,[e.target.name]:e.target.value});
  return <form className="modal-form" onSubmit={e=>{e.preventDefault();onSubmit(data);}}>
    <label>Full name</label><input name="name" value={data.name} onChange={update} placeholder="Patient name" required/>
    <label>Email address</label><input name="email" type="email" value={data.email} onChange={update} placeholder="patient@example.com" required/>
    <div className="form-two"><div><label>Age</label><input name="age" type="number" min="0" max="120" value={data.age} onChange={update} required/></div><div><label>Gender</label><select name="gender" value={data.gender} onChange={update}><option>Male</option><option>Female</option><option>Other</option></select></div></div>
    <label>Department</label><select name="department" value={data.department} onChange={update}>{["General Medicine","Cardiology","Neurology","Endocrinology","Orthopedics"].map(x=><option key={x}>{x}</option>)}</select>
    <button className="primary-button full-width" type="submit">Register patient</button>
  </form>;
}

function AppointmentForm({patients,onSubmit}) {
  const [data,setData] = useState({patient:"",doctor:"Dr. Ananya Rao",department:"General Medicine",date:"2026-12-27",time:"10:00 AM"});
  const update = e=>setData({...data,[e.target.name]:e.target.value});
  return <form className="modal-form" onSubmit={e=>{e.preventDefault();onSubmit(data);}}>
    <label>Select patient</label><select name="patient" value={data.patient} onChange={update} required><option value="">Choose a patient</option>{patients.map(p=><option key={p.id}>{p.name}</option>)}</select>
    <label>Doctor</label><select name="doctor" value={data.doctor} onChange={update}><option>Dr. Ananya Rao</option><option>Dr. Arjun Mehta</option><option>Dr. Meera Shah</option></select>
    <label>Department</label><select name="department" value={data.department} onChange={update}>{["General Medicine","Cardiology","Neurology","Endocrinology","Orthopedics"].map(x=><option key={x}>{x}</option>)}</select>
    <div className="form-two"><div><label>Date</label><input name="date" type="date" value={data.date} onChange={update} required/></div><div><label>Time</label><input name="time" value={data.time} onChange={update} required/></div></div>
    <button className="primary-button full-width" type="submit">Create appointment</button>
  </form>;
}

function MedicineForm({onSubmit}) {
  const [data,setData] = useState({name:"",category:"General",stock:"0",expiry:"2027-12-31",price:"0"});
  const update = e=>setData({...data,[e.target.name]:e.target.value});
  return <form className="modal-form" onSubmit={e=>{e.preventDefault();onSubmit(data);}}>
    <label>Medicine name</label><input name="name" value={data.name} onChange={update} required placeholder="Medicine name"/>
    <label>Category</label><input name="category" value={data.category} onChange={update} required/>
    <div className="form-two"><div><label>Stock quantity</label><input name="stock" type="number" min="0" value={data.stock} onChange={update}/></div><div><label>Unit price (₹)</label><input name="price" type="number" min="0" value={data.price} onChange={update}/></div></div>
    <label>Expiry date</label><input name="expiry" type="date" value={data.expiry} onChange={update}/>
    <button className="primary-button full-width" type="submit">Add to inventory</button>
  </form>;
}

export default App;
