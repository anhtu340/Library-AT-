package com.tubna.library_management.model.res.book;

import com.fasterxml.jackson.annotation.JsonInclude;
import com.tubna.library_management.model.res.PageSearchRes;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
@JsonInclude(JsonInclude.Include.NON_NULL)
public class ListBookBorrowV2Res extends PageSearchRes {
    private String id;
    private Long userId;
    private String userName;
    private String avtUrl;
    private String roleCode;
    private Integer quantity;
    private String borrowAt;
    private String expectedReturnAt;
    private String returnedAt;
    private String status;
}
