import React, { useContext, useEffect, useState } from 'react'
import axios from 'axios';
import toast from 'react-hot-toast';
import { AuthContext } from '../../context/AuthContext';
import { ConfirmModal } from '../../components/ui/ConfirmModal.jsx';

export const ManageCompanies = () => {
  const [companies, setCompanies] = useState([]);
  const [confirmState, setConfirmState] = useState({ open: false, companyId: null })
  const [confirmBusy, setConfirmBusy] = useState(false)
  const { token } = useContext(AuthContext);
  useEffect(() => {
    const fetchCompanies = async () => {
      try {
        const response = await axios.get("http://localhost:8080/admin/getAllCompanies", {
          params: {
            page: 0,
            size: 10,
          },
          headers: { Authorization: `Bearer ${token}` }
        })
        setCompanies(response.data.content)
      } catch {
        toast.error("Could not fetch data");
        console.log("Could not fetch the api call /admin/getAllCompanies");
      }
    }
    fetchCompanies();
  }, [token]);

  const requestDelete = (companyId) => {
    setConfirmState({ open: true, companyId })
  }

  const handleDelete = async () => {
    const companyId = confirmState.companyId
    if (!companyId) return

    setConfirmBusy(true)
    try {
      await axios.delete(`http://localhost:8080/admin/deleteCompanyByCompanyId/${companyId}`, {
        headers: { Authorization: `Bearer ${token}` },
      })
      toast.success('Company deleted successfully')
      window.location.reload()
    } catch {
      toast.error('Could not delete the company')
    } finally {
      setConfirmBusy(false)
      setConfirmState({ open: false, companyId: null })
    }
  }


  return (
    <div className="page">
      <div className="container">
        <section className="card pageCard" style={{ marginBottom: 16 }}>
          <h1 className="title" style={{ fontSize: 26, marginBottom: 6 }}>Manage Companies</h1>
          <p className="subtitle">Maintain accurate company records.</p>
        </section>

        <div className="list">
          <ConfirmModal
            open={confirmState.open}
            title="Delete company?"
            description="This will remove the company and associated content. This action cannot be undone."
            confirmLabel="Delete"
            cancelLabel="Cancel"
            danger
            confirmDisabled={confirmBusy}
            onClose={() => setConfirmState({ open: false, companyId: null })}
            onConfirm={handleDelete}
          />

          {companies &&
            companies.map((company) => (
              <article key={company.companyId} className="card jobCard">
                <div className="jobTop">
                  <div>
                    <h3 className="jobTitle">{company.companyName}</h3>
                    <p className="mutedSmall" style={{ marginTop: 0 }}>
                      {company.companyEmail}
                    </p>
                  </div>
                  <span className="tag">Company</span>
                </div>

                <p className="jobDesc" style={{ marginTop: 12 }}>
                  {company.companyDetails}
                </p>

                <div className="cardActions">
                  <button
                    className="btn btn--danger"
                    type="button"
                    onClick={() => requestDelete(company.companyId)}
                  >
                    Delete Company
                  </button>
                </div>
              </article>
            ))}
        </div>
      </div>
    </div>
  )
}
