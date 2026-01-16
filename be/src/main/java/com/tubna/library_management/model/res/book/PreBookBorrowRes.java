package com.tubna.library_management.model.res.book;

import com.fasterxml.jackson.annotation.JsonFormat;
import com.tubna.library_management.model.res.PageSearchRes;
import lombok.Getter;
import lombok.Setter;

import java.util.Date;

@Getter
@Setter
public class PreBookBorrowRes extends PageSearchRes {
    private Long id;
    private String name;
    private String category;
    private String language;
    private String authorName;
    @JsonFormat(shape = JsonFormat.Shape.STRING, pattern = "dd/MM/yyyy")
    private Date yop;
}
