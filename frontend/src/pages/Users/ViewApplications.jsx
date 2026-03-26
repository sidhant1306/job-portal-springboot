import React, { useContext } from 'react'
import toast from 'react-hot-toast'
import { useEffect, useState } from 'react'
import axios from 'axios'
import { AuthContext } from '../../context/AuthContext'
import { ConfirmModal } from '../../components/ui/ConfirmModal.jsx'

export const ViewApplications = () => {
    const [applications, setApplications] = useState([])
    const {token} = useContext(AuthContext);
    const [confirmState, setConfirmState] = useState({ open: false, applicationId: null })
    const [confirmBusy, setConfirmBusy] = useState(false)
    useEffect( () => {
        const fetchApplications = async () => {
        try {
            const response = await axios.get("http://localhost:8080/candidate/viewOwnApplications", {
                params: {
        page: 0,
        size: 10,
},
headers: { Authorization: `Bearer ${token}` }
})  
console.log(response.data.content)
        setApplications(response.data.content)
            
        }catch {
            toast.error("Could not fetch data");
            console.log("Could not fetch the api call /candidate/viewOwnApplications");
        }
    }   
    fetchApplications();
    }, [token])

    const requestWithdraw = (applicationId) => {
      setConfirmState({ open: true, applicationId })
    }

    const handleWithdraw = async () => {
      const applicationId = confirmState.applicationId
      if (!applicationId) return

      setConfirmBusy(true)
      try {
        await axios.delete(`http://localhost:8080/candidate/withdrawApplication/${applicationId}`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        })
        toast.success('Application withdrawn successfully')
      } catch {
        toast.error('Could not withdraw application')
      } finally {
        setConfirmBusy(false)
        setConfirmState({ open: false, applicationId: null })
      }
    }
  return (
    <div className="page">
      <div className="container">
        <section className="card pageCard" style={{ marginBottom: 16 }}>
          <h1 className="title" style={{ fontSize: 26, marginBottom: 6 }}>
            My Applications
          </h1>
          <p className="subtitle">Withdraw when needed. Your status changes are confirmed by the reviewer.</p>
        </section>

        <div className="list">
          <ConfirmModal
            open={confirmState.open}
            title="Withdraw application?"
            description="This will remove your application from the reviewer pipeline. You can apply again later."
            confirmLabel="Withdraw"
            cancelLabel="Cancel"
            danger
            confirmDisabled={confirmBusy}
            onClose={() => setConfirmState({ open: false, applicationId: null })}
            onConfirm={handleWithdraw}
          />

          {applications &&
            applications.map((application) => (
              <article key={application.applicationId} className="card jobCard">
                <div className="jobTop">
                  <div>
                    <h3 className="jobTitle">{application.job.jobTitle}</h3>
                    <p className="mutedSmall" style={{ marginTop: 0 }}>
                      {application.company.companyName}
                    </p>
                  </div>
                  <span className="tag">{application.status}</span>
                </div>

                <div className="jobMeta" style={{ marginTop: 10 }}>
                  <div className="metaItem">
                    <span className="metaLabel">Applied</span>
                    <span className="metaValue">{application.appliedDate}</span>
                  </div>
                  <div className="metaItem">
                    <span className="metaLabel">Status</span>
                    <span className="metaValue">{application.status}</span>
                  </div>
                </div>

                <div className="cardActions">
                  <button
                    className="btn btn--danger"
                    type="button"
                    onClick={() => requestWithdraw(application.applicationId)}
                  >
                    Withdraw
                  </button>
                </div>
              </article>
            ))}
        </div>
      </div>
    </div>
  )
}
