package org.sidhant.spring.jobportalspringboot.model;

import com.fasterxml.jackson.annotation.JsonBackReference;
import com.fasterxml.jackson.annotation.JsonIgnore;
import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import jakarta.persistence.*;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.sidhant.spring.jobportalspringboot.enums.Roles;

import java.util.List;

@Data
@Entity
@NoArgsConstructor
@AllArgsConstructor
public class Company {

    @Id
    @GeneratedValue(strategy = GenerationType.SEQUENCE)
    private Integer companyId;

    @Column(unique = true, nullable = false, length = 40)
    @NotBlank
    private String companyName;

    @Column(nullable = false)
    @NotBlank
    private String companyDetails;

    @Column(unique = true, nullable = false)
    @NotBlank
    private String companyEmail;

    @Column(nullable = false)
    @NotBlank
    private String companyPassword;

    @OneToMany(mappedBy = "company", cascade = {CascadeType.ALL})
    @JsonIgnoreProperties("company")
    private List<Job> jobList;

    @Enumerated(EnumType.STRING)
    @NotNull
    private Roles role;
}
