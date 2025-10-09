package com.tubna.library_management.model.res.book;

import com.fasterxml.jackson.annotation.JsonInclude;
import com.tubna.library_management.model.res.PageSearchRes;
import lombok.Getter;
import lombok.Setter;

import java.util.Date;

@Getter
@Setter
@JsonInclude(JsonInclude.Include.NON_NULL)
public class ListBookBorrowRes extends PageSearchRes {
    private Long id;
    private String name;
    private String imgUrl;
    private Integer quantity;
    private Date borrowAt;
    private Date expectedReturnAt;
    private String status;
}
