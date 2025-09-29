package com.tubna.library_management.model.base;

import com.fasterxml.jackson.annotation.JsonCreator;
import com.fasterxml.jackson.annotation.JsonValue;
import lombok.Getter;

import java.util.Objects;
import java.util.stream.Stream;

public enum BaseStatusCode {

    SUCCESS(1, "Thành công"),
    FAILURE(0, "Thất bại");

    private final Integer value;

    @Getter
    private final String name;

    BaseStatusCode(Integer value, String name) {
        this.value = value;
        this.name = name;
    }

    @JsonCreator
    public static BaseStatusCode fromValue(Integer value) {
        return Stream.of(BaseStatusCode.values())
                .filter(targetEnum -> Objects.equals(targetEnum.value, value))
                .findAny()
                .orElse(null);
    }

    public static BaseStatusCode fromName(String name) {
        return Stream.of(BaseStatusCode.values())
                .filter(targetEnum -> Objects.equals(targetEnum.name, name))
                .findAny()
                .orElse(null);
    }

    @JsonValue
    public Integer getValue() {
        return value;
    }

}

