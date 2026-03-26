import {RegisterCandidate} from "../pages/Users/RegisterCandidate.jsx"
import {UserDashboard} from "../pages/Users/UserDashboard.jsx"
import {ApplyJob} from "../pages/Users/ApplyJob.jsx"
import {ViewApplications} from "../pages/Users/ViewApplications.jsx"

import {RegisterCompany} from "../pages/Company/RegisterCompany.jsx"
import {CompanyDashboard} from "../pages/Company/CompanyDashboard.jsx"
import {PostJob} from "../pages/Company/PostJob.jsx"
import {ViewAllApplications} from "../pages/Company/ViewAllApplications.jsx"
import {ReviewApplication} from "../pages/Company/ReviewApplication.jsx"
import {CompanyJobsCard} from "../pages/Company/CompanyJobsCard.jsx"

import {AdminDashboard} from "../pages/Admin/AdminDashboard.jsx"
import {ManageUsers} from "../pages/Admin/ManageUsers.jsx"
import {ManageCompanies} from "../pages/Admin/ManageCompanies.jsx"
import {ManageJobs} from "../pages/Admin/ManageJobs.jsx"
import {Home} from "../pages/Home.jsx"
import {Login} from "../pages/Login.jsx"
import { Routes, Route } from "react-router-dom";
import { UpdateJob } from "../components/UpdateJob.jsx";
import { UpdateProfile } from "../pages/Users/UpdateProfile.jsx";
export const Routing = () => {
    return (
            <Routes>
            <Route path = "/" element = {<Home/>}/>
            <Route path = "/registerCandidate" element = {<RegisterCandidate/>}/>
            <Route path = "/registerCompany" element = {<RegisterCompany/>}/>
            <Route path = "/login" element = {<Login/>}/>
            <Route path = "/userDashboard" element = {<UserDashboard/>}/>
            <Route path = "/companyDashboard" element = {<CompanyDashboard/>}/>
            <Route path = "/apply/:jobId" element = {<ApplyJob/>}/>
            <Route path = "/viewApplications" element = {<ViewApplications/>}/>
            <Route path = "/postjob" element = {<PostJob/>}/>
            <Route path = "/viewAllApplications" element = {<ViewAllApplications/>}/>
            <Route path = "/reviewApplication/:applicationId" element = {<ReviewApplication/>}/>
            <Route path = "/companyJobsCard" element = {<CompanyJobsCard/>}/>
            <Route path = "/adminDashboard" element = {<AdminDashboard/>}/>
            <Route path = "/manageUsers" element = {<ManageUsers/>}/>
            <Route path = "/manageCompanies" element = {<ManageCompanies/>}/>
            <Route path = "/manageJobs" element = {<ManageJobs/>}/>
                <Route path = "/updateJob/:jobId" element = {<UpdateJob/>}/>
                <Route path = "/updateProfile" element = {<UpdateProfile/>}/>
        </Routes>
    )
}
