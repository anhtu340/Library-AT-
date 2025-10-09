package com.tubna.library_management.model.req.book;

import com.fasterxml.jackson.annotation.JsonFormat;
import com.tubna.library_management.model.req.PageSearchReq;
import lombok.Getter;
import lombok.Setter;

import java.time.LocalDate;
import java.util.Date;
import java.util.List;
import java.util.Map;

@Getter
@Setter
public class BorrowReq {
    private List<BookBorrow> books;
    @JsonFormat(shape = JsonFormat.Shape.STRING, pattern = "dd-MM-yyyy")
    private LocalDate expectedReturnAt;

    @Getter
    @Setter
    public static class BookBorrow{
       private Long id;
       private Long quantity;
    }
}
