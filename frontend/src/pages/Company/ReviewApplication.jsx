import React, { useContext, useState } from 'react'
import { useParams } from 'react-router-dom'
import { AuthContext } from '../../context/AuthContext';
import toast from 'react-hot-toast';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { ConfirmModal } from '../../components/ui/ConfirmModal.jsx';
export const ReviewApplication = () => {
    const {applicationId} = useParams();
    const {token} = useContext(AuthContext);
    const navigate = useNavigate();
    const [confirmState, setConfirmState] = useState({ open: false, status: null })

    const handleReview = async () => {
        const status = confirmState.status
        if (!status) return

        try {
            await axios.put(
                `http://localhost:8080/company/reviewApplication/${applicationId}/status?status=${status}`,
                {},
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            )
            toast.success('Application reviewed successfully : ' + status)
            navigate('/viewAllApplications')
        } catch {
            toast.error('Could not update status')
        } finally {
            setConfirmState({ open: false, status: null })
        }
    }

    const requestReview = (status) => {
        setConfirmState({ open: true, status })
    }
    
  return (
    <div className="page">
      <div className="container">
        <section className="card pageCard">
          <h1 className="title" style={{ fontSize: 26, marginBottom: 6 }}>Review Application</h1>
          <p className="subtitle">Confirm the decision. The candidate will see the updated status.</p>

          <ConfirmModal
            open={confirmState.open}
            title={confirmState.status === 'ACCEPTED' ? 'Accept application?' : 'Reject application?'}
            description="This action updates the application status immediately."
            confirmLabel={confirmState.status === 'ACCEPTED' ? 'Accept' : 'Reject'}
            cancelLabel="Cancel"
            danger={confirmState.status === 'REJECTED'}
            onClose={() => setConfirmState({ open: false, status: null })}
            onConfirm={handleReview}
          />

          <div className="cardActions" style={{ marginTop: 16 }}>
            <button className="btn btn--primary" type="button" onClick={() => requestReview('ACCEPTED')}>
              Accept application
            </button>
            <button className="btn btn--danger" type="button" onClick={() => requestReview('REJECTED')}>
              Reject application
            </button>
          </div>
        </section>
      </div>
    </div>
  )
}
