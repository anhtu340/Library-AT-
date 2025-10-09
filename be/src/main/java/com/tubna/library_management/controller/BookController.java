package com.tubna.library_management.controller;


import com.tubna.library_management.model.base.CommonResponse;
import com.tubna.library_management.model.req.book.BookBorrowSearchReq;
import com.tubna.library_management.model.req.book.BookReq;
import com.tubna.library_management.model.req.book.BookSearchReq;
import com.tubna.library_management.model.req.book.BorrowReq;
import com.tubna.library_management.service.BookService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/book")
@RequiredArgsConstructor
public class BookController {
    private final BookService bookService;

    @PostMapping()
    public CommonResponse<?> create(@Valid @RequestBody BookReq req) {
        return bookService.create(req);
    }

    @GetMapping("/{id}")
    public CommonResponse<?> detail(@PathVariable Long id) {
        return bookService.detail(id);
    }

    @GetMapping("/get-list")
    public CommonResponse<?> list(@RequestBody BookSearchReq req) {
        return bookService.list(req);
    }

    @PutMapping()
    public CommonResponse<?> update(@Valid @RequestBody BookReq req) {
        return bookService.update(req);
    }

    @DeleteMapping("/{id}")
    public CommonResponse<?> delete(@PathVariable("id") Long id) {
        return bookService.delete(id);
    }

    @GetMapping("/get-list-borrow")
    public CommonResponse<?> listBorrow(@RequestBody BookBorrowSearchReq req) {
        return bookService.listBorrow(req);
    }

    @PostMapping("/borrow")
    public CommonResponse<?> borrow(@RequestBody BorrowReq req) {
        return bookService.borrow(req);
    }
}
