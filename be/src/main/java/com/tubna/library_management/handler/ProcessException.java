package com.tubna.library_management.handler;

import lombok.Getter;

@Getter
public class ProcessException extends RuntimeException {

    private Object details;

    public ProcessException(String message) {
        super(message);
    }

    public ProcessException(String message, Object details) {
        super(message);
        this.details = details;
    }
}
