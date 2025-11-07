package com.tubna.library_management.controller.user;


import com.tubna.library_management.model.base.CommonResponse;
import com.tubna.library_management.model.req.book.*;
import com.tubna.library_management.service.BookService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

@RestController
@RequiredArgsConstructor
public class BookController {
    private final BookService bookService;

    @GetMapping("/book/{id}")
    public CommonResponse<?> detail(@PathVariable Long id) {
        return bookService.detail(id);
    }

    @GetMapping("/book/get-list")
    public CommonResponse<?> list(@RequestBody BookSearchReq req) {
        return bookService.list(req);
    }

    @PostMapping("/pre-borrow")
    public CommonResponse<?> preBorrow(@RequestBody BaseReq req) {
        return bookService.preBorrow(req);
    }

    @GetMapping("/pre-borrow/list")
    public CommonResponse<?> preBorrow() {
        return bookService.preBorrowList();
    }

    @DeleteMapping("/pre-borrow/{id}")
    public CommonResponse<?> deletePreBorrow(@PathVariable("id") Long id) {
        return bookService.deletePreBorrow(id);
    }

    @PostMapping("/borrow")
    public CommonResponse<?> borrow(@RequestBody BorrowReq req) {
        return bookService.borrow(req);
    }

    @PostMapping("/borrow/list")
    public CommonResponse<?> listBorrow(@RequestBody BookBorrowSearchReq req) {
        return bookService.listBorrow(req);
    }

    @GetMapping("/borrow/{code}")
    public CommonResponse<?> detailBorrow(@PathVariable  String code) {
        return bookService.detailBorrow(code);
    }

    @PostMapping("/book/return/{code}")
    public CommonResponse<?> returnBook(@PathVariable String code) {
        return bookService.returnBook(code);
    }


}
