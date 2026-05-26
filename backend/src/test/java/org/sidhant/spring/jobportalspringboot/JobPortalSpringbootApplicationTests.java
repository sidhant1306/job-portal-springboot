package org.sidhant.spring.jobportalspringboot;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.sidhant.spring.jobportalspringboot.dao.CompanyRepo;
import org.sidhant.spring.jobportalspringboot.dao.JobRepo;
import org.sidhant.spring.jobportalspringboot.enums.JobTypes;
import org.sidhant.spring.jobportalspringboot.enums.Roles;
import org.sidhant.spring.jobportalspringboot.model.Company;
import org.sidhant.spring.jobportalspringboot.model.Job;
import org.sidhant.spring.jobportalspringboot.service.CommonService;
import org.sidhant.spring.jobportalspringboot.service.CompanyService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageImpl;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContext;
import org.springframework.security.core.context.SecurityContextHolder;

import javax.swing.text.html.Option;
import java.util.Arrays;
import java.util.List;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;


@SpringBootTest
@ExtendWith(MockitoExtension.class)
class JobPortalSpringbootApplicationTests {
    @Mock
     JobRepo jobRepo;
    @Mock
    CompanyRepo companyRepo;
    @InjectMocks
    CommonService commonService;
    @InjectMocks
    private CompanyService companyService;

    @Test
    void testGetAllJobs() {
        Pageable pageable  = PageRequest.of(0, 2);

        Job job1 = new Job();
        job1.setJobDesc("job one desc");
        job1.setJobType(JobTypes.ONSITE);
        job1.setJobTitle("title 1");
        job1.setJobId(3);

        Job job2 = new Job();
        job1.setJobDesc("job one desc");
        job1.setJobType(JobTypes.REMOTE);
        job1.setJobTitle("title 2");
        job1.setJobId(4);

        List<Job> jobList = Arrays.asList(job1, job2);

        Page<Job> fakePage = new PageImpl<>(jobList, pageable, jobList.size());

        when(jobRepo.findAll(pageable)).thenReturn(fakePage);

        Page<Job> result = commonService.getAllJobs(pageable);

        assertEquals(2, result.getContent().size());
        assertEquals(job1.getJobTitle(),result.getContent().get(0).getJobTitle());

    }
    @Test
    void testPostJob() {

        Authentication auth = mock(Authentication.class);
        when(auth.getName()).thenReturn("Google");
        SecurityContextHolder.getContext().setAuthentication(auth);

        Company company = new Company();
        company.setCompanyName("Google");

        when(companyRepo.findByCompanyName("Google")).thenReturn(Optional.of(company));

        Job job1 = new Job();
        job1.setJobDesc("job one desc");
        job1.setJobType(JobTypes.ONSITE);
        job1.setJobTitle("title 1");
        job1.setJobId(3);
        job1.setCompany(company);

        when(jobRepo.save(any(Job.class))).thenReturn(job1);

        ResponseEntity<Job> result = companyService.postJob(job1);

        assertEquals(HttpStatus.CREATED, result.getStatusCode());
        assertEquals(company, result.getBody().getCompany());
        assertEquals(job1.getJobId(), result.getBody().getJobId());

        // failing test :
//        assertEquals("microsoft", result.getBody().getCompany().getCompanyName());

        // check if the methods were called during the test

        verify(companyRepo).findByCompanyName("Google");
        verify(jobRepo).save(job1);
    }

    @Test
    void testGetAllCompanyApplications() {

    }

}
