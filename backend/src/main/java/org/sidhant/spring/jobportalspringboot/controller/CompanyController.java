package org.sidhant.spring.jobportalspringboot.controller;

import lombok.RequiredArgsConstructor;
import org.sidhant.spring.jobportalspringboot.enums.Statuses;
import org.sidhant.spring.jobportalspringboot.model.Job;
import org.sidhant.spring.jobportalspringboot.model.JobApplication;
import org.sidhant.spring.jobportalspringboot.service.CompanyService;
import org.sidhant.spring.jobportalspringboot.service.FileStorageService;
import org.springframework.core.io.Resource;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/company")
@RequiredArgsConstructor
public class CompanyController {
    private final CompanyService companyService;
    private final FileStorageService fileStorageService;

    @PostMapping("/postJob")
    public ResponseEntity<Job> postJob(@RequestBody Job job) {
        return companyService.postJob(job);
    }

    @GetMapping("/getApplicantsByJobId/{jobId}")
    public Page<JobApplication> getApplicantsByJobId(@PathVariable Integer jobId, Pageable pageable) {
        return companyService.getApplicantsListByJobId(jobId, pageable);
    }

    @GetMapping("/getAllCompanyApplications")
    public Page<JobApplication> getAllCompanyApplications(Pageable pageable) {
        return companyService.getAllCompanyApplications(pageable);
    }

    @GetMapping("/getAllCompanyJobs")
    public Page<Job> getAllCompanyJobs(Pageable pageable) {
        return companyService.getAllCompanyJobs(pageable);
    }

    @GetMapping("/downloadResume/{fileName}")
    public Resource downloadResume(@PathVariable String fileName) {
        return fileStorageService.downloadFile(fileName);
    }

    @DeleteMapping("/deleteJobByJobId/{jobId}")
    public ResponseEntity<String> deleteJobByJobId(@PathVariable Integer jobId) {
        return companyService.deleteJobByJobId(jobId);
    }

    @PutMapping("/updateJobByJobId/{jobId}")
    public ResponseEntity<Job> updateJob(@RequestBody Job job, @PathVariable Integer jobId) {
        return companyService.updateJob(job, jobId);
    }

    @PutMapping("/reviewApplication/{applicationId}/status")
    public ResponseEntity<JobApplication> updateStatus(@PathVariable Integer applicationId, @RequestParam Statuses status) {
        return ResponseEntity.ok(companyService.updateApplicationStatus(applicationId, status));
    }


}
