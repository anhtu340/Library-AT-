package com.tubna.library_management.config;

import com.tubna.library_management.model.req.user.UserReq;
import com.tubna.library_management.repository.UserRepository;
import com.tubna.library_management.service.UserService;
import lombok.RequiredArgsConstructor;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;
import org.springframework.util.CollectionUtils;
import org.springframework.web.multipart.MultipartFile;

import java.io.File;
import java.io.IOException;
import java.io.InputStream;

@Component
@RequiredArgsConstructor
public class StartUpRunner implements CommandLineRunner {
    private final UserService userService;
    private final UserRepository userRepository;
    @Override
    public void run(String... args) {
        if(CollectionUtils.isEmpty(userRepository.findAll())) {
            // Create empty multipart file
            MultipartFile multipartFile = null;

            UserReq userReq = new UserReq();
            userReq.setFirstName("Quản trị viên");
            userReq.setLastName("");
            userReq.setFile(multipartFile);
            userReq.setPhoneNumber("0966803545");
            userReq.setEmail("admin@gmail.com");
            userReq.setPassword("1");
            userReq.setRoleCode("ADMIN");

            UserReq librarian = new UserReq();
            librarian.setFirstName("Thủ");
            librarian.setLastName("Thư");
            librarian.setFile(multipartFile);
            librarian.setPhoneNumber("0966803545");
            librarian.setEmail("librarian@gmail.com");
            librarian.setPassword("1");
            librarian.setRoleCode("LIBRARIAN");

            UserReq user = new UserReq();
            user.setFirstName("Người");
            user.setLastName("Dùng");
            user.setFile(multipartFile);
            user.setPhoneNumber("0966803545");
            user.setEmail("user@gmail.com");
            user.setPassword("1");
            user.setRoleCode("USER");

            userService.create(userReq);
            userService.create(user);
            userService.create(librarian);
        }
    }
}
