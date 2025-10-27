package com.tubna.library_management.service;

import com.tubna.library_management.handler.NotFoundException;
import com.tubna.library_management.model.base.CommonResponse;
import com.tubna.library_management.model.entity.UserEntity;
import com.tubna.library_management.model.req.user.UserReq;
import com.tubna.library_management.model.req.user.UserSearchReq;
import com.tubna.library_management.repository.UserRepository;
import com.tubna.library_management.repository.jdbc.UserJdbc;
import com.tubna.library_management.util.DataConvertUtil;
import jakarta.persistence.EntityNotFoundException;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Slf4j
@Service
@RequiredArgsConstructor
public class UserService extends BaseService {
    private final UserJdbc userJdbc;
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
            if (req.getId() != null) {
                entity = userRepository.findById(req.getId())
                        .orElseThrow(() -> new EntityNotFoundException(msg("error.notfound")));
            }
            if (entity.getPassword() == null || entity.getPassword().isEmpty()) {
                entity.setPassword(passwordEncoder.encode("123456aB@"));
            }
            entity.setPassword(passwordEncoder.encode(req.getPassword()));
            String fullName = req.getFirstName() + " " + req.getLastName();
            entity.setFullNameLower(DataConvertUtil.normalizeVietnamese(fullName).toLowerCase());
            entity.setStatus(true);
            userRepository.save(entity);
            return CommonResponse.okMessage(msg("success.user.created", entity.getFirstName() + " " + entity.getLastName()));
        } catch (Exception e) {
            return CommonResponse.fail(e.getMessage());
        }
    }

    public CommonResponse<?> list(@Valid UserSearchReq req) {
        try {
            return CommonResponse.ok(userJdbc.getList(req));
        } catch (Exception e) {
            return CommonResponse.fail(e.getMessage());
        }
    }

    public CommonResponse<?> detail(Long id) {
        try {
            return CommonResponse.ok(userJdbc.getDetail(id));
        } catch (Exception e) {
            return CommonResponse.fail(e.getMessage());
        }
    }
}
