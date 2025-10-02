package com.tubna.library_management.config;

import org.springframework.context.MessageSource;
import org.springframework.context.annotation.Configuration;

import java.util.Locale;

@Configuration
public class MessageTemplate {
    private final MessageSource messageSource;

    public MessageTemplate(MessageSource messageSource) {
        this.messageSource = messageSource;
    }

    public String msg(String code) {
        return messageSource.getMessage(
                code,
                new Object[0],
                Locale.of("vi"));
    }

    public String msg(String code, Object... params) {
        return messageSource.getMessage(
                code,
                params,
                Locale.of("vi"));
    }
}
