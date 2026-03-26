import React, { useContext } from 'react'
import { useState } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import { AuthContext } from '../../context/AuthContext';
import toast from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';
import { ConfirmModal } from '../../components/ui/ConfirmModal.jsx';
export const ApplyJob = () => {
    const [resume, setResume] = useState(null);
    const [confirmState, setConfirmState] = useState({ open: false })
    const [confirmBusy, setConfirmBusy] = useState(false)
    const {jobId} = useParams();
    const {token} = useContext(AuthContext);
    const navigate = useNavigate();

    const handleSubmit = async () => {
        const formData = new FormData();
        try { 
            formData.append('resume', resume);
        // Send formData to the server using fetch or axios
        await axios.post(`http://localhost:8080/candidate/applyForJob/${jobId}`, formData, {
            headers : {
                "Content-Type" : "multipart/form-data", 
                "Authorization" : `Bearer ${token}`
            }
        })
        toast.success("Applied for the job successfully!");
        navigate('/userDashboard');
        }catch {
            toast.error("Error applying for the job. Please try again.");
            navigate('/userDashboard');
        }    
    }
  return (
    <div className="page">
      <div className="container">
        <section className="card pageCard">
          <h1 className="title" style={{ fontSize: 26, marginBottom: 6 }}>Apply for Job</h1>
          <p className="subtitle">Upload your resume and submit your application.</p>

          <ConfirmModal
            open={confirmState.open}
            title="Submit application?"
            description="We will send your resume to the company for review."
            confirmLabel="Submit"
            cancelLabel="Cancel"
            confirmDisabled={confirmBusy}
            onClose={() => setConfirmState({ open: false })}
            onConfirm={async () => {
              if (!resume) {
                toast.error('Please select a resume first.')
                setConfirmState({ open: false })
                return
              }
              setConfirmBusy(true)
              try {
                await handleSubmit()
              } finally {
                setConfirmBusy(false)
                setConfirmState({ open: false })
              }
            }}
          />

          <div className="formGrid" style={{ marginTop: 14 }}>
            <div className="formRow">
              <label className="fieldLabel">Resume</label>
              <input
                className="input"
                type="file"
                accept=".pdf,.doc,.docx"
                onChange={(e) => setResume(e.target.files?.[0] || null)}
              />
            </div>
          </div>

          <div className="formActions" style={{ marginTop: 12 }}>
            <button
              className="btn btn--primary"
              type="button"
              disabled={!resume || confirmBusy}
              onClick={() => setConfirmState({ open: true })}
            >
              Submit application
            </button>
          </div>
        </section>
      </div>
    </div>
  )
}
