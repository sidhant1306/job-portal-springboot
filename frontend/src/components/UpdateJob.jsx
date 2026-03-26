import React from 'react'
import { useState } from 'react';
import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import toast from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';
export const UpdateJob = () => {
    const { jobId } = useParams();
    const [jobTitle, setJobTitle] = useState("");
    const [jobDesc, setJobDesc] = useState("");
    const [jobType, setJobType] = useState("");
    const [startDate, setStartDate] = useState("");
    const [endDate, setEndDate] = useState("");
    const [minSalary, setMinSalary] = useState(0)
    const [maxSalary, setMaxSalary] = useState(0);
    const {token} = useContext(AuthContext);
    const navigate = useNavigate();
    const handleUpdateJob = async (jobId) => {
          try {
            await axios.put(`http://localhost:8080/company/updateJobByJobId/${jobId}`,{
                jobTitle: jobTitle,
                jobDesc: jobDesc,
                jobType: jobType,
                applicationStartDate: startDate,
                applicationEndDate: endDate,
                minJobSalary: minSalary,
                maxJobSalary: maxSalary
            },{
              headers : {
                Authorization : `Bearer ${token}` 
              }
            })
            toast.success("Job updated successfully");
            navigate(-1);
          }catch {
            toast.error("Could not update the job");
          }
        }
  return (
    <div className="page">
      <div className="container">
        <section className="card pageCard">
          <h1 className="title" style={{ fontSize: 26, marginBottom: 6 }}>Update Job</h1>
          <p className="subtitle">Edit job details and publish updates instantly.</p>

          <form style={{ marginTop: 14 }}>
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

              <div className="grid grid--2">
                <div className="formRow">
                  <label className="fieldLabel">Application Start Date</label>
                  <input
                    className="input"
                    type="date"
                    name="startDate"
                    required
                    onChange={(e) => setStartDate(e.target.value)}
                  />
                </div>
                <div className="formRow">
                  <label className="fieldLabel">Application End Date</label>
                  <input
                    className="input"
                    type="date"
                    name="endDate"
                    required
                    onChange={(e) => setEndDate(e.target.value)}
                  />
                </div>
              </div>

              <div className="grid grid--2">
                <div className="formRow">
                  <label className="fieldLabel">Minimum Salary</label>
                  <input
                    className="input"
                    type="number"
                    name="minSalary"
                    required
                    onChange={(e) => setMinSalary(e.target.value)}
                  />
                </div>
                <div className="formRow">
                  <label className="fieldLabel">Maximum Salary</label>
                  <input
                    className="input"
                    type="number"
                    name="maxSalary"
                    required
                    onChange={(e) => setMaxSalary(e.target.value)}
                  />
                </div>
              </div>
            </div>

            <div className="formActions" style={{ marginTop: 16 }}>
              <button className="btn btn--primary" type="button" onClick={() => handleUpdateJob(jobId)}>
                Update Job
              </button>
            </div>
          </form>
        </section>
      </div>
    </div>
  )
}
   
