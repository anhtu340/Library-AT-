package com.tubna.library_management.service;

import com.tubna.library_management.handler.EntityValidationException;
import com.tubna.library_management.handler.NotFoundException;
import com.tubna.library_management.model.Profile;
import com.tubna.library_management.model.base.CommonResponse;
import com.tubna.library_management.model.entity.UserEntity;
import com.tubna.library_management.model.req.user.ChangePasswordReq;
import com.tubna.library_management.model.req.user.ForgotPasswordReq;
import com.tubna.library_management.model.req.user.UserReq;
import com.tubna.library_management.model.req.user.UserSearchReq;
import com.tubna.library_management.repository.UserRepository;
import com.tubna.library_management.repository.jdbc.UserJdbc;
import com.tubna.library_management.util.DataConvertUtil;
import jakarta.persistence.EntityNotFoundException;
import jakarta.validation.Valid;
import jakarta.xml.bind.ValidationException;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.apache.commons.lang3.ObjectUtils;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.security.SecureRandom;

@Slf4j
@Service
@RequiredArgsConstructor
public class UserService extends BaseService {
    private final UserJdbc userJdbc;
    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final UploadImageFileService fileService;
    private final OtpService otpService;
    private final EmailService emailService;
    private final SecureRandom random = new SecureRandom();

    public UserEntity loadOrCreateUserByUsername(String email) throws NotFoundException {
        // Tìm user trong DB
        return userRepository.findByEmail(email)
                .orElseThrow(() -> new NotFoundException(msg("error.user.not.found")));
    }

    public CommonResponse<?> create(@Valid UserReq req) {
        try {
            UserEntity found = null;
            UserEntity entity = dto(req, UserEntity.class);
            if (req.getId() != null) {
                found = userRepository.findById(req.getId())
                        .orElseThrow(() -> new EntityNotFoundException(msg("error.user.not.found")));
                update(entity, found);
            }

            if (req.getId() == null || !req.getEmail().equals(entity.getEmail())) {
                found = userRepository.findByEmail(req.getEmail())
                        .orElse(null);
                if (!ObjectUtils.isEmpty(found)) {
                    throw new ValidationException(msg("error.user.email.exists", req.getEmail()));
                }
            }

            if (req.getId() == null) {
                if (entity.getPassword() == null || entity.getPassword().isEmpty()) {
                    entity.setPassword(passwordEncoder.encode("1"));
                } else {
                    entity.setPassword(passwordEncoder.encode(req.getPassword()));
                }
            } else {
                entity.setPassword(found.getPassword());
            }

            String fullName = req.getFirstName() + " " + req.getLastName();
            entity.setFullNameLower(DataConvertUtil.normalizeVietnamese(fullName).toLowerCase());
            entity.setStatus(true);
            String imageUrl = "";

            if(req.getFile() == null) {
                imageUrl = "https://img.freepik.com/vector-cao-cap/m%E1%BB%99t-ng%C6%B0%E1%BB%9Di-m%E1%BA%B7c-%C3%A1o-s%C6%A1-mi-xanh-c%C3%B3-d%C3%B2ng-ch%E1%BB%AF-t%C3%AAn-c%E1%BB%A7a-ng%C6%B0%E1%BB%9Di-%C4%91%C3%B3_1029948-7040.jpg?semt=ais_hybrid&w=740&q=80";
            } else {

            if (req.getId() != null && !req.getFile().isEmpty()) {
                imageUrl = fileService.uploadImageFile(req.getFile());
            }
            if (req.getId() != null && req.getFile().isEmpty()) {
                imageUrl = found.getAvtUrl();
            }
            if (req.getId() == null && !req.getFile().isEmpty()) {
                imageUrl = fileService.uploadImageFile(req.getFile());
            }
            if (req.getId() == null && req.getFile().isEmpty()) {
                imageUrl = "https://img.freepik.com/vector-cao-cap/m%E1%BB%99t-ng%C6%B0%E1%BB%9Di-m%E1%BA%B7c-%C3%A1o-s%C6%A1-mi-xanh-c%C3%B3-d%C3%B2ng-ch%E1%BB%AF-t%C3%AAn-c%E1%BB%A7a-ng%C6%B0%E1%BB%9Di-%C4%91%C3%B3_1029948-7040.jpg?semt=ais_hybrid&w=740&q=80";
            }
            }

            entity.setAvtUrl(imageUrl);
            userRepository.save(entity);
            return req.getId() == null ? CommonResponse.okMessage(msg("success.user.created", entity.getFirstName() + " " + entity.getLastName()))
                    : CommonResponse.okMessage(msg("success.user.updated", entity.getFirstName() + " " + entity.getLastName()));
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

    public CommonResponse<?> delete(Long id) {
        try {
            var found = userRepository.findById(id)
                    .orElseThrow(() -> new EntityNotFoundException(msg("error.user.not.found")));
            found.setStatus(false);
            userRepository.save(found);
            return CommonResponse.okMessage("Xoá người dùng có email: " + found.getEmail() + " thành công");
        } catch (Exception e) {
            return CommonResponse.fail(e.getMessage());
        }
    }

    public CommonResponse<?> getProfile() {
        try {
            return CommonResponse.ok(getLoggedUser());
        } catch (Exception e) {
            return CommonResponse.fail(e.getMessage());
        }
    }

    public CommonResponse<?> changePassword(ChangePasswordReq req) {
        try {
            Profile user = getLoggedUser();
            UserEntity found = userRepository.findByEmail(user.getEmail())
                    .orElseThrow(() -> new EntityNotFoundException("Chưa đăng nhập không thể đổi mật khẩu."));
            if (!passwordEncoder.matches(req.getOldPassword(), found.getPassword())) {
                throw new EntityValidationException("Mật khẩu không đúng");
            }
            found.setPassword(passwordEncoder.encode(req.getNewPassword()));
            userRepository.save(found);
            return CommonResponse.okMessage("Thay đổi mật khẩu thành công.");
        } catch (Exception e) {
            return CommonResponse.fail(e.getMessage());
        }
    }

    public CommonResponse<?> getOtpForgotPassword(ForgotPasswordReq req) {
        userRepository.findByEmail(req.getEmail())
                .orElseThrow(() -> new EntityNotFoundException(msg("error.user.not.found.with.email", req.getEmail())));
        int preOtp = random.nextInt(1_000_000); // từ 0 đến 999999
        String otp = String.format("%06d", preOtp);
        otpService.cacheOtp(otp, req.getEmail());
        emailService.sendEmail(req.getEmail(), "Quên mật khẩu - Thư viện Anh Tú", "Mã otp chỉ có hiệu lực trong 5 phút: " + otp);
        return CommonResponse.ok();
    }

    public CommonResponse<?> validOtp(ForgotPasswordReq req) {
        String otp = otpService.getOtp(req.getEmail());
        if (otp == null || otp.isEmpty()) {
            throw new EntityNotFoundException(msg("error.otp"));
        }
        if (req.getOtp() != null && otp.equals(req.getOtp())) {
            return CommonResponse.ok();
        }
        return CommonResponse.fail(msg("error.otp"));
    }

    public CommonResponse<?> forgotPasswordChangePassword(ForgotPasswordReq req) {
        try {
            UserEntity found = userRepository.findByEmail(req.getEmail())
                    .orElseThrow(() -> new EntityNotFoundException(msg("error.user.not.found.with.email", req.getEmail())));
            found.setPassword(passwordEncoder.encode(req.getNewPassword()));
            userRepository.save(found);
            return CommonResponse.okMessage("Thay đổi mật khẩu thành công.");
        } catch (Exception e) {
            return CommonResponse.fail(e.getMessage());
        }
    }
}
