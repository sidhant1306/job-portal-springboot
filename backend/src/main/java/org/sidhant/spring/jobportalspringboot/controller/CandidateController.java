package org.sidhant.spring.jobportalspringboot.controller;

import lombok.RequiredArgsConstructor;
import org.sidhant.spring.jobportalspringboot.model.JobApplication;
import org.sidhant.spring.jobportalspringboot.service.CandidateService;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

@RestController
@RequestMapping("/candidate")
@RequiredArgsConstructor
public class CandidateController {
    private final CandidateService candidateService;

    @PostMapping("/applyForJob/{jobId}")
    public ResponseEntity<String> apply(@RequestParam("resume") MultipartFile file, @PathVariable Integer jobId) {
        return candidateService.apply(file, jobId);
    }

    @GetMapping("/viewOwnApplications")
    public Page<JobApplication> viewOwnApplications(Pageable pageable) {
        return candidateService.viewOwnApplications(pageable);
    }

    @PutMapping("/updateProfile/")
    public ResponseEntity<String> updateProfile(@RequestParam String currentPassword, @RequestParam String newPassword) {
        return candidateService.updateProfile(currentPassword, newPassword);
    }

    @DeleteMapping("/withdrawApplication/{applicationId}")
    public ResponseEntity<String> withdrawApplication(@PathVariable Integer applicationId) {
        return candidateService.withdrawApplication(applicationId);
    }
}
