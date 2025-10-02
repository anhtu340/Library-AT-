package com.tubna.library_management.controller;


import com.fasterxml.jackson.databind.JsonNode;
import com.tubna.library_management.model.base.CommonResponse;
import com.tubna.library_management.model.req.LoginReq;
import com.tubna.library_management.model.req.RegisterReq;
import com.tubna.library_management.service.AuthService;
import com.tubna.library_management.util.JacksonUtil;
import com.tubna.library_management.util.JsonNodeUtil;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/check")
@RequiredArgsConstructor
public class CheckController {
    private final AuthService authService;

    @PostMapping()
    public CommonResponse<?> check(@RequestBody Map<String, String> req) {
        JsonNode node = JacksonUtil.mapToJsonNode(req);
        String relationshipToChild = JsonNodeUtil.getValue(String.class,node,"addition","birth","relationshipToChild");
        return CommonResponse.builder()
                .statusCode(1)
                .data(relationshipToChild)
                .build();
    }
}
