import React, { useContext } from 'react'
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../../context/AuthContext';
import { CompanyJobsCard } from './CompanyJobsCard';
export const CompanyDashboard = () => {
  const navigate = useNavigate();
  const {logout} = useContext(AuthContext);
  return (
    <div className="page">
      <div className="container">
        <section className="card pageCard" style={{ marginBottom: 16 }}>
          <div className="cardHeader" style={{ padding: 0, marginBottom: 10 }}>
            <h1 className="title" style={{ fontSize: 26, margin: 0 }}>Company Dashboard</h1>
            <p className="subtitle">Post jobs and manage the application pipeline.</p>
          </div>

          <div className="cardActions" style={{ marginTop: 10 }}>
            <button className="btn btn--ghost" type="button" onClick={() => { logout(); navigate('/login') }}>
              Logout
            </button>
            <button className="btn btn--primary" type="button" onClick={() => navigate('/viewAllApplications')}>
              View all applications
            </button>
            <button className="btn btn--ghost" type="button" onClick={() => navigate('/postjob')}>
              Post a new Job
            </button>
            <button className="btn btn--ghost" type="button" onClick={() => navigate('/companyJobsCard')}>
              Manage Jobs
            </button>
          </div>
        </section>

        <CompanyJobsCard />
      </div>
    </div>
  )
}
