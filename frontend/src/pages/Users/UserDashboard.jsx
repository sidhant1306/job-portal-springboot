import React, { useContext } from 'react'
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../../context/AuthContext';
import { JobsCard } from '../../components/JobsCard';

export const UserDashboard = () => {
  const {logout} = useContext(AuthContext);
  const navigate = useNavigate();
  return (
    <div className="page">
      <div className="container">
        <section className="card pageCard" style={{ marginBottom: 16 }}>
          <div className="cardHeader" style={{ padding: 0, marginBottom: 10 }}>
            <h1 className="title" style={{ fontSize: 26, margin: 0 }}>Candidate Dashboard</h1>
            <p className="subtitle">Manage your applications and update your profile.</p>
          </div>

          <div className="cardActions" style={{ marginTop: 10 }}>
            <button className="btn btn--ghost" type="button" onClick={() => { logout(); navigate('/login') }}>
              Logout
            </button>
            <button className="btn btn--primary" type="button" onClick={() => navigate('/viewApplications')}>
              View your applications
            </button>
            <button className="btn btn--ghost" type="button" onClick={() => navigate('/updateProfile')}>
              Update your profile
            </button>
          </div>
        </section>

        <JobsCard />
      </div>
    </div>
  )
}
