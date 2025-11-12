package com.tubna.library_management.controller.admin;


import com.tubna.library_management.model.base.CommonResponse;
import com.tubna.library_management.model.req.book.BookBorrowSearchReq;
import com.tubna.library_management.model.req.book.BookReq;
import com.tubna.library_management.model.req.book.BookSearchReq;
import com.tubna.library_management.model.req.book.ConfirmBorrowReturnReq;
import com.tubna.library_management.repository.BookRepository;
import com.tubna.library_management.repository.UserRepository;
import com.tubna.library_management.service.BookService;
import com.tubna.library_management.service.UserService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/admin")
@RequiredArgsConstructor
public class AdminBookController {
    private final BookService bookService;
    private final UserService userService;
    private final UserRepository userRepository;
    private final BookRepository bookRepository;

    @PostMapping("/book")
    public CommonResponse<?> create(@Valid @ModelAttribute BookReq req) {
        return bookService.create(req);
    }

    @GetMapping("/book/{id}")
    public CommonResponse<?> detail(@PathVariable Long id) {
        return bookService.detail(id);
    }

    @PostMapping("/book/get-list")
    public CommonResponse<?> list(@RequestBody BookSearchReq req) {
        return bookService.list(req);
    }

    @PutMapping("/book")
    public CommonResponse<?> update(@Valid @ModelAttribute BookReq req) {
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

    @PostMapping("/borrow/list")
    public CommonResponse<?> listBorrow(@RequestBody BookBorrowSearchReq req) {
        return bookService.listBorrow(req);
    }

    @PostMapping("/dashboard/total-user")
    public CommonResponse<?> totalUser() {
        return CommonResponse.ok(userRepository.totalUser());
    }

    @PostMapping("/dashboard/total-librarian")
    public CommonResponse<?> totalLibrarian() {
        return CommonResponse.ok(userRepository.totalLibrarian());
    }

    @PostMapping("/dashboard/total-book")
    public CommonResponse<?> totalBook() {
        return CommonResponse.ok(bookRepository.totalBook());
    }

    @PostMapping("/dashboard/total-borrow")
    public CommonResponse<?> totalBorrow() {
        return CommonResponse.ok(bookRepository.totalBorrow());
    }

    @PostMapping("/dashboard/total-return")
    public CommonResponse<?> totalReturn() {
        return CommonResponse.ok(bookRepository.totalReturn());
    }

}
