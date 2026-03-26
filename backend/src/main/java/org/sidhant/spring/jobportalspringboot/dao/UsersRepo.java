package org.sidhant.spring.jobportalspringboot.dao;

import jakarta.validation.constraints.NotBlank;
import org.sidhant.spring.jobportalspringboot.model.Users;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface UsersRepo extends JpaRepository<Users, Integer> {
    boolean existsByUserName(@NotBlank String userName);
    Users findByUserName(String username);
}