import React, { useState, useEffect } from "react";
import axiosInstance from "./utils/axiosInstance";

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;500;600;700;800&family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;1,9..40,300&display=swap');

  :root {
    --ink: #0d0f12;
    --ink-2: #1a1d24;
    --ink-3: #252933;
    --surface: #f4f3ef;
    --surface-2: #eceae4;
    --surface-3: #e0ddd5;
    --gold: #c9a84c;
    --gold-light: #e8c97a;
    --gold-dim: rgba(201,168,76,0.15);
    --red: #e05252;
    --green: #4caf7d;
    --white: #fafaf8;
    --text-main: #0d0f12;
    --text-muted: #6b6f7a;
    --text-faint: #a0a4af;
    --radius: 14px;
    --radius-sm: 8px;
    --transition: 0.2s cubic-bezier(0.4,0,0.2,1);
  }

  * { box-sizing: border-box; margin: 0; padding: 0; }

  body {
    font-family: 'DM Sans', sans-serif;
    background: var(--surface);
    color: var(--text-main);
    min-height: 100vh;
  }

  .app-shell {
    display: grid;
    grid-template-columns: 420px 1fr;
    min-height: 100vh;
  }

  /* ── SIDEBAR ── */
  .sidebar {
    background: var(--ink);
    padding: 0;
    display: flex;
    flex-direction: column;
    position: sticky;
    top: 0;
    height: 100vh;
    overflow: hidden;
  }

  .sidebar-header {
    padding: 38px 40px 30px;
    border-bottom: 1px solid rgba(255,255,255,0.06);
    background: var(--ink-2);
  }

  .brand-mark {
    display: flex;
    align-items: center;
    gap: 12px;
    margin-bottom: 6px;
  }

  .brand-icon {
    width: 38px;
    height: 38px;
    background: var(--gold);
    border-radius: 10px;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
  }

  .brand-name {
    font-family: 'Syne', sans-serif;
    font-size: 18px;
    font-weight: 700;
    color: var(--white);
    letter-spacing: -0.3px;
  }

  .brand-sub {
    font-size: 11px;
    color: var(--text-faint);
    letter-spacing: 0.8px;
    text-transform: uppercase;
    margin-top: 4px;
    padding-left: 50px;
  }

  .form-scroll {
    flex: 1;
    overflow-y: auto;
    padding: 40px 40px 40px;
    scrollbar-width: thin;
    scrollbar-color: rgba(255,255,255,0.1) transparent;
  }

  .form-scroll::-webkit-scrollbar { width: 4px; }
  .form-scroll::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.1); border-radius: 4px; }

  .section-label {
    font-family: 'Syne', sans-serif;
    font-size: 11px;
    font-weight: 600;
    color: var(--gold);
    letter-spacing: 1.5px;
    text-transform: uppercase;
    margin-bottom: 20px;
  }

  .form-mode-badge {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    font-size: 12px;
    font-weight: 500;
    padding: 5px 12px;
    border-radius: 20px;
    margin-bottom: 22px;
    background: var(--gold-dim);
    color: var(--gold-light);
    border: 1px solid rgba(201,168,76,0.2);
  }

  .mode-dot {
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: var(--gold);
    animation: pulse 2s infinite;
  }

  @keyframes pulse {
    0%,100% { opacity:1; transform:scale(1); }
    50% { opacity:0.5; transform:scale(0.8); }
  }

  /* Dark form fields */
  .field-group {
    display: flex;
    flex-direction: column;
    gap: 4px;
    margin-bottom: 16px;
  }

  .field-label {
    font-size: 11px;
    font-weight: 500;
    color: var(--text-faint);
    letter-spacing: 0.5px;
    text-transform: uppercase;
  }

  .field-input {
    width: 100%;
    padding: 11px 14px;
    background: rgba(255,255,255,0.05);
    border: 1px solid rgba(255,255,255,0.08);
    border-radius: var(--radius-sm);
    color: var(--white);
    font-family: 'DM Sans', sans-serif;
    font-size: 14px;
    outline: none;
    transition: var(--transition);
    -webkit-appearance: none;
  }

  .field-input:focus {
    border-color: var(--gold);
    background: rgba(201,168,76,0.06);
    box-shadow: 0 0 0 3px rgba(201,168,76,0.08);
  }

  .field-input::placeholder { color: rgba(255,255,255,0.2); }
  .field-input::-webkit-calendar-picker-indicator { filter: invert(0.5); }

  .field-input.has-error {
    border-color: var(--red);
    background: rgba(224,82,82,0.06);
  }

  select.field-input option { background: var(--ink-2); color: var(--white); }

  .field-error {
    font-size: 11px;
    color: #f08080;
    margin-top: 2px;
  }

  .fields-row { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; }

  /* Radio group */
  .radio-wrap {
    display: flex;
    gap: 10px;
    padding: 10px 14px;
    background: rgba(255,255,255,0.05);
    border: 1px solid rgba(255,255,255,0.08);
    border-radius: var(--radius-sm);
  }

  .radio-wrap.has-error { border-color: var(--red); }

  .radio-option {
    display: flex;
    align-items: center;
    gap: 7px;
    font-size: 13px;
    color: rgba(255,255,255,0.7);
    cursor: pointer;
  }

  .radio-option input[type="radio"] { accent-color: var(--gold); width: 15px; height: 15px; }

  /* Action buttons */
  .btn-row {
    display: flex;
    gap: 10px;
    margin-top: 24px;
    padding-top: 22px;
    border-top: 1px solid rgba(255,255,255,0.06);
  }

  .btn {
    flex: 1;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 7px;
    padding: 12px 16px;
    border-radius: var(--radius-sm);
    font-family: 'DM Sans', sans-serif;
    font-size: 13px;
    font-weight: 500;
    cursor: pointer;
    border: none;
    outline: none;
    transition: var(--transition);
  }

  .btn-primary {
    background: var(--gold);
    color: var(--ink);
    font-weight: 600;
  }

  .btn-primary:hover { background: var(--gold-light); transform: translateY(-1px); box-shadow: 0 6px 20px rgba(201,168,76,0.25); }
  .btn-primary:active { transform: translateY(0); }

  .btn-ghost {
    background: rgba(255,255,255,0.06);
    color: rgba(255,255,255,0.5);
    border: 1px solid rgba(255,255,255,0.08);
  }

  .btn-ghost:hover { background: rgba(255,255,255,0.1); color: rgba(255,255,255,0.75); }

  /* ── MAIN PANEL ── */
  .main-panel {
    display: flex;
    flex-direction: column;
    background: var(--surface);
    overflow: hidden;
  }

  .main-topbar {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 28px 40px 0;
    flex-shrink: 0;
  }

  .page-title {
    font-family: 'Syne', sans-serif;
    font-size: 28px;
    font-weight: 800;
    color: var(--ink);
    letter-spacing: -0.8px;
  }

  .page-title span { color: var(--gold); }

  .topbar-actions {
    display: flex;
    align-items: center;
    gap: 10px;
  }

  .stat-pill {
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 8px 16px;
    background: var(--white);
    border: 1px solid var(--surface-3);
    border-radius: 30px;
    font-size: 13px;
    font-weight: 500;
    color: var(--text-muted);
  }

  .stat-pill strong { color: var(--text-main); }

  .live-dot {
    width: 7px;
    height: 7px;
    border-radius: 50%;
    background: var(--green);
    animation: pulse 2s infinite;
  }

  .action-btn {
    display: flex;
    align-items: center;
    gap: 7px;
    padding: 9px 18px;
    border-radius: 30px;
    font-family: 'DM Sans', sans-serif;
    font-size: 13px;
    font-weight: 500;
    cursor: pointer;
    border: none;
    outline: none;
    transition: var(--transition);
  }

  .action-btn-outline {
    background: var(--white);
    border: 1px solid var(--surface-3);
    color: var(--text-muted);
  }

  .action-btn-outline:hover { border-color: var(--ink); color: var(--ink); background: var(--white); }

  .action-btn-dark {
    background: var(--ink);
    color: var(--white);
  }

  .action-btn-dark:hover { background: var(--ink-2); transform: translateY(-1px); }
  .action-btn-dark:disabled { opacity: 0.5; cursor: not-allowed; transform: none; }

  /* Table area */
  .table-area {
    flex: 1;
    overflow: hidden;
    display: flex;
    flex-direction: column;
    padding: 24px 40px 36px;
  }

  .table-card {
    flex: 1;
    background: var(--white);
    border-radius: var(--radius);
    border: 1px solid var(--surface-3);
    overflow: hidden;
    display: flex;
    flex-direction: column;
    box-shadow: 0 2px 16px rgba(0,0,0,0.04);
  }

  .table-header-bar {
    padding: 18px 24px;
    border-bottom: 1px solid var(--surface-2);
    display: flex;
    align-items: center;
    justify-content: space-between;
    background: var(--white);
  }

  .table-title {
    font-family: 'Syne', sans-serif;
    font-size: 14px;
    font-weight: 600;
    color: var(--text-main);
    letter-spacing: -0.2px;
  }

  .record-count {
    font-size: 12px;
    color: var(--text-faint);
    background: var(--surface-2);
    padding: 3px 10px;
    border-radius: 20px;
  }

  .table-scroll { overflow-x: auto; flex: 1; overflow-y: auto; }

  table { width: 100%; border-collapse: collapse; }

  thead { position: sticky; top: 0; z-index: 1; }

  th {
    padding: 13px 20px;
    text-align: left;
    font-size: 10.5px;
    font-weight: 600;
    color: var(--text-faint);
    letter-spacing: 1px;
    text-transform: uppercase;
    background: var(--surface);
    border-bottom: 1px solid var(--surface-3);
    white-space: nowrap;
  }

  td {
    padding: 14px 20px;
    font-size: 13.5px;
    color: var(--text-main);
    border-bottom: 1px solid var(--surface-2);
    white-space: nowrap;
  }

  tr:last-child td { border-bottom: none; }

  tbody tr { transition: background var(--transition); }
  tbody tr:hover { background: var(--surface); }

  .emp-code {
    font-family: 'Syne', sans-serif;
    font-size: 12px;
    font-weight: 600;
    color: var(--text-muted);
    letter-spacing: 0.5px;
  }

  .emp-name { font-weight: 500; }

  .dept-badge {
    display: inline-block;
    padding: 3px 10px;
    background: rgba(13,15,18,0.06);
    border-radius: 20px;
    font-size: 12px;
    font-weight: 500;
    color: var(--text-muted);
  }

  .salary-text {
    font-family: 'Syne', sans-serif;
    font-size: 13px;
    font-weight: 600;
    color: var(--ink);
  }

  .row-num {
    font-size: 12px;
    color: var(--text-faint);
    font-weight: 500;
    width: 40px;
  }

  /* Row action buttons */
  .row-actions { display: flex; gap: 6px; }

  .row-btn {
    padding: 5px 12px;
    border-radius: 6px;
    font-size: 11.5px;
    font-weight: 600;
    cursor: pointer;
    border: none;
    outline: none;
    transition: var(--transition);
    font-family: 'DM Sans', sans-serif;
    letter-spacing: 0.2px;
  }

  .row-btn-edit { background: rgba(76,175,125,0.1); color: var(--green); }
  .row-btn-edit:hover { background: rgba(76,175,125,0.2); }

  .row-btn-delete { background: rgba(224,82,82,0.08); color: var(--red); }
  .row-btn-delete:hover { background: rgba(224,82,82,0.18); }

  /* Empty / loading states */
  .empty-state {
    flex: 1;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    padding: 60px 40px;
    color: var(--text-faint);
    gap: 12px;
    text-align: center;
  }

  .empty-icon {
    width: 56px;
    height: 56px;
    background: var(--surface);
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    margin-bottom: 6px;
  }

  .empty-title { font-size: 15px; font-weight: 500; color: var(--text-muted); }
  .empty-sub { font-size: 13px; color: var(--text-faint); }

  .spinner {
    width: 28px;
    height: 28px;
    border: 3px solid rgba(13,15,18,0.08);
    border-top-color: var(--ink);
    border-radius: 50%;
    animation: spin 0.7s linear infinite;
  }

  @keyframes spin { to { transform: rotate(360deg); } }

  .spinner-gold {
    border-color: rgba(201,168,76,0.2);
    border-top-color: var(--gold);
  }

  /* Hidden list placeholder */
  .hidden-list-placeholder {
    flex: 1;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 14px;
    text-align: center;
    padding: 60px;
  }

  .placeholder-graphic {
    display: grid;
    grid-template-columns: repeat(3,1fr);
    gap: 8px;
    margin-bottom: 8px;
    opacity: 0.25;
  }

  .ph-cell {
    height: 8px;
    border-radius: 4px;
    background: var(--ink);
  }

  .ph-cell:nth-child(1) { width: 80px; }
  .ph-cell:nth-child(2) { width: 60px; }
  .ph-cell:nth-child(3) { width: 70px; }
  .ph-cell:nth-child(4) { width: 65px; }
  .ph-cell:nth-child(5) { width: 75px; }
  .ph-cell:nth-child(6) { width: 55px; }

  /* Full-page loader */
  .page-loader {
    min-height: 100vh;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    background: var(--surface);
    gap: 16px;
    color: var(--text-muted);
    font-size: 14px;
  }

  /* Responsive */
  @media (max-width: 900px) {
    .app-shell { grid-template-columns: 1fr; }
    .sidebar { height: auto; position: relative; }
    .main-panel { min-height: 60vh; }
    .main-topbar { padding: 24px 20px 0; }
    .table-area { padding: 16px 20px 24px; }
    .fields-row { grid-template-columns: 1fr; }
  }
`;

// ─── App ──────────────────────────────────────────────────────────────────────
const App = () => {
  const [formData, setFormData] = useState({
    code: "", name: "", department: "", designation: "",
    dob: "", doj: "", gender: "", salary: "",
  });

  const [errors, setErrors] = useState({});
  const [employees, setEmployees] = useState([]);
  const [editIndex, setEditIndex] = useState(null);

  const [departments, setDepartments] = useState([]);
  const [allDesignations, setAllDesignations] = useState([]);
  const [filteredDesignations, setFilteredDesignations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadingEmployees, setLoadingEmployees] = useState(false);
  const [showEmployeeList, setShowEmployeeList] = useState(false);

  useEffect(() => {
    const fetchMasterData = async () => {
      try {
        const [deptRes, desigRes] = await Promise.all([
          axiosInstance.get("/departments"),
          axiosInstance.get("/designations"),
        ]);
        setDepartments(Array.isArray(deptRes.data) ? deptRes.data : []);
        setAllDesignations(Array.isArray(desigRes.data) ? desigRes.data : []);
      } catch (error) {
        console.error("Error fetching master data:", error);
        alert("Failed to load Departments and Designations.\nMake sure backend is running.");
        setDepartments([]);
        setAllDesignations([]);
      } finally {
        setLoading(false);
      }
    };
    fetchMasterData();
  }, []);

  useEffect(() => {
    if (!formData.department) { setFilteredDesignations([]); return; }
    const filtered = allDesignations.filter(
      (desig) => desig.department?.Department === formData.department
    );
    setFilteredDesignations(filtered.map((desig) => desig.Designation));
  }, [formData.department, allDesignations]);

  const fetchEmployees = async () => {
    setLoadingEmployees(true);
    try {
      const res = await axiosInstance.get("/employees");
      setEmployees(res.data);
      setShowEmployeeList(true);
    } catch (err) {
      console.error("Failed to fetch employees:", err);
      alert("Failed to load employees: " + (err.message || "Unknown error"));
      setShowEmployeeList(false);
    } finally {
      setLoadingEmployees(false);
    }
  };

  const toggleEmployeeList = async () => {
    if (!showEmployeeList && employees.length === 0) {
      await fetchEmployees();
    } else {
      setShowEmployeeList(!showEmployeeList);
    }
  };

  useEffect(() => {
    const preloadEmployees = async () => {
      try {
        const res = await axiosInstance.get("/employees");
        setEmployees(res.data);
      } catch (err) {
        console.error("Failed to preload employees:", err);
      }
    };
    preloadEmployees();
  }, []);

  const resetForm = () => {
    setFormData({ code: "", name: "", department: "", designation: "", dob: "", doj: "", gender: "", salary: "" });
    setErrors({});
    setEditIndex(null);
  };

  const validate = () => {
    let err = {};
    if (!formData.code) err.code = "Code required";
    else if (employees.some((e, i) => e.code === formData.code && i !== editIndex))
      err.code = "Duplicate code";

    if (!formData.name) err.name = "Name required";
    else if (!/^[A-Za-z ]{1,50}$/.test(formData.name))
      err.name = "Only alphabets (max 50 chars)";

    if (!formData.department) err.department = "Select department";
    if (!formData.designation) err.designation = "Select designation";
    if (!formData.dob) err.dob = "Date of Birth required";
    if (!formData.doj) err.doj = "Date of Joining required";

    if (formData.dob && formData.doj) {
      const dobDate = new Date(formData.dob);
      const dojDate = new Date(formData.doj);
      const today = new Date();
      dobDate.setHours(0,0,0,0); dojDate.setHours(0,0,0,0); today.setHours(0,0,0,0);
      if (dojDate > today) {
        err.doj = "Joining date cannot be in future";
      } else if (dojDate < dobDate) {
        err.doj = "Joining date cannot be before birth date";
      } else {
        let age = dojDate.getFullYear() - dobDate.getFullYear();
        const monthDiff = dojDate.getMonth() - dobDate.getMonth();
        const dayDiff = dojDate.getDate() - dobDate.getDate();
        if (monthDiff < 0 || (monthDiff === 0 && dayDiff < 0)) age--;
        if (age < 18) err.doj = `Employee must be at least 18 on joining (Age: ${age})`;
      }
    }

    if (!formData.gender) err.gender = "Select gender";
    if (!formData.salary) err.salary = "Salary required";
    else if (!/^\d{1,7}(\.\d{1,2})?$/.test(formData.salary))
      err.salary = "Invalid salary format (max 7 digits)";

    setErrors(err);
    return Object.keys(err).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === "department") {
      setFormData((prev) => ({ ...prev, department: value, designation: "" }));
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handleSubmit = async () => {
    if (!validate()) return;
    try {
      if (editIndex !== null) {
        await axiosInstance.put(`/employees/${employees[editIndex]._id}`, formData);
        alert("Employee updated successfully");
      } else {
        await axiosInstance.post("/employees", formData);
        alert("Employee added successfully");
      }
      await fetchEmployees();
      resetForm();
    } catch (error) {
      console.error(error);
      alert("Error: " + (error.message || "Something went wrong"));
    }
  };

  const handleEdit = (index) => {
    setFormData(employees[index]);
    setEditIndex(index);
    setErrors({});
  };

  const handleDelete = async (index) => {
    if (!window.confirm("Are you sure you want to delete this employee?")) return;
    try {
      await axiosInstance.delete(`/employees/${employees[index]._id}`);
      await fetchEmployees();
      alert("Employee deleted successfully");
    } catch (error) {
      alert("Delete failed: " + (error.message || ""));
    }
  };

  if (loading) {
    return (
      <>
        <style>{styles}</style>
        <div className="page-loader">
          <div className="spinner spinner-gold"></div>
          <span>Loading master data…</span>
        </div>
      </>
    );
  }

  return (
    <>
      <style>{styles}</style>
      <div className="app-shell">

        {/* ── SIDEBAR FORM ── */}
        <aside className="sidebar">
          <div className="sidebar-header">
            <div className="brand-mark">
              <div className="brand-icon">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#0d0f12" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/>
                  <circle cx="9" cy="7" r="4"/>
                  <path d="M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75"/>
                </svg>
              </div>
              <span className="brand-name">EmpMaster</span>
            </div>
            <div className="brand-sub">HR Management System</div>
          </div>

          <div className="form-scroll">
            <div className="form-mode-badge">
              <span className="mode-dot"></span>
              {editIndex !== null ? "Editing Record" : "New Employee"}
            </div>

            <div className="section-label">Employee Details</div>

            <div className="fields-row">
              <DarkField label="Emp. Code" name="code" value={formData.code} onChange={handleChange} error={errors.code} placeholder="EMP001" />
              <DarkField label="Full Name" name="name" value={formData.name} onChange={handleChange} error={errors.name} placeholder="John Doe" />
            </div>

            <DarkSelect label="Department" name="department" value={formData.department} onChange={handleChange} options={departments} error={errors.department} />
            <DarkSelect label="Designation" name="designation" value={formData.designation} onChange={handleChange} options={filteredDesignations} error={errors.designation} />

            <div className="fields-row">
              <DarkField label="Date of Birth" type="date" name="dob" value={formData.dob} onChange={handleChange} error={errors.dob} />
              <DarkField label="Date of Joining" type="date" name="doj" value={formData.doj} onChange={handleChange} error={errors.doj} />
            </div>

            <DarkRadio label="Gender" name="gender" value={formData.gender} onChange={handleChange} error={errors.gender} />
            <DarkField label="Salary (₹)" name="salary" value={formData.salary} onChange={handleChange} error={errors.salary} placeholder="e.g. 75000" />

            <div className="btn-row">
              <button onClick={handleSubmit} className="btn btn-primary">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="20 6 9 17 4 12"/>
                </svg>
                {editIndex !== null ? "Update" : "Add Employee"}
              </button>
              <button onClick={resetForm} className="btn btn-ghost">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
                </svg>
                Cancel
              </button>
            </div>
          </div>
        </aside>

        {/* ── MAIN PANEL ── */}
        <main className="main-panel">
          <div className="main-topbar">
            <h1 className="page-title">Employee <span>Directory</span></h1>
            <div className="topbar-actions">
              <div className="stat-pill">
                <span className="live-dot"></span>
                <strong>{employees.length}</strong>&nbsp;records
              </div>
              <button onClick={toggleEmployeeList} className="action-btn action-btn-outline">
                {showEmployeeList ? (
                  <>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M17.94 17.94A10.07 10.07 0 0112 20c-7 0-11-8-11-8a18.45 18.45 0 015.06-5.94M9.9 4.24A9.12 9.12 0 0112 4c7 0 11 8 11 8a18.5 18.5 0 01-2.16 3.19m-6.72-1.07a3 3 0 11-4.24-4.24"/>
                      <line x1="1" y1="1" x2="23" y2="23"/>
                    </svg>
                    Hide
                  </>
                ) : (
                  <>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/>
                    </svg>
                    Show
                  </>
                )}
              </button>
              <button onClick={fetchEmployees} disabled={loadingEmployees} className="action-btn action-btn-dark">
                {loadingEmployees ? (
                  <>
                    <div className="spinner" style={{width:14,height:14,borderWidth:2,borderTopColor:'#fff',borderColor:'rgba(255,255,255,0.2)'}}></div>
                    Refreshing…
                  </>
                ) : (
                  <>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="23 4 23 10 17 10"/><polyline points="1 20 1 14 7 14"/>
                      <path d="M3.51 9a9 9 0 0114.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0020.49 15"/>
                    </svg>
                    Refresh
                  </>
                )}
              </button>
            </div>
          </div>

          <div className="table-area">
            <div className="table-card">
              <div className="table-header-bar">
                <span className="table-title">All Employees</span>
                <span className="record-count">{employees.length} total</span>
              </div>

              {!showEmployeeList ? (
                <div className="hidden-list-placeholder">
                  <div className="placeholder-graphic">
                    {[80,60,70,65,75,55].map((w,i) => (
                      <div key={i} className="ph-cell" style={{width:w}}></div>
                    ))}
                  </div>
                  <p style={{fontSize:15,fontWeight:500,color:'var(--text-muted)'}}>Directory is hidden</p>
                  <p style={{fontSize:13,color:'var(--text-faint)'}}>Click <strong>Show</strong> or <strong>Refresh</strong> to view records</p>
                  <button onClick={fetchEmployees} className="action-btn action-btn-dark" style={{marginTop:4}}>
                    Show Employee List
                  </button>
                </div>
              ) : loadingEmployees ? (
                <div className="empty-state">
                  <div className="spinner"></div>
                  <p style={{fontSize:13,color:'var(--text-faint)'}}>Loading employees…</p>
                </div>
              ) : employees.length === 0 ? (
                <div className="empty-state">
                  <div className="empty-icon">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={{color:'var(--text-faint)'}}>
                      <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/>
                      <path d="M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75"/>
                    </svg>
                  </div>
                  <p className="empty-title">No employees found</p>
                  <p className="empty-sub">Add your first employee using the form.</p>
                </div>
              ) : (
                <div className="table-scroll">
                  <table>
                    <thead>
                      <tr>
                        <th>#</th>
                        <th>Code</th>
                        <th>Name</th>
                        <th>Department</th>
                        <th>Designation</th>
                        <th>DOB</th>
                        <th>DOJ</th>
                        <th>Gender</th>
                        <th>Salary</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {employees.map((emp, i) => (
                        <tr key={emp._id || i}>
                          <td className="row-num">{i + 1}</td>
                          <td><span className="emp-code">{emp.code}</span></td>
                          <td className="emp-name">{emp.name}</td>
                          <td><span className="dept-badge">{emp.department}</span></td>
                          <td style={{color:'var(--text-muted)',fontSize:13}}>{emp.designation}</td>
                          <td style={{color:'var(--text-faint)',fontSize:13}}>{emp.dob}</td>
                          <td style={{color:'var(--text-faint)',fontSize:13}}>{emp.doj}</td>
                          <td style={{color:'var(--text-muted)',fontSize:13}}>{emp.gender}</td>
                          <td><span className="salary-text">₹{Number(emp.salary).toLocaleString('en-IN')}</span></td>
                          <td>
                            <div className="row-actions">
                              <button onClick={() => handleEdit(i)} className="row-btn row-btn-edit">Edit</button>
                              <button onClick={() => handleDelete(i)} className="row-btn row-btn-delete">Delete</button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        </main>

      </div>
    </>
  );
};

// ─── Dark Sidebar Form Components ─────────────────────────────────────────────

const DarkField = ({ label, error, ...props }) => (
  <div className="field-group">
    <label className="field-label">{label}</label>
    <input {...props} className={`field-input${error ? " has-error" : ""}`} />
    {error && <p className="field-error">{error}</p>}
  </div>
);

const DarkSelect = ({ label, options, error, ...props }) => (
  <div className="field-group">
    <label className="field-label">{label}</label>
    <select {...props} className={`field-input${error ? " has-error" : ""}`}>
      <option value="">Select {label.toLowerCase()}</option>
      {options.map((opt, idx) => (
        <option key={idx} value={opt}>{opt}</option>
      ))}
    </select>
    {error && <p className="field-error">{error}</p>}
  </div>
);

const DarkRadio = ({ label, value, onChange, error }) => (
  <div className="field-group">
    <label className="field-label">{label}</label>
    <div className={`radio-wrap${error ? " has-error" : ""}`}>
      {["Male", "Female"].map((g) => (
        <label key={g} className="radio-option">
          <input
            type="radio"
            name="gender"
            value={g}
            checked={value === g}
            onChange={onChange}
          />
          {g}
        </label>
      ))}
    </div>
    {error && <p className="field-error">{error}</p>}
  </div>
);

export default App;