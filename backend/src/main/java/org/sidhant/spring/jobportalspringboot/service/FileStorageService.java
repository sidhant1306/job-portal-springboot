package org.sidhant.spring.jobportalspringboot.service;

import org.sidhant.spring.jobportalspringboot.exceptions.ResourceNotFoundException;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.core.io.Resource;
import org.springframework.core.io.UrlResource;
import org.springframework.stereotype.Service;
import org.springframework.util.StringUtils;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.net.MalformedURLException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.util.Objects;
import java.util.UUID;

@Service
public class FileStorageService {
    @Value("${file.upload-dir}")
    private String uploadDir;

    public String storeFile(MultipartFile file) {
        try {
            Path uploadPath = Paths.get(uploadDir).toAbsolutePath().normalize();
            Files.createDirectories(uploadPath);

            String fileName = UUID.randomUUID() + "_" + StringUtils.cleanPath(Objects.requireNonNull(file.getOriginalFilename()));
            Path targetLocation = uploadPath.resolve(fileName);

            Files.write(targetLocation, file.getBytes());
            return fileName;
        }catch (IOException e) {
            throw new RuntimeException("Could not upload the file", e);
        }
    }

    public Resource downloadFile(String fileName) {
        try {
            Path uploadPath = Paths.get(uploadDir).toAbsolutePath().normalize();
            Path filePath = uploadPath.resolve(fileName).normalize();

            Resource resource = new UrlResource(filePath.toUri());

            if(resource.exists()) {
                return resource;
            }
            else throw new ResourceNotFoundException("File : " +fileName + " not found" );
        }catch (MalformedURLException e) {
            throw new RuntimeException("No file found", e);
        }
    }
}
