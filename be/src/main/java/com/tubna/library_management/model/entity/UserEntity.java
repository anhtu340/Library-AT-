package com.tubna.library_management.model.entity;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import lombok.Getter;
import lombok.Setter;

import java.util.Date;

@Getter
@Setter
@Entity(name = "SYS_USER")
public class UserEntity {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private String firstName;
    private String lastName;
    private String fullNameLower;
    private String email;
    private String phoneNumber;
    private String password;
    private String roleCode;
    private String avtUrl;
    private Boolean status;
    private Date createdAt;
    private Date modifiedAt;
}
