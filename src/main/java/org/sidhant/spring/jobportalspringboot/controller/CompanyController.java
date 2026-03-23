package org.sidhant.spring.jobportalspringboot.controller;

import lombok.RequiredArgsConstructor;
import org.sidhant.spring.jobportalspringboot.enums.Statuses;
import org.sidhant.spring.jobportalspringboot.model.Job;
import org.sidhant.spring.jobportalspringboot.model.JobApplication;
import org.sidhant.spring.jobportalspringboot.service.CompanyService;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/company")
@RequiredArgsConstructor
public class CompanyController {
    private final CompanyService companyService;

    @PostMapping("/postJob")
    public ResponseEntity<Job> postJob(@RequestBody Job job) {
        return companyService.postJob(job);
    }

    @GetMapping("/getApplicantsByJobId/{jobId}")
    public Page<JobApplication> getApplicantsByJobId(@PathVariable Integer jobId, Pageable pageable) {
        return companyService.getApplicantsListByJobId(jobId, pageable);
    }

    @DeleteMapping("/deleteJobByJobId/{jobId}")
    public ResponseEntity<String> deleteJobByJobId(@PathVariable Integer jobId) {
        return companyService.deleteJobByJobId(jobId);
    }

    @PutMapping("/updateJobByJobId/{jobId}")
    public ResponseEntity<Job> updateJob(@RequestBody Job job, @PathVariable Integer jobId) {
        return companyService.updateJob(job, jobId);
    }

    @PutMapping("/applications/{applicationId}/status")
    public ResponseEntity<JobApplication> updateStatus(@PathVariable Integer applicationId, @RequestParam Statuses status) {
        return ResponseEntity.ok(companyService.updateApplicationStatus(applicationId, status));
    }

}
