 package com.tubna.library_management.model.req.book;

import com.tubna.library_management.model.req.PageSearchReq;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class BookBorrowSearchReq extends PageSearchReq {
    private String fullName;
    private String name;
    private String category;
    private String language;
    private Boolean isReturn;
    private Boolean isWaitToConfirmation;
    private Boolean isBorrowing;
    private Boolean isBorrowingAdmin;
    private Boolean isOverdue;
    private Boolean isBorrowingNotUser;
    private Boolean isWaiteToConfirmReturn;
}
