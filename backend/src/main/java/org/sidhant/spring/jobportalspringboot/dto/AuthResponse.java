package org.sidhant.spring.jobportalspringboot.dto;

public record AuthResponse(
        String token,
        String username,
        String role,
        String message
) {
}
