package org.sidhant.spring.jobportalspringboot.controller;

import lombok.RequiredArgsConstructor;
import jakarta.validation.Valid;
import org.sidhant.spring.jobportalspringboot.dto.AuthResponse;
import org.sidhant.spring.jobportalspringboot.dto.LoginRequest;
import org.sidhant.spring.jobportalspringboot.model.Company;
import org.sidhant.spring.jobportalspringboot.model.Job;
import org.sidhant.spring.jobportalspringboot.model.Users;
import org.sidhant.spring.jobportalspringboot.service.CommonService;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/common")
@RequiredArgsConstructor
public class CommonController {
    private final CommonService commonService;

    @PostMapping("/register/candidate")
    public ResponseEntity<String> registerCandidate(@RequestBody Users user){
        return commonService.registerCandidate(user);
    }

    @PostMapping("admin/register")
    public ResponseEntity<String> registerAdmin(@RequestBody Users user){
        return commonService.registerAdmin(user);
    }

    @PostMapping("company/register")
    public ResponseEntity<String> registerCompany(@RequestBody Company company){
        return commonService.registerCompany(company);
    }

    @PostMapping("/login")
    public ResponseEntity<AuthResponse> login(@Valid @RequestBody LoginRequest loginRequest) {
        return commonService.login(loginRequest);
    }

    @GetMapping("/getJobsByCompanyName/{companyName}")
    public Page<Job> getJobListByCompanyName(@PathVariable String companyName, Pageable pageable) {
        return commonService.getJobListByCompanyName(companyName, pageable);
    }

    @GetMapping("/getAllJobs")
    public Page<Job> getAllJobs(Pageable pageable) {
        return commonService.getAllJobs(pageable);
    }

    @GetMapping("/getJobsByCompanyId/{companyId}")
    public Page<Job> getJobListByCompanyName(@PathVariable Integer companyId, Pageable pageable) {
        return commonService.getJobListByCompanyId(companyId, pageable);
    }
}
