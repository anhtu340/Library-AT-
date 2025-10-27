package com.tubna.library_management.model.req.user;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class UserReq {
    private Long id;
    private String firstName;
    private String lastName;
    private String phoneNumber;
    private String email;
    private String password;
    private String avtUrl;
    private String roleCode;
}
