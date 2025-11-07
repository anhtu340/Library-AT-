package com.tubna.library_management.service;

import com.cloudinary.Cloudinary;
import com.cloudinary.utils.ObjectUtils;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.File;
import java.io.IOException;
import java.io.InputStream;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.UUID;

@Service
@Slf4j
@RequiredArgsConstructor
public class UploadImageFileService {
    private final Cloudinary cloudinary;

    public void deleteImage(String urlImage) throws Exception {
        String  publicId = getPublicIdFromUrl(urlImage);
        cloudinary.uploader().destroy(publicId, ObjectUtils.asMap("resource_type", "image"));
    }

    public String uploadImageFile(MultipartFile file) throws IOException {
        assert file.getOriginalFilename() != null;
        String[] nameParts = getFileNameAndExtension(file.getOriginalFilename());


        String publicId = generatePublicValue(nameParts[0]);
        log.info("publicId: {}", publicId);
        String extension = nameParts[1];
        log.info("extension: {}", extension);
        File fileUpload = convertToTempFile(file, publicId, extension);
        log.info("File Upload: {}", fileUpload);
        cloudinary.uploader().upload(fileUpload, ObjectUtils.asMap("public_id", publicId));
        cleanDisk(fileUpload);
        return cloudinary.url().generate(publicId + "." + extension);
    }

    private File convertToTempFile(MultipartFile file, String publicId, String extension) throws IOException {
        assert file.getOriginalFilename() != null;

        File tempFile = new File(publicId + "." + extension);
        try (InputStream is = file.getInputStream()) {
            Files.copy(is, tempFile.toPath());
        }

        return tempFile;
    }

    private void cleanDisk(File file) {
        try {
            log.info("file toPath(): {}", file.toPath());
            Path filePath = file.toPath();
            Files.delete(filePath);
        } catch (IOException e) {
            log.error("Error deleting file: {}", e.getMessage());
        }
    }

    private String generatePublicValue(String baseName) {

        return UUID.randomUUID() + "_" + baseName;
    }

    private String[] getFileNameAndExtension(String originalName) {
        int dotIndex = originalName.lastIndexOf(".");
        if (dotIndex == -1 || dotIndex == originalName.length() - 1) {
            return new String[]{originalName, ""};
        }
        String name = originalName.substring(0, dotIndex);
        String extension = originalName.substring(dotIndex + 1);
        return new String[]{name, extension};
    }

    private String getPublicIdFromUrl(String url) {
        String filenameWithExtension = url.substring(url.lastIndexOf("/") + 1);
        String filename = filenameWithExtension.split("\\.")[0];
        return filename;
    }

}
