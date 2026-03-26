import React, { useState, useEffect, useContext } from 'react'
import toast from 'react-hot-toast'
import axios from 'axios'
import { AuthContext } from '../../context/AuthContext'
import { ConfirmModal } from '../../components/ui/ConfirmModal.jsx'
import { useNavigate } from 'react-router-dom'
export const CompanyJobsCard = () => {
    const [jobs, setJobs] = useState([]);
    const [confirmState, setConfirmState] = useState({ open: false, jobId: null })
    const [confirmBusy, setConfirmBusy] = useState(false)
    const { token } = useContext(AuthContext);
    const navigate = useNavigate();
        useEffect(() => {
        const fetchJobs = async () => {
        try {
            const response = await axios.get("http://localhost:8080/company/getAllCompanyJobs", {
        params: {
            page: 0,
            size: 10,
        },
        headers: { Authorization: `Bearer ${token}` }
    })
        setJobs(response.data.content)  
    }
        catch {
            toast.error("Could not fetch data");
            console.log("Could not fetch the api call /company/getAllCompanyJobs");
        }
    }
    fetchJobs();
    }, [token])

    const requestDeleteJob = (jobId) => {
      setConfirmState({ open: true, jobId })
    }

    const handleDeleteJob = async () => {
      const jobId = confirmState.jobId
      if (!jobId) return

      setConfirmBusy(true)
      try {
        await axios.delete(`http://localhost:8080/company/deleteJobByJobId/${jobId}`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        })
        toast.success('Job deleted successfully')
        window.location.reload()
      } catch {
        toast.error('Could not delete the job')
      } finally {
        setConfirmBusy(false)
        setConfirmState({ open: false, jobId: null })
      }
    }

    


  return (
    <div className="list">
      <ConfirmModal
        open={confirmState.open}
        title="Delete job?"
        description="This action cannot be undone. The job will be permanently removed."
        confirmLabel="Delete"
        cancelLabel="Cancel"
        danger
        confirmDisabled={confirmBusy}
        onClose={() => setConfirmState({ open: false, jobId: null })}
        onConfirm={handleDeleteJob}
      />

      {jobs &&
        jobs.map((job) => (
          <article key={job.jobId} className="card jobCard">
            <div className="jobTop">
              <div>
                <h3 className="jobTitle">{job.jobTitle}</h3>
                <p className="mutedSmall" style={{ marginTop: 0 }}>
                  {job.jobDesc}
                </p>
              </div>
              <span className="tag">{job.jobType}</span>
            </div>

            <div className="jobMeta" style={{ marginTop: 10 }}>
              <div className="metaItem">
                <span className="metaLabel">Registration</span>
                <span className="metaValue">
                  {job.applicationStartDate} - {job.applicationEndDate}
                </span>
              </div>
              <div className="metaItem">
                <span className="metaLabel">Salary</span>
                <span className="metaValue">
                  {job.minJobSalary} - {job.maxJobSalary}
                </span>
              </div>
            </div>

            <div className="cardActions">
              <button
                className="btn btn--danger"
                type="button"
                onClick={() => requestDeleteJob(job.jobId)}
              >
                Delete Job
              </button>
              <button
                className="btn btn--ghost"
                type="button"
                onClick={() => navigate(`/updateJob/${job.jobId}`)}
              >
                Update Job
              </button>
            </div>
          </article>
        ))}
    </div>
  )
}
