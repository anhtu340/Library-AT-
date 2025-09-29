package com.tubna.library_management.handler;

import lombok.Getter;

@Getter
public class GrpcHandlerException extends Exception {
    public GrpcHandlerException(String message) {
        super(message);
    }
}
