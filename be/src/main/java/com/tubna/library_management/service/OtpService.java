package com.tubna.library_management.service;

import com.github.benmanes.caffeine.cache.Cache;
import com.github.benmanes.caffeine.cache.Caffeine;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;

import java.time.Duration;
@Slf4j
@Service
public class OtpService {
    private final Cache<String, String> otpCache = Caffeine.newBuilder()
            .expireAfterWrite(Duration.ofMinutes(5))
            .maximumSize(10000)
            .build();

    public void cacheOtp(String otp, String email) {
        otpCache.put(email, otp);
        log.info("Cached OTP '{}' for '{}' (expires in 5 minutes)", otp, email);
    }

    public String getOtp(String email) {
        return otpCache.getIfPresent(email);
    }

    public void removeOtp(String email) {
        otpCache.invalidate(email);
        log.info("Removed OTP for {}", email);
    }
}
