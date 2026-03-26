package org.sidhant.spring.jobportalspringboot.dto;

import lombok.Data;

@Data
public class EmailAttachmentRequest {
   private String toEmail;
   private String subject;
   private String body;
   private String filePath;
}
