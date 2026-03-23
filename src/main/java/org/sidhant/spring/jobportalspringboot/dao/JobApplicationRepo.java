package org.sidhant.spring.jobportalspringboot.dao;

import org.sidhant.spring.jobportalspringboot.model.Job;
import org.sidhant.spring.jobportalspringboot.model.JobApplication;
import org.sidhant.spring.jobportalspringboot.model.Users;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;

public interface JobApplicationRepo extends JpaRepository<JobApplication, Integer> {
    Page<JobApplication> findByJobJobId(Integer jobId, Pageable pageable);

    Page<JobApplication> findByUserUserName(String userName, Pageable pageable);

    boolean existsByJobAndUser(Job job, Users user);
}