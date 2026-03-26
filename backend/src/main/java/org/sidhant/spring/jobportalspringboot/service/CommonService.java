package org.sidhant.spring.jobportalspringboot.service;

import lombok.RequiredArgsConstructor;
import org.sidhant.spring.jobportalspringboot.dao.CompanyRepo;
import org.sidhant.spring.jobportalspringboot.dao.JobRepo;
import org.sidhant.spring.jobportalspringboot.dao.UsersRepo;
import org.sidhant.spring.jobportalspringboot.dto.AuthResponse;
import org.sidhant.spring.jobportalspringboot.dto.LoginRequest;
import org.sidhant.spring.jobportalspringboot.enums.Roles;
import org.sidhant.spring.jobportalspringboot.exceptions.AlreadyExistsException;
import org.sidhant.spring.jobportalspringboot.model.Company;
import org.sidhant.spring.jobportalspringboot.model.Job;
import org.sidhant.spring.jobportalspringboot.model.Users;
import org.sidhant.spring.jobportalspringboot.security.JwtService;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class CommonService {
    private final UsersRepo usersRepo;
    private final CompanyRepo companyRepo;
    private final JobRepo jobRepo;
    private final BCryptPasswordEncoder passwordEncoder;
    private final AuthenticationManager authenticationManager;
    private final JwtService jwtService;

    public ResponseEntity<String> registerCandidate(Users user) {
        if (usersRepo.existsByUserName(user.getUserName()))
            throw new AlreadyExistsException("User already exists, Please try logging in");
        user.setUserPassword(passwordEncoder.encode(user.getUserPassword()));
        user.setRole(Roles.CANDIDATE);
        usersRepo.save(user);
        return new ResponseEntity<>("Candidate Registered Successfully", HttpStatus.CREATED);
    }

    public ResponseEntity<String> registerAdmin(Users user) {
        if (usersRepo.existsByUserName(user.getUserName()))
            throw new AlreadyExistsException("User already exists, Please try logging in");
        user.setUserPassword(passwordEncoder.encode(user.getUserPassword()));
        user.setRole(Roles.ADMIN);
        usersRepo.save(user);
        return new ResponseEntity<>("Admin Registered Successfully", HttpStatus.CREATED);
    }

    public ResponseEntity<String> registerCompany(Company company) {
        if(companyRepo.existsByCompanyName(company.getCompanyName()))
            throw new AlreadyExistsException("Company already exists, Please try logging in");
        company.setCompanyPassword(passwordEncoder.encode(company.getCompanyPassword()));
        company.setRole(Roles.COMPANY);
        companyRepo.save(company);
        return new ResponseEntity<>("Company Registered Successfully", HttpStatus.CREATED);

    }

    public Page<Job> getJobListByCompanyName(String companyName, Pageable pageable) {
        return jobRepo.findByCompanyCompanyName(companyName, pageable);
    }

    public Page<Job> getAllJobs(Pageable pageable) {
        return jobRepo.findAll(pageable);
    }

    public Page<Job> getJobListByCompanyId(Integer companyId, Pageable pageable) {
        return jobRepo.findByCompanyCompanyId(companyId, pageable);
    }

    public ResponseEntity<AuthResponse> login(LoginRequest loginRequest) {
        Authentication authentication = authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(loginRequest.username(), loginRequest.password())
        );

        UserDetails principal = (UserDetails) authentication.getPrincipal();
        String role = principal.getAuthorities()
                .stream()
                .map(GrantedAuthority::getAuthority)
                .findFirst()
                .orElseThrow(() -> new BadCredentialsException("User role not found"));

        String token = jwtService.generateJwtToken(principal.getUsername(), role);
        AuthResponse response = new AuthResponse(token, principal.getUsername(), role, "Login successful");
        return ResponseEntity.ok(response);
    }


}
