package org.sidhant.spring.jobportalspringboot.service;

import jakarta.mail.MessagingException;
import jakarta.mail.internet.MimeMessage;
import lombok.RequiredArgsConstructor;
import org.sidhant.spring.jobportalspringboot.dao.CompanyRepo;
import org.sidhant.spring.jobportalspringboot.dao.UsersRepo;
import org.sidhant.spring.jobportalspringboot.dto.EmailAttachmentRequest;
import org.sidhant.spring.jobportalspringboot.dto.SimpleEmailRequest;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.core.io.FileSystemResource;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.mail.javamail.MimeMessageHelper;
import org.springframework.stereotype.Service;

import java.io.File;

@Service
@RequiredArgsConstructor
public class EmailAttachmentService {
    @Value("${spring.mail.username}")
    private String appEmail;
    private final JavaMailSender javaMailSender;


    public void sendSimpleEmail(SimpleEmailRequest request) throws MessagingException {
        MimeMessage message = javaMailSender.createMimeMessage();
        MimeMessageHelper helper = new MimeMessageHelper(message, true);
        helper.setTo(request.getToEmail());
        helper.setSubject(request.getSubject());
        helper.setText(request.getBody(), true);
        helper.setFrom(appEmail);
        javaMailSender.send(message);
    }

    public void sendEmailWithAttachment(EmailAttachmentRequest request) throws MessagingException {
        MimeMessage message = javaMailSender.createMimeMessage();
        MimeMessageHelper helper = new MimeMessageHelper(message, true);
        helper.setTo(request.getToEmail());
        helper.setText(request.getBody(), true);
        helper.setSubject(request.getSubject());
        helper.setFrom(appEmail);
        FileSystemResource file = new FileSystemResource(new File(request.getFilePath()));
        helper.addAttachment(file.getFilename(), file);
        javaMailSender.send(message);
    }
}
