package com.tubna.library_management.model.req.book;

import lombok.Getter;
import lombok.Setter;

import java.util.List;

@Getter
@Setter
public class BorrowReq {
    private List<Long> id;
}
