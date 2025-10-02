package com.tubna.library_management.model;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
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

    private String role;

    private Integer active;

    private boolean admin;

    // fallback anonymous
    public Profile() {
        super("anonymous", "", new ArrayList<>());
    }
}
