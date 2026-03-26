import React, { useContext, useEffect, useState } from 'react'
import { AuthContext } from '../context/AuthContext'
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import toast from 'react-hot-toast';
export const Login = () => {
    const {role, login} = useContext(AuthContext);
    const navigate = useNavigate();
    const [userName, setUserName] = useState("");
    const [password, setPassword] = useState("");

    useEffect(() => {
        if(role == "CANDIDATE") navigate("/userDashboard")
            else if(role == "ADMIN") navigate("/adminDashboard")
        else if(role == "COMPANY") navigate("/companyDashboard")
    }, [navigate, role])

    const handleLogin  = async () => {
        try { 
            const response = await axios.post("http://localhost:8080/common/login", {
                username: userName,
                password
            });
            login(response.data.token);
            toast.success("Login successful!");
            if (response.data.role === "CANDIDATE") navigate("/userDashboard")
                else if (response.data.role === "COMPANY") navigate("/companyDashboard")
                else if (response.data.role === "ADMIN") navigate("/adminDashboard")
        } catch (error) {
            console.error("Error occurred while logging in:", error);
            toast.error("Login failed!");
        }
    }

    return (
        <div className="page page--auth">
            <div className="container">
                <div className="authGrid">
                    <section className="card authIntro" style={{ padding: 22 }}>
                        <h1 className="title" style={{ fontSize: 30, marginBottom: 6 }}>Welcome back</h1>
                        <p className="subtitle">
                            Sign in to manage applications, jobs, or administration—whichever role you have.
                        </p>
                        <div style={{ marginTop: 16 }} className="list">
                            <div className="metaItem">
                                <span className="metaLabel">Tip</span>
                                <span className="metaValue">Your dashboard updates instantly after login.</span>
                            </div>
                            <div className="metaItem">
                                <span className="metaLabel">Security</span>
                                <span className="metaValue">We rely on a bearer token for requests.</span>
                            </div>
                        </div>
                    </section>

                    <section className="card authCard" style={{ padding: 18 }}>
                        <h1 className="title" style={{ fontSize: 26, marginBottom: 10 }}>Login</h1>
                        <div className="formGrid">
                            <div className="formRow">
                                <label className="fieldLabel">Username</label>
                                <input
                                    className="input"
                                    type="text"
                                    placeholder="Enter your username"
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
                        </div>

                        <div className="formActions">
                            <button className="btn btn--primary" type="button" onClick={handleLogin}>
                                Sign in
                            </button>
                        </div>
                    </section>
                </div>
            </div>
        </div>
    )
}
