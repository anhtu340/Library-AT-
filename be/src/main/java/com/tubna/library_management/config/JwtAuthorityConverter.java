package com.tubna.library_management.config;

import com.iamdvh.basecode.model.Profile;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.core.convert.converter.Converter;
import org.springframework.security.authentication.AbstractAuthenticationToken;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.oauth2.jwt.Jwt;
import org.springframework.stereotype.Component;

@Component
@Slf4j
@RequiredArgsConstructor(onConstructor = @__(@Autowired))
public class JwtAuthorityConverter implements Converter<Jwt, AbstractAuthenticationToken> {
    public final UsernamePasswordAuthenticationToken convert(Jwt jwt) {
        try {
            // todo implement security service to fetch profile from database
            Profile profile = null;
            return new UsernamePasswordAuthenticationToken(profile, null, profile.getAuthorities());
        } catch (Exception ex) {
            log.error("Jwt fetch profile error", ex);
            // safe fallback
            return new UsernamePasswordAuthenticationToken(new Profile(), null);
        }
    }

}
