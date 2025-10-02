package com.tubna.library_management.model.enums;

import com.fasterxml.jackson.annotation.JsonCreator;
import lombok.Getter;

public enum RoleEnum {
    MANAGER("Quản lý"),
    USER("Người dùng"),
    LIBRARIAN("Thủ thư");

    private String name;

    private RoleEnum(String name) {
        this.name = name;
    }

    public String getName() {
        return name;
    }
}
