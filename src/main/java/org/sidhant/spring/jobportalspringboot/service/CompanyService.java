package org.sidhant.spring.jobportalspringboot.service;

import jakarta.mail.MessagingException;
import lombok.RequiredArgsConstructor;
import org.sidhant.spring.jobportalspringboot.dao.CompanyRepo;
import org.sidhant.spring.jobportalspringboot.dao.JobApplicationRepo;
import org.sidhant.spring.jobportalspringboot.dao.JobRepo;
import org.sidhant.spring.jobportalspringboot.dto.SimpleEmailRequest;
import org.sidhant.spring.jobportalspringboot.enums.Statuses;
import org.sidhant.spring.jobportalspringboot.exceptions.ResourceNotFoundException;
import org.sidhant.spring.jobportalspringboot.model.Company;
import org.sidhant.spring.jobportalspringboot.model.Job;
import org.sidhant.spring.jobportalspringboot.model.JobApplication;
import org.sidhant.spring.jobportalspringboot.model.Users;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;

@Service
@RequiredArgsConstructor
public class CompanyService {
    private final JobRepo jobRepo;
    private final JobApplicationRepo jobApplicationRepo;
    private final CompanyRepo companyRepo;
    private final EmailAttachmentService emailAttachmentService;

    public ResponseEntity<Job> postJob(Job job) {
        job.setApplicationStartDate(LocalDate.now());
        String companyName = SecurityContextHolder.getContext().getAuthentication().getName();
        Company company = companyRepo.findByCompanyName(companyName).orElseThrow(
                () -> new ResourceNotFoundException("Not eligible")
        );
        job.setCompany(company);
        jobRepo.save(job);
        return new ResponseEntity<>(job, HttpStatus.CREATED);
    }

    public Page<JobApplication> getApplicantsListByJobId(Integer jobId, Pageable pageable) {
        return jobApplicationRepo.findByJobJobId(jobId, pageable);
    }


    public ResponseEntity<String> deleteJobByJobId(Integer jobId) {
        if(!jobRepo.existsById(jobId))
            throw new ResourceNotFoundException("No job found with provided id " +jobId);

        jobRepo.deleteById(jobId);
        return new ResponseEntity<>("Job with id " +jobId + " deleted successfully", HttpStatus.OK);
    }

    @Transactional
    public ResponseEntity<Job> updateJob(Job updatedJob, Integer jobId) {
        Job existingJob = jobRepo.findById(jobId).orElseThrow(
                () -> new ResourceNotFoundException("No job found with provided job id: " +jobId)
        );

        existingJob.setJobTitle(updatedJob.getJobTitle());
        existingJob.setJobDesc(updatedJob.getJobDesc());
        existingJob.setJobType(updatedJob.getJobType());
        existingJob.setMinJobSalary(updatedJob.getMinJobSalary());
        existingJob.setMaxJobSalary(updatedJob.getMaxJobSalary());
        existingJob.setApplicationStartDate(updatedJob.getApplicationStartDate());
        existingJob.setApplicationEndDate(updatedJob.getApplicationEndDate());

        jobRepo.save(existingJob);
        return new ResponseEntity<>(existingJob,HttpStatus.OK);
    }

    public JobApplication updateApplicationStatus(Integer applicationId, Statuses status) {
        JobApplication application = jobApplicationRepo.findById(applicationId)
                .orElseThrow(() -> new ResourceNotFoundException("Application not found with id: " + applicationId));

        application.setStatus(status);
        Users user = application.getUser();
        String companyName = SecurityContextHolder.getContext().getAuthentication().getName();
        String userName = user.getUserName();
        String jobTitle = application.getJob().getJobTitle();

        SimpleEmailRequest request = new SimpleEmailRequest();
        request.setToEmail(user.getUserEmail());
        if(status == Statuses.ACCEPTED) {
            request.setSubject("Congratulations! Your application has been selected - " +companyName);
            request.setBody("""
                    <p>Dear %s,</p>

                    <p>We are pleased to inform you that your application for the position of <b> %s </b> at <b> %s </b> has been <b>accepted</b>.</p>

                    <p>Our team will contact you shortly with the next steps regarding the hiring process.</p>

                    <p>Congratulations and we look forward to working with you!</p>

                    <br>

                    <p>Best regards,<br>
                     %s Team</p>
                    """.formatted(userName, jobTitle, companyName, companyName)
        );
        }
        else if(status == Statuses.REJECTED){
            request.setSubject("Update on your application – " +companyName);
            request.setBody("""
                    <p>Dear %s,</p>
                    
                    <p>Thank you for your interest in the position of <b> %s </b> at <b> %s </b>.</p>
                    
                    <p>After careful consideration, we regret to inform you that your application has not been selected at this time.</p>
                    
                    <p>We encourage you to apply for future opportunities that match your profile.</p>
                    
                    <p>We wish you all the best in your job search.</p>
                    
                    <br>
                    
                    <p>Best regards,<br>
                    %s Team</p>
                    """.formatted(userName, jobTitle, companyName, companyName)
            );
        }
            try {
                emailAttachmentService.sendSimpleEmail(request);
            } catch (MessagingException e) {
                System.out.println("Email failed: " + e.getMessage());
            }
        return jobApplicationRepo.save(application);
    }
}
