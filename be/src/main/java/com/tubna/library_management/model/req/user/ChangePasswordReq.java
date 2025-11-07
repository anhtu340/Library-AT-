package com.tubna.library_management.model.req.user;

import lombok.Data;

@Data
public class ChangePasswordReq {
    private String oldPassword;
    private String newPassword;
    private String confirmPassword;
}
