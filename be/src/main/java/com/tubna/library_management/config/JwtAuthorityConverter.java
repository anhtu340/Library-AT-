package com.tubna.library_management.config;

import com.tubna.library_management.handler.NotFoundException;
import com.tubna.library_management.model.Profile;
import com.tubna.library_management.model.entity.UserEntity;
import com.tubna.library_management.service.UserService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.core.convert.converter.Converter;
import org.springframework.security.authentication.AbstractAuthenticationToken;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.oauth2.jwt.Jwt;
import org.springframework.stereotype.Component;

import java.util.Collection;
import java.util.Collections;
import java.util.List;
import java.util.stream.Collectors;

@Component
@Slf4j
@RequiredArgsConstructor(onConstructor = @__(@Autowired))
public class JwtAuthorityConverter implements Converter<Jwt, AbstractAuthenticationToken> {
    private final UserService userService;

    public final UsernamePasswordAuthenticationToken convert(Jwt jwt) {
        Collection<GrantedAuthority> authorities = extractAuthorities(jwt);
        Object principal;
        try {
            principal = buildProfileFromJwt(jwt);
        } catch (Exception ex) {
            log.error("Jwt fetch profile error", ex);
            // safe fallback
            return new UsernamePasswordAuthenticationToken(new Profile(), null);
        }
        return new UsernamePasswordAuthenticationToken(principal, null, authorities);
    }

    private Collection<GrantedAuthority> extractAuthorities(Jwt jwt) {
        List<String> roles = jwt.getClaimAsStringList("authorities");
        if (roles == null) return Collections.emptyList();
        return roles.stream().map(SimpleGrantedAuthority::new).collect(Collectors.toList());
    }

    // Map các trường cần thiết từ jwt claim sang ProfileCitizen
    private Profile buildProfileFromJwt(Jwt jwt) throws NotFoundException {
        String username = jwt.getSubject();
        UserEntity user = userService.loadOrCreateUserByUsername(username);
        return new Profile(user);
    }

    private Profile buildAnonymousProfile() {
        return new Profile();
    }

}
