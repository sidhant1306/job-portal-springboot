import React, { useState } from 'react'
import toast from 'react-hot-toast';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

export const RegisterCandidate = () => {
    const [userName, setUserName] = useState("");
    const [password, setPassword] = useState("");
    const [userEmail, setUserEmail] = useState("");
    const navigate = useNavigate();

    const handleRegister = async () => {
        if(userName === "" || password === "" || userEmail === "") {
            toast.error("Please fill in all fields");
            return;
        }
        try{
            await axios.post("http://localhost:8080/common/candidate/register",{
            userName: userName,
            userPassword: password,
            userEmail: userEmail
        })

        toast.success("Registration successful! Please login to continue.") 
        navigate("/login")
        }
        catch(error) {
            toast.error(error.response?.data?.message || "Registration failed");
        }
        

        
    }
    return (
        <div className="page page--auth">
            <div className="container">
                <div className="authGrid">
                    <section className="card authIntro" style={{ padding: 22 }}>
                        <h1 className="title" style={{ fontSize: 28, marginBottom: 6 }}>Create your candidate account</h1>
                        <p className="subtitle">
                            Apply to jobs faster, keep track of your applications, and manage your profile from one place.
                        </p>
                        <div style={{ marginTop: 16 }} className="list">
                            <div className="metaItem">
                                <span className="metaLabel">Resume</span>
                                <span className="metaValue">Upload when applying.</span>
                            </div>
                            <div className="metaItem">
                                <span className="metaLabel">Updates</span>
                                <span className="metaValue">Know when your application is reviewed.</span>
                            </div>
                        </div>
                    </section>

                    <section className="card authCard" style={{ padding: 18 }}>
                        <h1 className="title" style={{ fontSize: 24, marginBottom: 10 }}>Candidate Registration</h1>

                        <div className="formGrid">
                            <div className="formRow">
                                <label className="fieldLabel">Username</label>
                                <input
                                    className="input"
                                    type="text"
                                    placeholder="Enter a unique username"
                                    value={userName}
                                    onChange={(e) => setUserName(e.target.value)}
                                />
                            </div>

                            <div className="formRow">
                                <label className="fieldLabel">Password</label>
                                <input
                                    className="input"
                                    type="password"
                                    placeholder="Enter your password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                />
                            </div>

                            <div className="formRow">
                                <label className="fieldLabel">Email</label>
                                <input
                                    className="input"
                                    type="email"
                                    placeholder="Enter your email"
                                    value={userEmail}
                                    onChange={(e) => setUserEmail(e.target.value)}
                                />
                            </div>
                        </div>

                        <div className="formActions">
                            <button className="btn btn--primary" type="button" onClick={handleRegister}>
                                Register
                            </button>
                        </div>
                    </section>
                </div>
            </div>
        </div>
    )
}
