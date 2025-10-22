 package com.tubna.library_management.model.req.book;

import com.tubna.library_management.model.req.PageSearchReq;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class BookBorrowSearchReq extends PageSearchReq {
    private String name;
    private String category;
    private String authorName;
    private Boolean isReturn;
    private Boolean isBorrowing;
    private Boolean isOverdue;
    private Boolean isBorrowingNotUser;
}
