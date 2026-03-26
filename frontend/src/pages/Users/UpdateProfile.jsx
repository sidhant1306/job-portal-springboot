import React, { useContext, useState } from 'react'
import axios from 'axios';
import toast from 'react-hot-toast';
import { AuthContext } from '../../context/AuthContext';

export const UpdateProfile = () => {
    const [currentPassword, setCurrentPassword] = useState("");
    const [newPassword, setNewPassword] = useState("");
    const {token} = useContext(AuthContext);

    const changePasswordHandler = async () => {
        try {
            await axios.put("http://localhost:8080/candidate/updateProfile",{},  {
            params : {
                currentPassword : currentPassword,
                newPassword : newPassword
            }, 
            headers : {
                Authorization : `Bearer ${token}`
            }
        })
        toast.success("Password changed successfully")
        }catch {
            toast.error("Could not change password, Please try again after some time");
        }
        
    }

  return (
    <div className="page">
      <div className="container">
        <section className="card pageCard">
          <h1 className="title" style={{ fontSize: 26, marginBottom: 6 }}>Change password</h1>
          <p className="subtitle">Keep your account secure by updating your password.</p>

          <div className="formGrid" style={{ marginTop: 14 }}>
            <div className="formRow">
              <label className="fieldLabel">Current password</label>
              <input
                type="password"
                className="input"
                placeholder="Enter current password"
                value={currentPassword}
                onChange={(e) => setCurrentPassword(e.target.value)}
              />
            </div>

            <div className="formRow">
              <label className="fieldLabel">New password</label>
              <input
                type="password"
                className="input"
                placeholder="Enter new password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
              />
            </div>
          </div>

          <div className="formActions" style={{ marginTop: 12 }}>
            <button className="btn btn--primary" type="button" onClick={changePasswordHandler}>
              Change password
            </button>
          </div>
        </section>
      </div>
    </div>
  )
}
