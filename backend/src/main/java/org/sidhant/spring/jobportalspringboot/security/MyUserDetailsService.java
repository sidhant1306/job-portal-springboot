package org.sidhant.spring.jobportalspringboot.security;

import lombok.RequiredArgsConstructor;
import org.sidhant.spring.jobportalspringboot.dao.CompanyRepo;
import org.sidhant.spring.jobportalspringboot.dao.UsersRepo;
import org.sidhant.spring.jobportalspringboot.exceptions.ResourceNotFoundException;
import org.sidhant.spring.jobportalspringboot.model.Company;
import org.sidhant.spring.jobportalspringboot.model.Users;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class MyUserDetailsService implements UserDetailsService {
    private final UsersRepo usersRepo;
    private final CompanyRepo companyRepo;

    @Override
    public UserDetails loadUserByUsername(String username) throws UsernameNotFoundException {
        Users user = usersRepo.findByUserName(username);
        if(user != null) {
            return new CustomUserDetailsPrincipal(user);
        }

        Company company = companyRepo.findByCompanyName(username).orElse(null);
        if(company != null) {
            return new CustomUserDetailsPrincipal(company);
        }

        throw new ResourceNotFoundException("No user or company found with username: " + username);
    }
}