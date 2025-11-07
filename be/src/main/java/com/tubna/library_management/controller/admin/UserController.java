package com.tubna.library_management.controller.admin;

import com.tubna.library_management.model.base.CommonResponse;
import com.tubna.library_management.model.req.user.ChangePasswordReq;
import com.tubna.library_management.model.req.user.ForgotPasswordReq;
import com.tubna.library_management.model.req.user.UserReq;
import com.tubna.library_management.model.req.user.UserSearchReq;
import com.tubna.library_management.service.UserService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/user")
@RequiredArgsConstructor
public class UserController {
    private final UserService userService;

    @PostMapping()
    public CommonResponse<?> create(@Valid @ModelAttribute UserReq req) {
        return userService.create(req);
    }

    @PostMapping("/get-list")
    public CommonResponse<?> list(@Valid @RequestBody UserSearchReq req) {
        return userService.list(req);
    }

    @GetMapping("/get-detail/{id}")
    public CommonResponse<?> detail(@PathVariable Long id) {
        return userService.detail(id);
    }

    @DeleteMapping("/{id}")
    public CommonResponse<?> delete(@PathVariable Long id) {
        return userService.delete(id);
    }

    @GetMapping()
    public CommonResponse<?> getProfile() {
        return userService.getProfile();
    }

//    @GetMapping()
//    public CommonResponse<?> resetPassword() {
//        return userService.getProfile();
//    }

    @PostMapping("/change-password")
    public CommonResponse<?> resetPassword(@RequestBody ChangePasswordReq req) {
        return userService.changePassword(req);
    }

    @PostMapping("/forgot-password-1")
    public CommonResponse<?> forgotPassword1(@RequestBody ForgotPasswordReq req) {
        return userService.getOtpForgotPassword(req);
    }

    @PostMapping("/valid-otp")
    public CommonResponse<?> validOtp(@RequestBody ForgotPasswordReq req) {
        return userService.validOtp(req);
    }

    @PostMapping("/forgot-password-2")
    public CommonResponse<?> forgotPasswordChangePassword(@RequestBody ForgotPasswordReq req) {
        return userService.forgotPasswordChangePassword(req);
    }

}
 