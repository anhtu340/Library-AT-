package com.tubna.library_management.service;

import com.tubna.library_management.handler.NotFoundException;
import com.tubna.library_management.model.entity.UserEntity;
import com.tubna.library_management.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;

@Slf4j
@Service
@RequiredArgsConstructor
public class UserService extends BaseService{
    private final UserRepository userRepository;

    public UserEntity loadOrCreateUserByUsername(String email) throws NotFoundException {
        // Tìm user trong DB
        return userRepository.findByEmail(email)
                .orElseThrow(() -> new NotFoundException(msg("error.notfound")));
    }
}
