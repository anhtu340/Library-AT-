package com.tubna.library_management.service;

import com.tubna.library_management.model.base.CommonResponse;
import com.tubna.library_management.model.entity.UserEntity;
import com.tubna.library_management.model.enums.RoleEnum;
import com.tubna.library_management.model.req.auth.LoginReq;
import com.tubna.library_management.model.req.auth.RegisterReq;
import com.tubna.library_management.model.res.LoginRes;
import com.tubna.library_management.repository.UserRepository;
import jakarta.persistence.EntityNotFoundException;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.apache.commons.lang3.ObjectUtils;
import org.apache.commons.lang3.StringUtils;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.oauth2.jwt.*;
import org.springframework.stereotype.Service;

import java.time.Instant;
import java.util.UUID;

@Slf4j
@Service
@RequiredArgsConstructor
public class AuthService extends BaseService{
    @Value("${jwt.issuer}")
    private String jwtIssuer;
    @Value("${jwt.expiration.second}")
    private Long jwtExpiration;
    private final PasswordEncoder passwordEncoder;
    private final UserRepository userRepository;
    private final JwtEncoder jwtEncoder;
    private final JwtDecoder jwtDecoder;
    private final TokenService tokenService;


    public CommonResponse<?> login(@Valid LoginReq req) {
        try {
            // Find user by username
            UserEntity entity = userRepository.findByEmail(req.getEmail())
                    .orElseThrow(() -> new EntityNotFoundException(msg("error.login.fail")));
            // Check pass
            if (!passwordEncoder.matches(req.getPassword(), entity.getPassword())) {
                throw new RuntimeException(msg("error.login.fail"));
            }
            return CommonResponse.ok(LoginRes.builder()
                    // Generate token
                    .token(generateToken(entity.getEmail()))
                    .build());
        } catch (Exception e) {
            return CommonResponse.fail(e.getMessage());
        }
    }

    public CommonResponse<?> register(@Valid RegisterReq req) {
        try {
            UserEntity found = userRepository.findByEmail(req.getEmail())
                    .orElse(null);
            if(!ObjectUtils.isEmpty(found)) {
                throw new EntityNotFoundException(msg("error.register.email.found", req.getEmail()));
            }
            // Validate Password
            if (!StringUtils.equals(req.getPassword(), req.getConfirmPassword())) {
                throw new RuntimeException(msg("error.password.not.match"));
            }
            // Convert to entity
            UserEntity entity = dto(req, UserEntity.class);
            entity.setPassword(passwordEncoder.encode(req.getPassword()));
            entity.setRoleCode(RoleEnum.USER.name());
            entity.setStatus(true);
            // Save
            userRepository.save(entity);
            return CommonResponse.ok(msg("success.register"));
        } catch (Exception e) {
            return CommonResponse.fail(e.getMessage());
        }
    }

    public CommonResponse<?> logout(String authHeader) {
        try {
            String token = authHeader.replace("Bearer ", "");
            Jwt jwt = jwtDecoder.decode(token);
            long ttl = (jwt.getExpiresAt().toEpochMilli() - System.currentTimeMillis()) / 1000;
            String jti = jwt.getId();

            tokenService.cacheAccessToken(jti, ttl);
            return CommonResponse.ok();

        } catch (Exception e) {
            return CommonResponse.fail(e.getMessage());
        }
    }

    private String generateToken(String subject) {
        Instant now = Instant.now();
        String id = UUID.randomUUID().toString();
        JwtClaimsSet.Builder claimBuilder = JwtClaimsSet.builder()
                .id(id)
                .subject(subject)
                .issuer(jwtIssuer)
                .issuedAt(now)
                .expiresAt(now.plusSeconds(jwtExpiration));
        return jwtEncoder.encode(JwtEncoderParameters.from(claimBuilder.build())).getTokenValue();
    }
}
