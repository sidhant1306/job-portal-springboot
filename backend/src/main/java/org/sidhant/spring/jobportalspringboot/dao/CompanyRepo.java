package org.sidhant.spring.jobportalspringboot.dao;

import jakarta.validation.constraints.NotBlank;
import org.sidhant.spring.jobportalspringboot.model.Company;
import org.sidhant.spring.jobportalspringboot.model.Job;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface CompanyRepo extends JpaRepository<Company, Integer> {
    boolean existsByCompanyName(@NotBlank String companyName);

    Optional<Company> findByCompanyName(String companyName);


}