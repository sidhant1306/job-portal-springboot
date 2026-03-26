package org.sidhant.spring.jobportalspringboot.dao;

import org.sidhant.spring.jobportalspringboot.model.Job;
import org.sidhant.spring.jobportalspringboot.model.JobApplication;
import org.sidhant.spring.jobportalspringboot.model.Users;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

public interface JobApplicationRepo extends JpaRepository<JobApplication, Integer> {
    Page<JobApplication> findByJobJobId(Integer jobId, Pageable pageable);

    Page<JobApplication> findByUserUserName(String userName, Pageable pageable);

    boolean existsByJobAndUser(Job job, Users user);

    @Query("SELECT a FROM JobApplication a WHERE a.job.company.companyName = :companyName")
    Page<JobApplication> findByCompanyName(@Param("companyName") String companyName, Pageable pageable);

    void deleteByJobJobId(Integer jobId);
}