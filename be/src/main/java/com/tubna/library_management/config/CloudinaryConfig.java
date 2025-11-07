package com.tubna.library_management.config;

import com.cloudinary.Cloudinary;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import java.util.HashMap;
import java.util.Map;

@Configuration
public class CloudinaryConfig {
    @Bean
    public Cloudinary configKey() {
        Map config = new HashMap();
        config.put("cloud_name", "dh8lotorn");
        config.put("api_key", "482122675149663");
        config.put("api_secret", "nGAJkTJU7Bpzw0vRq7u54b-Qogk");
        return new Cloudinary(config);
    }
}
