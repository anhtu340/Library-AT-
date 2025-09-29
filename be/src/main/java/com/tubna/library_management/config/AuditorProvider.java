package com.tubna.library_management.config;


import com.iamdvh.basecode.model.Profile;
import org.springframework.data.domain.AuditorAware;
import org.springframework.security.core.context.SecurityContext;
import org.springframework.security.core.context.SecurityContextHolder;
import java.util.Optional;

public class AuditorProvider implements AuditorAware<String> {

    @Override
    public Optional<String> getCurrentAuditor() {
        return Optional.ofNullable(SecurityContextHolder.getContext())
                .map(SecurityContext::getAuthentication)
                .filter(authentication -> authentication.getPrincipal() != null)
                .map(authentication -> {
                    Object principal = authentication.getPrincipal();
                    if (principal instanceof Profile profile) {
                        return String.join("|", profile.getUsername(), profile.getFullName());
                    } else {
                        // Fallback nếu cần (anonymous hoặc các loại khác)
                        return "anonymous";
                    }
                });
    }

}
