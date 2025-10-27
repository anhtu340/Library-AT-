package com.tubna.library_management.controller.admin;

import com.tubna.library_management.model.base.CommonResponse;
import com.tubna.library_management.model.req.user.UserReq;
import com.tubna.library_management.model.req.user.UserSearchReq;
import com.tubna.library_management.service.UserService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/user")
@RequiredArgsConstructor
public class UserController {
    private final UserService userService;

    @PostMapping()
    public CommonResponse<?> create(@Valid @RequestBody UserReq req) {
        return userService.create(req);
    }

    @GetMapping("/get-list")
    public CommonResponse<?> list(@Valid @RequestBody UserSearchReq req) {
        return userService.list(req);
    }

    @GetMapping("/get-detail/{id}")
    public CommonResponse<?> detail(@PathVariable Long id) {
        return userService.detail(id);
    }
}
 