package com.tubna.library_management.config;

import com.tubna.library_management.model.Profile;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.autoconfigure.cache.RedisCacheManagerBuilderCustomizer;
import org.springframework.cache.annotation.EnableCaching;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.data.redis.cache.RedisCacheConfiguration;
import org.springframework.data.redis.serializer.RedisSerializationContext;

import java.time.Duration;

@Configuration
@EnableCaching
public class CacheConfig {
    @Value("${default.expiration.second:86400}")
    private Long defaultExpiration;

    public static final String SYS_USER = "FORTUNA_USER";
    public static final String BLACKLIST_PREFIX = "blacklist";

    public RedisCacheConfiguration cacheConfiguration() {
        return RedisCacheConfiguration.defaultCacheConfig()
                .entryTtl(Duration.ofSeconds(defaultExpiration))
                .disableCachingNullValues();
    }

    @Bean
    RedisCacheManagerBuilderCustomizer redisCacheManagerBuilderCustomizer() {
        return ((builder) -> builder
                .withCacheConfiguration(SYS_USER, cacheConfiguration().serializeValuesWith(
                        RedisSerializationContext.SerializationPair.fromSerializer(
                                new MsgPackRedisSerializer<>(Profile.class)
                        )
                )));
    }
}
