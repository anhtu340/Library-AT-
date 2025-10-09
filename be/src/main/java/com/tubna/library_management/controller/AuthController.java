package com.tubna.library_management.controller;


import com.tubna.library_management.model.base.CommonResponse;
import com.tubna.library_management.model.req.auth.LoginReq;
import com.tubna.library_management.model.req.auth.RegisterReq;
import com.tubna.library_management.service.AuthService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/authentication")
@RequiredArgsConstructor
public class AuthController {
    private final AuthService authService;

    @PostMapping("/login")
    public CommonResponse<?> login(@Valid @RequestBody LoginReq req) {
        return authService.login(req);
    }

    @PostMapping("/register")
    public CommonResponse<?> register(@Valid @RequestBody RegisterReq req) {
        return authService.register(req);
    }

    @PostMapping("/logout")
    public CommonResponse<?> logout(@RequestHeader("Authorization") String authHeader) {
        return authService.logout(authHeader);
    }
}
