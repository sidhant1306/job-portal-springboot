package org.sidhant.spring.jobportalspringboot.service;

import jakarta.mail.MessagingException;
import lombok.RequiredArgsConstructor;
import org.sidhant.spring.jobportalspringboot.dao.JobApplicationRepo;
import org.sidhant.spring.jobportalspringboot.dao.JobRepo;
import org.sidhant.spring.jobportalspringboot.dao.UsersRepo;
import org.sidhant.spring.jobportalspringboot.dto.SimpleEmailRequest;
import org.sidhant.spring.jobportalspringboot.enums.Statuses;
import org.sidhant.spring.jobportalspringboot.exceptions.ResourceNotFoundException;
import org.sidhant.spring.jobportalspringboot.model.Job;
import org.sidhant.spring.jobportalspringboot.model.JobApplication;
import org.sidhant.spring.jobportalspringboot.model.Users;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;

import java.time.LocalDate;

@Service
@RequiredArgsConstructor
public class CandidateService {
    private final JobApplicationRepo jobApplicationRepo;
    private final UsersRepo usersRepo;
    private final BCryptPasswordEncoder passwordEncoder;
    private final JobRepo jobRepo;
    private final FileStorageService fileStorageService;
    private final EmailAttachmentService emailAttachmentService;


    public Page<JobApplication> viewOwnApplications(Pageable pageable) {
        String userName = SecurityContextHolder.getContext().getAuthentication().getName();
        return jobApplicationRepo.findByUserUserName(userName, pageable);
    }

    @Transactional
    public ResponseEntity<String> updateProfile(String currentPassword, String newPassword) {
        String username = SecurityContextHolder.getContext().getAuthentication().getName();
        Users existingUser = usersRepo.findByUserName(username);
        if(!passwordEncoder.matches(currentPassword, existingUser.getUserPassword()))
            throw new IllegalArgumentException("Wrong current password, Please try again");
        existingUser.setUserPassword(passwordEncoder.encode(newPassword));

        return new ResponseEntity<>("Password updated successfully", HttpStatus.OK);
    }
    @Transactional
    public ResponseEntity<String> withdrawApplication(Integer applicationId) {
        String userName = SecurityContextHolder.getContext().getAuthentication().getName();

        Users user = usersRepo.findByUserName(userName);
        JobApplication application = jobApplicationRepo.findById(applicationId).orElseThrow(
                () -> new ResourceNotFoundException("No application found with id : " +applicationId)
        );

        if(!(application.getUser().getUserId().equals(user.getUserId()))) {
            throw new RuntimeException("You are not authorized to withdraw this application");
        }

        jobApplicationRepo.deleteById(applicationId);
        return new ResponseEntity<>("Application with application id : " +applicationId + " deleted successfully", HttpStatus.OK);
    }

    public ResponseEntity<String> apply(MultipartFile file, Integer jobId) {
        JobApplication application = new JobApplication();
        String userName = SecurityContextHolder.getContext().getAuthentication().getName();

        Users user = usersRepo.findByUserName(userName);
        Job job = jobRepo.findById(jobId).orElseThrow(
                () -> new ResourceNotFoundException("No job found with provided id " +jobId)
        );
        if(LocalDate.now().isAfter(job.getApplicationEndDate())) {
            throw new IllegalArgumentException("End date of applying was " +job.getApplicationEndDate());
        }
        application.setUser(user);
        application.setStatus(Statuses.PENDING);
        application.setJob(job);
        application.setAppliedDate(LocalDate.now());
        String fileName = fileStorageService.storeFile(file);
        application.setResumePath(fileName);

        if(jobApplicationRepo.existsByJobAndUser(job,user))
            throw new IllegalArgumentException("Cannot apply for the job twice");
        jobApplicationRepo.save(application);

        // email stuff :
        String jobTitle = application.getJob().getJobTitle();
        String companyName = job.getCompany().getCompanyName();

        SimpleEmailRequest request = new SimpleEmailRequest();

        request.setToEmail(user.getUserEmail());
        request.setSubject("Your application for " + jobTitle + " at " + companyName + " has been received");
        request.setBody(
                """
    <div style="font-family: Arial, sans-serif; line-height: 1.6;">

        <h2 style="color: #2c3e50;">Application Received</h2>
        <hr>

        <p>Dear %s,</p>

        <p>Thank you for applying for the position of <b>%s</b> at <b>%s</b>.</p>

        <p>We have successfully received your application and our team is currently reviewing your profile.</p>

        <p>If your qualifications match our requirements, we will contact you for the next steps.</p>

        <p>We appreciate your interest in joining <b>%s</b>.</p>

        <br>

        <p>Best regards,<br>
        %s Team</p>

    </div>
""".formatted(userName, jobTitle, companyName, companyName, companyName)
        );
        try {
            emailAttachmentService.sendSimpleEmail(request);
        } catch (MessagingException e) {
            System.out.println("Could not send email");
        }
        return new ResponseEntity<>("Applied successfully", HttpStatus.OK);
    }

}
