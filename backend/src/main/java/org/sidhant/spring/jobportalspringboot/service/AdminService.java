package org.sidhant.spring.jobportalspringboot.service;

import lombok.RequiredArgsConstructor;
import org.sidhant.spring.jobportalspringboot.dao.CompanyRepo;
import org.sidhant.spring.jobportalspringboot.dao.JobRepo;
import org.sidhant.spring.jobportalspringboot.dao.UsersRepo;
import org.sidhant.spring.jobportalspringboot.exceptions.ResourceNotFoundException;
import org.sidhant.spring.jobportalspringboot.model.Company;
import org.sidhant.spring.jobportalspringboot.model.Job;
import org.sidhant.spring.jobportalspringboot.model.Users;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;


@Service
@RequiredArgsConstructor
public class AdminService {

    private final CompanyRepo companyRepo;
    private final UsersRepo usersRepo;
    private final JobRepo jobRepo;


    public Page<Users> getAllUsers(Pageable pageable) {
        return usersRepo.findAll(pageable);
    }

    public Page<Company> getAllCompanies(Pageable pageable) {
        return companyRepo.findAll(pageable);
    }
    @Transactional
    public ResponseEntity<String> deleteUserByUserId(Integer userId) {
        if(!usersRepo.existsById(userId))
            throw new ResourceNotFoundException("No user found with the provided userId");

        usersRepo.deleteById(userId);
        return new ResponseEntity<>("User with id : " +userId + " deleted Successfully", HttpStatus.OK);
    }
    @Transactional
    public ResponseEntity<String> deleteCompanyByCompanyId(Integer companyId) {
        if(!companyRepo.existsById(companyId))
            throw new ResourceNotFoundException("No company found with the provided userId");

        companyRepo.deleteById(companyId);
        return new ResponseEntity<>("Company with id : " +companyId + "deleted Successfully", HttpStatus.OK);
    }

    public Page<Job> getAllJobs(Pageable pageable) {
        return jobRepo.findAll(pageable);
    }
}
