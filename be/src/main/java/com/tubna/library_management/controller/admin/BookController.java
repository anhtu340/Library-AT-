package com.tubna.library_management.controller.admin;


import com.tubna.library_management.model.base.CommonResponse;
import com.tubna.library_management.model.req.book.BookBorrowSearchReq;
import com.tubna.library_management.model.req.book.BookReq;
import com.tubna.library_management.model.req.book.BookSearchReq;
import com.tubna.library_management.model.req.book.ConfirmBorrowReturnReq;
import com.tubna.library_management.service.BookService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/librarian")
@RequiredArgsConstructor
public class BookController {
    private final BookService bookService;

    @PostMapping("/book")
    public CommonResponse<?> create(@Valid @RequestBody BookReq req) {
        return bookService.create(req);
    }

    @GetMapping("/book/{id}")
    public CommonResponse<?> detail(@PathVariable Long id) {
        return bookService.detail(id);
    }

    @GetMapping("/book/get-list")
    public CommonResponse<?> list(@RequestBody BookSearchReq req) {
        return bookService.list(req);
    }

    @PutMapping()
    public CommonResponse<?> update(@Valid @RequestBody BookReq req) {
        return bookService.update(req);
    }

    @DeleteMapping("/book/{id}")
    public CommonResponse<?> delete(@PathVariable("id") Long id) {
        return bookService.delete(id);
    }

    @PostMapping("/confirm-borrow")
    public CommonResponse<?> confirmBorrow(@RequestBody ConfirmBorrowReturnReq req) {
        return bookService.confirmBorrowAndReturn(req);
    }

    @GetMapping("/borrow/list")
    public CommonResponse<?> listBorrow(@RequestBody BookBorrowSearchReq req) {
        return bookService.listBorrow(req);
    }

  }
