package com.tubna.library_management.handler;

import lombok.Getter;

@Getter
public class ValidationException extends RuntimeException {

    private Object details;

    public ValidationException(String message) {
        super(message);
    }

    public ValidationException(String message, Object details) {
        super(message);
        this.details = details;
    }
}
