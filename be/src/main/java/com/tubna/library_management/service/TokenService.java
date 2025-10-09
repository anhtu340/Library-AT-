package com.tubna.library_management.service;

import com.tubna.library_management.config.CacheConfig;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.cache.Cache;
import org.springframework.cache.CacheManager;
import org.springframework.data.redis.core.StringRedisTemplate;
import org.springframework.stereotype.Service;

import java.time.Duration;

@Service
@RequiredArgsConstructor
@Slf4j
public class TokenService {
    private final CacheManager cacheManager;

    public void cacheAccessToken(String jti, Long ttlSecond) {
        Cache cache = cacheManager.getCache(CacheConfig.BLACKLIST_CACHE);
        if (cache != null) {
            cache.put(jti, "blacklisted");
            log.info("Token {} has been blacklisted", jti);
        }
    }

    public boolean isTokenBlacklisted(String jti) {
        Cache cache = cacheManager.getCache(CacheConfig.BLACKLIST_CACHE);
        if (cache != null) {
            String value = cache.get(jti, String.class);
            return value != null;
        }
        return false;
    }
}
