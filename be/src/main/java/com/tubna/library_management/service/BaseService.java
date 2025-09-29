package com.tubna.library_management.service;

import jakarta.security.auth.message.AuthException;
import lombok.SneakyThrows;
import lombok.extern.slf4j.Slf4j;
import org.modelmapper.ModelMapper;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;
import vn.teca.pdam.system.config.MessageTemplate;
import vn.teca.pdam.system.model.ProfileCitizen;
import vn.teca.pdam.system.model.ProfileOfficer;

@Slf4j
@Service
public class BaseService {
    @Autowired
    private MessageTemplate messageTemplate;

    @Autowired
    private ModelMapper modelMapper;

    protected String msg(String key, Object... value) {
        return messageTemplate.msg(key, value);
    }

    @SneakyThrows
    protected ProfileOfficer getLoggedUserOfficer() {
        try {
            return (ProfileOfficer) SecurityContextHolder.getContext().getAuthentication().getPrincipal();
        } catch (Exception ex) {
            throw new AuthException(msg("error.authen"));
        }
    }

    @SneakyThrows
    protected ProfileCitizen getLoggedUserCitizen() {
        try {
            return (ProfileCitizen) SecurityContextHolder.getContext().getAuthentication().getPrincipal();
        } catch (Exception ex) {
            throw new AuthException(msg("error.authen"));
        }
    }

    protected <In, Out> Out dto(In input, Class<Out> clazz) {
        return modelMapper.map(input, clazz);
    }

    protected <In, Out> void update(In input, Out output) {
        modelMapper.getConfiguration().setSkipNullEnabled(true);
        modelMapper.map(input, output);
    }
}
