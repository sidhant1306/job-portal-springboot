package org.sidhant.spring.jobportalspringboot.model;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import com.fasterxml.jackson.annotation.JsonManagedReference;
import jakarta.persistence.*;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.sidhant.spring.jobportalspringboot.enums.JobTypes;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;

@Data
@Entity
@NoArgsConstructor
@AllArgsConstructor
public class Job {

    @Id
    @GeneratedValue(strategy = GenerationType.SEQUENCE)
    private Integer jobId;

    @Column(nullable = false, length = 30)
    @NotBlank
    private String jobTitle;

    @Column(nullable = false)
    @NotBlank
    private String jobDesc;


    @Column(nullable = false)
    @NotNull
    @Enumerated(EnumType.STRING)
    private JobTypes jobType;

    @Column(nullable = false)
    @NotNull
    private LocalDate applicationStartDate;

    @Column(nullable = false)
    @NotNull
    private LocalDate applicationEndDate;

    @Column(nullable = false)
    @NotNull
    private BigDecimal minJobSalary;

    @Column(nullable = false)
    @NotNull
    private BigDecimal maxJobSalary;


    @ManyToOne
    @JsonIgnoreProperties("jobList")
    @JoinColumn(name = "company_id")
    private Company company;

    @OneToMany(mappedBy = "job", cascade = {CascadeType.ALL}, orphanRemoval = true)
    @JsonIgnoreProperties({"job"})
    private List<JobApplication> applicationList;
}
