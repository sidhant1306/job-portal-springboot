import React, { useContext } from 'react'
import { AuthContext } from '../../context/AuthContext';
import toast from 'react-hot-toast';
import {useState, useEffect} from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
export const ViewAllApplications = () => {
    const [applications, setApplications] = useState([]);
    const {token} = useContext(AuthContext);
    const navigate = useNavigate();

    useEffect( () => {
        const fetchApplication = async () => {
            try {
               const response = await axios.get("http://localhost:8080/company/getAllCompanyApplications", 
               {
                params : {
                    page : 0, 
                    size : 10
                }, 
                headers : {
                    Authorization : `Bearer ${token}`
                }
               } 
            )
            setApplications(response.data.content); 
            }catch {
                toast.error("Could not fetch data from the server, Please try again after some time.");
                navigate("/companyDashboard");
            }
        }
        fetchApplication();
    }, [navigate, token])

    const handleViewResume = async (resumePath) => {
      try {
        const response = await axios.get(`http://localhost:8080/company/downloadResume/${encodeURIComponent(resumePath)}`,{
          headers : {
            Authorization : `Bearer ${token}`,
          },
           responseType : "blob"
      })

      const contentType = response.headers["content-type"] || response.data.type || "application/octet-stream";
      const blob = new Blob([response.data], { type: contentType });
      const url = window.URL.createObjectURL(blob);
      const previewWindow = window.open(url, "_blank", "noopener,noreferrer");

      if (!previewWindow) {
        const link = document.createElement("a");
        link.href = url;
        link.download = resumePath.split("/").pop() || "resume";
        document.body.appendChild(link);
        link.click();
        link.remove();
      }

      setTimeout(() => window.URL.revokeObjectURL(url), 60000);
      }catch {
        toast.error("Could not get the resume");
      }
    }

    
  return (
    <div className="page">
      <div className="container">
        <section className="card pageCard" style={{ marginBottom: 16 }}>
          <h1 className="title" style={{ fontSize: 26, marginBottom: 6 }}>Company Applications</h1>
          <p className="subtitle">Review candidates, view resumes, and update statuses.</p>
        </section>

        <div className="list">
          {applications &&
            applications.map((application) => (
              <article key={application.applicationId} className="card jobCard">
                <div className="jobTop">
                  <div>
                    <h3 className="jobTitle">{application.job.jobTitle}</h3>
                    <p className="mutedSmall" style={{ marginTop: 0 }}>
                      Candidate ID: {application.user.userId}
                    </p>
                  </div>
                  <span className="tag">{application.status}</span>
                </div>

                <div className="jobMeta" style={{ marginTop: 10 }}>
                  <div className="metaItem">
                    <span className="metaLabel">Applied</span>
                    <span className="metaValue">{application.appliedDate}</span>
                  </div>
                  <div className="metaItem">
                    <span className="metaLabel">Status</span>
                    <span className="metaValue">{application.status}</span>
                  </div>
                </div>

                <div className="cardActions">
                  <button
                    className="btn btn--ghost"
                    type="button"
                    onClick={() => handleViewResume(application.resumePath)}
                  >
                    View Resume
                  </button>
                  <button
                    className="btn btn--primary"
                    type="button"
                    onClick={() => navigate(`/reviewApplication/${application.applicationId}`)}
                  >
                    Review Application
                  </button>
                </div>
              </article>
            ))}
        </div>
      </div>
    </div>
  )
}
