package com.tubna.library_management.service;

import com.tubna.library_management.handler.NotFoundException;
import com.tubna.library_management.model.Profile;
import com.tubna.library_management.model.base.CommonResponse;
import com.tubna.library_management.model.entity.UserEntity;
import com.tubna.library_management.model.enums.RoleEnum;
import com.tubna.library_management.model.req.user.UserReq;
import com.tubna.library_management.repository.UserRepository;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Slf4j
@Service
@RequiredArgsConstructor
public class UserService extends BaseService {
    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    public UserEntity loadOrCreateUserByUsername(String email) throws NotFoundException {
        // Tìm user trong DB
        return userRepository.findByEmail(email)
                .orElseThrow(() -> new NotFoundException(msg("error.notfound")));
    }

    public CommonResponse<?> create(@Valid UserReq req) {
        try {
            UserEntity entity = dto(req, UserEntity.class);
            entity.setPassword(passwordEncoder.encode("123456aB@"));
            entity.setStatus(true);
            userRepository.save(entity);
            return CommonResponse.okMessage(msg("success.user.created", entity.getFirstName() +" "+ entity.getLastName()));
        } catch (Exception e) {
            return CommonResponse.fail(e.getMessage());
        }
    }
}
