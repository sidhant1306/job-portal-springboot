package org.sidhant.spring.jobportalspringboot.dto;

import lombok.Data;

@Data
public class SimpleEmailRequest {
    private String toEmail;
    private String subject;
    private String body;
}
