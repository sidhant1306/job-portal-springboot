import toast from 'react-hot-toast';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import React, { useState, useEffect } from 'react'
import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
export const JobsCard = () => {
  const [jobs, setJobs] = useState([]);
  const navigate = useNavigate();
  const{token} = useContext(AuthContext);
  useEffect(() => {
    const fetchJobs = async () => {
      try {
        const response = await axios.get("http://localhost:8080/common/getAllJobs", {
          params: {
            page: 0,
            size: 10
          }, 
          headers: { Authorization: `Bearer ${token}` }
        });
        setJobs(response.data.content);
      } catch {
        toast.error("Failed to fetch jobs. Please try again later.");
      }
    };

    fetchJobs();
  }, [token]);


  return (
    <div className="list">
      {jobs && jobs.map((job) => (
        <article key={job.jobId} className="card jobCard">
          <div className="jobTop">
            <div>
              <h3 className="jobTitle">{job.jobTitle}</h3>
              <p className="mutedSmall" style={{ marginTop: 0 }}>{job.companyName}</p>
            </div>
            <span className="tag">{job.jobType}</span>
          </div>

          <p className="jobDesc">{job.jobDesc}</p>

          <div className="jobMeta">
            <div className="metaItem">
              <span className="metaLabel">Registration</span>
              <span className="metaValue">
                {job.applicationStartDate} - {job.applicationEndDate}
              </span>
            </div>
            <div className="metaItem">
              <span className="metaLabel">Salary</span>
              <span className="metaValue">
                {job.minJobSalary} - {job.maxJobSalary}
              </span>
            </div>
          </div>

          <div className="cardActions">
            <button className="btn btn--primary" type="button" onClick={() => navigate(`/apply/${job.jobId}`)}>
              Apply
            </button>
          </div>
        </article>
      ))}
    </div>
  )
}
