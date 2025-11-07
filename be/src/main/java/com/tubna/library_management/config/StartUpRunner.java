package com.tubna.library_management.config;

import com.tubna.library_management.model.req.user.UserReq;
import com.tubna.library_management.repository.UserRepository;
import com.tubna.library_management.service.UserService;
import lombok.RequiredArgsConstructor;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;
import org.springframework.util.CollectionUtils;

@Component
@RequiredArgsConstructor
public class StartUpRunner implements CommandLineRunner {
    private final UserService userService;
    private final UserRepository userRepository;
    @Override
    public void run(String... args) {
        if(CollectionUtils.isEmpty(userRepository.findAll())) {
            UserReq userReq = new UserReq();
            userReq.setFirstName("Quản trị viên");
            userReq.setLastName("");
            userReq.setPhoneNumber("0966803545");
            userReq.setEmail("admin@gmail.com");
            userReq.setPassword("1");
            userReq.setRoleCode("ADMIN");

            UserReq librarian = new UserReq();
            userReq.setFirstName("Thủ");
            userReq.setLastName("Thư");
            userReq.setPhoneNumber("0966803545");
            userReq.setEmail("librarian@gmail.com");
            userReq.setPassword("1");
            userReq.setRoleCode("LIBRARIAN");

            UserReq user = new UserReq();
            userReq.setFirstName("Người");
            userReq.setLastName("Dùng");
            userReq.setPhoneNumber("0966803545");
            userReq.setEmail("user@gmail.com");
            userReq.setPassword("1");
            userReq.setRoleCode("USER");

            userService.create(userReq);
            userService.create(user);
            userService.create(librarian);
        }
    }
}
