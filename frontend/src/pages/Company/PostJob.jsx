import React, { useContext } from 'react'
import { useNavigate } from 'react-router-dom';
import {useState} from 'react'
import axios from 'axios';
import toast from 'react-hot-toast';
import { AuthContext } from '../../context/AuthContext'

export const PostJob = () => {
    const [jobTitle, setJobTitle] = useState("");
    const [jobDesc, setJobDesc] = useState("");
    const [jobType, setJobType] = useState("");
    const [endDate, setEndDate] = useState("");
    const [minSalary, setMinSalary] = useState(0)
    const [maxSalary, setMaxSalary] = useState(0);
    const navigate = useNavigate();
    const {token} = useContext(AuthContext);

    
    const handleSubmit = async (e) => {
        e.preventDefault();
        try { 
            await axios.post("http://localhost:8080/company/postJob",
                {
                jobTitle: jobTitle,
                jobDesc: jobDesc,
                jobType: jobType,   
                endDate: endDate,
                minJobSalary: minSalary,
                maxJobSalary: maxSalary, 
                applicationEndDate : endDate
                },
                {
                    headers : {
                    "Authorization" : `Bearer ${token}`
                }
            }
             )

             toast.success("Job published successfully");
             navigate("/companyDashboard")
            }catch {
                toast.error("Could not call the api");
                navigate("/companyDashboard")

            }
        }
    
  return (
    <div className="page">
      <div className="container">
        <section className="card pageCard">
          <h1 className="title" style={{ fontSize: 26, marginBottom: 6 }}>Post a Job</h1>
          <p className="subtitle">Publish job details so candidates can apply confidently.</p>

          <form style={{ marginTop: 14 }} onSubmit={handleSubmit}>
            <div className="formGrid">
              <div className="formRow">
                <label className="fieldLabel">Job Title</label>
                <input
                  className="input"
                  type="text"
                  name="jobTitle"
                  required
                  onChange={(e) => setJobTitle(e.target.value)}
                />
              </div>

              <div className="formRow">
                <label className="fieldLabel">Job Description</label>
                <input
                  className="input"
                  type="text"
                  name="jobDescription"
                  required
                  onChange={(e) => setJobDesc(e.target.value)}
                />
              </div>

              <div className="formRow">
                <label className="fieldLabel">Job Type</label>
                <input
                  className="input"
                  type="text"
                  name="jobType"
                  required
                  onChange={(e) => setJobType(e.target.value)}
                />
              </div>

              <div className="formRow">
                <label className="fieldLabel">Application End Date</label>
                <input
                  className="input"
                  type="date"
                  name="applicationEndDate"
                  required
                  onChange={(e) => setEndDate(e.target.value)}
                />
              </div>

              <div className="grid grid--2">
                <div className="formRow">
                  <label className="fieldLabel">Minimum Job Salary</label>
                  <input
                    className="input"
                    type="number"
                    name="minimumSalary"
                    required
                    onChange={(e) => setMinSalary(e.target.value)}
                  />
                </div>

                <div className="formRow">
                  <label className="fieldLabel">Maximum Job Salary</label>
                  <input
                    className="input"
                    type="number"
                    name="maximumSalary"
                    required
                    onChange={(e) => setMaxSalary(e.target.value)}
                  />
                </div>
              </div>
            </div>

            <div className="formActions">
              <button className="btn btn--primary" type="submit">
                Publish Job
              </button>
            </div>
          </form>
        </section>
      </div>
    </div>
  )
}
