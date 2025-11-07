package com.tubna.library_management.model.res;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class UserRes extends PageSearchRes {
    private Long id;
    private String fullName;
    private String firstName;
    private String lastName;
    private String email;
    private String avtUrl;
    private String phoneNumber;
    private String roleName;
    private String roleCode;
    private String status;
    private String statusName;
}
