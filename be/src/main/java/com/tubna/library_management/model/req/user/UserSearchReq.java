package com.tubna.library_management.model.req.user;

import com.tubna.library_management.model.req.PageSearchReq;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class UserSearchReq extends PageSearchReq {
    private String name;
    private String roleCode;
}
