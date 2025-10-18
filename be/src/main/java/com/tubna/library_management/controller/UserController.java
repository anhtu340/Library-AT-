package com.tubna.library_management.controller;

import com.tubna.library_management.model.base.CommonResponse;
import com.tubna.library_management.model.req.auth.RegisterReq;
import com.tubna.library_management.model.req.user.UserReq;
import com.tubna.library_management.service.UserService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/user")
@RequiredArgsConstructor
public class UserController {
    private final UserService userService;

    @PostMapping()
    public CommonResponse<?> create(@Valid @RequestBody UserReq req) {
        return userService.create(req);
    }
}
 