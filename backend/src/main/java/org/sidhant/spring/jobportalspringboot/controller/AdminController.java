package org.sidhant.spring.jobportalspringboot.controller;

import lombok.RequiredArgsConstructor;
import org.sidhant.spring.jobportalspringboot.model.Company;
import org.sidhant.spring.jobportalspringboot.model.Job;
import org.sidhant.spring.jobportalspringboot.model.Users;
import org.sidhant.spring.jobportalspringboot.service.AdminService;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequiredArgsConstructor
@RequestMapping("/admin")
public class AdminController {
    private final AdminService adminService;


    @GetMapping("/getAllUsers")
    public Page<Users> getAllUsers(Pageable pageable) {
        return adminService.getAllUsers(pageable);
    }
    @GetMapping("/getAllJobs")
    public Page<Job> getAllJobs(Pageable pageable) {
        return adminService.getAllJobs(pageable);
    }
    @GetMapping("/getAllCompanies")
    public Page<Company> getAllCompanies(Pageable pageable) {
        return adminService.getAllCompanies(pageable);
    }

    @DeleteMapping("/deleteUserByUserId/{userId}")
    public ResponseEntity<String> deleteUserByUserId(@PathVariable Integer userId) {
        return adminService.deleteUserByUserId(userId);
    }

    @DeleteMapping("/deleteCompanyByCompanyId/{companyId}")
    public ResponseEntity<String> deleteCompanyByCompanyId(@PathVariable Integer companyId) {
        return adminService.deleteCompanyByCompanyId(companyId);
    }
}
