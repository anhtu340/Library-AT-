package com.tubna.library_management.model;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import com.tubna.library_management.model.entity.UserEntity;
import com.tubna.library_management.model.enums.RoleEnum;
import lombok.Getter;
import lombok.Setter;
import org.springframework.security.core.userdetails.User;

import java.util.ArrayList;

@Getter
@Setter
@JsonIgnoreProperties({"accountNonExpired", "accountNonLocked", "credentialsNonExpired", "password"})
public class Profile extends User {
    private long id;

    private String fullName;

    private String email;

    private String phoneNumber;

    private String avtUrl;

    private Boolean status;

    private String roleName;

    private String roleCode;


    public Profile(UserEntity user) {
        super(user.getEmail(), "", true, true, true, true, new ArrayList<>());
        this.id = user.getId();
        this.email = user.getEmail();
        this.phoneNumber = user.getPhoneNumber();
        this.email = user.getEmail();
        this.fullName = user.getFirstName() + " " + user.getLastName();
        this.status = user.getStatus();
        this.roleName = RoleEnum.valueOf(user.getRoleCode()).getName();
        this.roleCode = (user.getRoleCode());
        this.avtUrl = (user.getAvtUrl());
    }

    // fallback anonymous
    public Profile() {
        super("anonymous", "", new ArrayList<>());
    }
}
