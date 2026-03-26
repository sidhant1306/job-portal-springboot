package org.sidhant.spring.jobportalspringboot.model;

import com.fasterxml.jackson.annotation.JsonBackReference;
import com.fasterxml.jackson.annotation.JsonIgnore;
import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.sidhant.spring.jobportalspringboot.enums.Statuses;

import java.time.LocalDate;

@Data
@Entity
@NoArgsConstructor
@AllArgsConstructor
public class JobApplication {

    @Id
    @GeneratedValue(strategy = GenerationType.SEQUENCE)
    private Integer applicationId;

    @ManyToOne
    @JoinColumn(name = "job_id")
    @JsonIgnoreProperties({"applications"})
    private Job job;

    @ManyToOne
    @JoinColumn(name = "user_id")
    private Users user;

    private LocalDate appliedDate;

    private String resumePath;

    @Enumerated(EnumType.STRING)
    private Statuses status;



}
