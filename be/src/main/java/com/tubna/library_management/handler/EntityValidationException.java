package com.tubna.library_management.handler;

import lombok.Getter;

@Getter
public class EntityValidationException extends Exception {

    private Object details;

    public EntityValidationException(String message) {
        super(message);
    }

    public EntityValidationException(String message, Object details) {
        super(message);
        this.details = details;
    }

    public EntityValidationException(Object details) {
        super("");
        this.details = details;
    }

}
