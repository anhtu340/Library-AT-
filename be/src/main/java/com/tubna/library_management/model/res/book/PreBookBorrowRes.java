package com.tubna.library_management.model.res.book;

import com.fasterxml.jackson.annotation.JsonInclude;
import com.tubna.library_management.model.res.PageSearchRes;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
@JsonInclude(JsonInclude.Include.NON_NULL)
public class PreBookBorrowRes extends PageSearchRes {
    private Long id;
    private String name;
    private String category;
    private String language;
}
