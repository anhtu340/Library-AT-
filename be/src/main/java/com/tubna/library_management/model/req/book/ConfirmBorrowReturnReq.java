package com.tubna.library_management.model.req.book;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class ConfirmBorrowReturnReq {
    private Long id;
    private Boolean isConfirm;
}
