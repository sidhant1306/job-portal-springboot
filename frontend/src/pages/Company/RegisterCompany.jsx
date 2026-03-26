import React from 'react'
import { useState } from 'react';
import toast from 'react-hot-toast';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

export const RegisterCompany = () => {
    const [companyName, setCompanyName] = useState("");
    const [companyPassword, setCompanyPassword] = useState("");
    const [companyEmail, setCompanyEmail] = useState("");
    const [companyDetails, setCompanyDetails] = useState("");
    const navigate = useNavigate();

   
        const handleCompanyRegister = async () => {
        try {
        await axios.post("http://localhost:8080/common/company/register", {
            companyName,
            companyEmail,
            companyPassword,
            companyDetails
        });
        toast.success("Registration successful! Please login to continue.");
        navigate("/login");
    } catch (error) {
    toast.error(error.company?.data?.message || "Registration failed");
}
}
    
   
    return (
        <div className="page page--auth">
            <div className="container">
                <div className="authGrid">
                    <section className="card authIntro" style={{ padding: 22 }}>
                        <h1 className="title" style={{ fontSize: 28, marginBottom: 6 }}>Register your company</h1>
                        <p className="subtitle">
                            Post jobs, review candidates, and keep everything organized through one dashboard.
                        </p>
                        <div style={{ marginTop: 16 }} className="list">
                            <div className="metaItem">
                                <span className="metaLabel">Workflow</span>
                                <span className="metaValue">Review requests are tracked per application.</span>
                            </div>
                            <div className="metaItem">
                                <span className="metaLabel">Control</span>
                                <span className="metaValue">Update jobs and manage the pipeline.</span>
                            </div>
                        </div>
                    </section>

                    <section className="card authCard" style={{ padding: 18 }}>
                        <h1 className="title" style={{ fontSize: 24, marginBottom: 10 }}>Company Registration</h1>

                        <div className="formGrid">
                            <div className="formRow">
                                <label className="fieldLabel">Company Name</label>
                                <input
                                    className="input"
                                    type="text"
                                    placeholder="Company Name"
                                    value={companyName}
                                    onChange={(e) => setCompanyName(e.target.value)}
                                />
                            </div>

                            <div className="formRow">
                                <label className="fieldLabel">Company Email</label>
                                <input
                                    className="input"
                                    type="email"
                                    placeholder="Company Email"
                                    value={companyEmail}
                                    onChange={(e) => setCompanyEmail(e.target.value)}
                                />
                            </div>

                            <div className="formRow">
                                <label className="fieldLabel">Company Password</label>
                                <input
                                    className="input"
                                    type="password"
                                    placeholder="Company Password"
                                    value={companyPassword}
                                    onChange={(e) => setCompanyPassword(e.target.value)}
                                />
                            </div>

                            <div className="formRow">
                                <label className="fieldLabel">Company Details</label>
                                <textarea
                                    className="input"
                                    placeholder="Company Details"
                                    value={companyDetails}
                                    onChange={(e) => setCompanyDetails(e.target.value)}
                                />
                            </div>
                        </div>

                        <div className="formActions">
                            <button className="btn btn--primary" type="button" onClick={handleCompanyRegister}>
                                Register
                            </button>
                        </div>
                    </section>
                </div>
            </div>
        </div>
  )
}
