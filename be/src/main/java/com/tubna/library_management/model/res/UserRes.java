package com.tubna.library_management.model.res;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class UserRes extends PageSearchRes {
    private Long id;
    private String firstName;
    private String lastName;
    private String email;
    private String phoneNumber;
    private String roleCode;
    private String roleName;
    private Boolean status;
}
