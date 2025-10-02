package com.tubna.library_management.model.res;

import lombok.Builder;
import lombok.Getter;
import lombok.Setter;

@Setter
@Getter
@Builder
public class LoginRes {
    private String token;
}
