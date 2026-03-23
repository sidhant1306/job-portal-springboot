package org.sidhant.spring.jobportalspringboot.dao;

import org.sidhant.spring.jobportalspringboot.model.Job;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;


public interface JobRepo extends JpaRepository<Job, Integer> {
    Page<Job> findByCompanyCompanyName(String companyName, Pageable pageable);

    Page<Job> findByCompanyCompanyId(Integer companyId, Pageable pageable);
}