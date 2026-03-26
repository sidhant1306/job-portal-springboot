package org.sidhant.spring.jobportalspringboot.model;

import jakarta.persistence.*;
import jakarta.validation.constraints.NotBlank;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.sidhant.spring.jobportalspringboot.enums.Roles;

@Data
@Entity
@NoArgsConstructor
@AllArgsConstructor
public class Users {

    @Id
    @GeneratedValue(strategy = GenerationType.SEQUENCE)
    private Integer userId;

    @Column(unique = true, nullable = false, length = 20)
    @NotBlank
    private String userName;

    @Column(nullable = false)
    @NotBlank
    private String userPassword;

    @Column(nullable = false, unique = true)
    @NotBlank
    private String userEmail;

    @Column(nullable = false)
    @Enumerated(EnumType.STRING)
    private Roles role;


}
