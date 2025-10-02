package com.tubna.library_management.service;

import com.tubna.library_management.config.CacheConfig;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.cache.CacheManager;
import org.springframework.data.redis.core.StringRedisTemplate;
import org.springframework.stereotype.Service;

import java.time.Duration;

@Service
@RequiredArgsConstructor
@Slf4j
public class TokenService {
    private final StringRedisTemplate redisTemplate;
    private final CacheManager cacheManager;

    public void cacheAccessToken(String jti, Long ttlSecond) {
        redisTemplate.opsForValue().set(CacheConfig.BLACKLIST_PREFIX + ":" + jti, "blacklisted", Duration.ofSeconds(ttlSecond));
    }

    public boolean isTokenBlacklisted(String jti) {
        String value = redisTemplate.opsForValue().get(CacheConfig.BLACKLIST_PREFIX + ":" + jti);
        return value != null;
    }
}
