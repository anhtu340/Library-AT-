package com.tubna.library_management.model.req.user;

import lombok.Data;

@Data
public class ForgotPasswordReq {
    private String email;
    private String otp;
    private String newPassword;
    private String confirmPassword;
}
