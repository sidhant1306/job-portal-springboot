import React from 'react'
import { useNavigate } from 'react-router-dom';

export const AdminDashboard = () => {
    const navigate = useNavigate();
  return (
    <div className="page">
      <div className="container">
        <section className="card pageCard" style={{ marginBottom: 16 }}>
          <div className="cardHeader" style={{ padding: 0, marginBottom: 10 }}>
            <h1 className="title" style={{ fontSize: 26, margin: 0 }}>Admin Dashboard</h1>
            <p className="subtitle">Keep the ecosystem healthy by managing accounts, companies, and jobs.</p>
          </div>

          <div className="cardActions" style={{ marginTop: 10 }}>
            <button className="btn btn--primary" type="button" onClick={() => navigate("/manageUsers")}>
              Manage Users
            </button>
            <button className="btn btn--ghost" type="button" onClick={() => navigate("/manageCompanies")}>
              Manage Companies
            </button>
            <button className="btn btn--ghost" type="button" onClick={() => navigate("/manageJobs")}>
              Manage Jobs
            </button>
          </div>
        </section>
      </div>
    </div>
  )
}
