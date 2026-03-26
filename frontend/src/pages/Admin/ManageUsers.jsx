import React, { useContext, useEffect, useState } from 'react'
import axios from 'axios';
import toast from 'react-hot-toast';
import { AuthContext } from '../../context/AuthContext';
import { ConfirmModal } from '../../components/ui/ConfirmModal.jsx';

export const ManageUsers = () => {
  const [users, setusers] = useState([]);
  const [confirmState, setConfirmState] = useState({ open: false, userId: null })
  const [confirmBusy, setConfirmBusy] = useState(false)
  const { token } = useContext(AuthContext);
  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const response = await axios.get("http://localhost:8080/admin/getAllUsers", {
          params: {
            page: 0,
            size: 10,
          },
          headers: { Authorization: `Bearer ${token}` }
        })
        setusers(response.data.content)
      } catch {
        toast.error("Could not fetch data");
        console.log("Could not fetch the api call /admin/viewAllUsers");
      }
    }
    fetchUsers();
  }, [token]);

  const requestDelete = (userId) => {
    setConfirmState({ open: true, userId })
  }

  const handleDelete = async () => {
    const userId = confirmState.userId
    if (!userId) return

    setConfirmBusy(true)
    try {
      await axios.delete(`http://localhost:8080/admin/deleteUserByUserId/${userId}`, {
        headers: { Authorization: `Bearer ${token}` },
      })
      toast.success('User deleted successfully')
      window.location.reload()
    } catch {
      toast.error('Could not delete the user')
    } finally {
      setConfirmBusy(false)
      setConfirmState({ open: false, userId: null })
    }
  }


  return (
    <div className="page">
      <div className="container">
        <section className="card pageCard" style={{ marginBottom: 16 }}>
          <h1 className="title" style={{ fontSize: 26, marginBottom: 6 }}>Manage Users</h1>
          <p className="subtitle">Delete accounts with care. This action cannot be undone.</p>
        </section>

        <div className="list">
          <ConfirmModal
            open={confirmState.open}
            title="Delete user?"
            description="This will permanently remove the user account."
            confirmLabel="Delete"
            cancelLabel="Cancel"
            danger
            confirmDisabled={confirmBusy}
            onClose={() => setConfirmState({ open: false, userId: null })}
            onConfirm={handleDelete}
          />

          {users &&
            users.map((user) => (
              <article key={user.userId} className="card jobCard">
                <div className="jobTop">
                  <div>
                    <h3 className="jobTitle">{user.userName}</h3>
                    <p className="mutedSmall" style={{ marginTop: 0 }}>
                      {user.userEmail}
                    </p>
                  </div>
                  <span className="tag">{user.role}</span>
                </div>

                <div className="cardActions">
                  <button className="btn btn--danger" type="button" onClick={() => requestDelete(user.userId)}>
                    Delete User
                  </button>
                </div>
              </article>
            ))}
        </div>
      </div>
    </div>
  )
}
