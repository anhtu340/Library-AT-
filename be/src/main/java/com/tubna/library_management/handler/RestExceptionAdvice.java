package com.tubna.library_management.handler;

import com.fasterxml.jackson.annotation.JsonProperty;
import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.databind.json.JsonMapper;
import io.grpc.Metadata;
import io.grpc.StatusRuntimeException;
import jakarta.validation.ConstraintViolationException;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.apache.commons.lang3.StringUtils;
import org.springframework.dao.InvalidDataAccessApiUsageException;
import org.springframework.dao.OptimisticLockingFailureException;
import org.springframework.http.*;
import org.springframework.security.access.AccessDeniedException;
import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.security.core.AuthenticationException;
import org.springframework.security.oauth2.server.resource.InvalidBearerTokenException;
import org.springframework.validation.FieldError;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;
import org.springframework.web.client.RestClientResponseException;
import org.springframework.web.context.request.WebRequest;
import org.springframework.web.servlet.mvc.method.annotation.ResponseEntityExceptionHandler;
import vn.teca.pdam.system.config.MessageTemplate;
import vn.teca.pdam.system.model.base.CommonResponse;

import java.lang.reflect.Field;
import java.lang.reflect.InvocationTargetException;
import java.time.Instant;
import java.util.HashMap;
import java.util.Objects;
import java.util.Optional;
import java.util.stream.Stream;

@RestControllerAdvice
@RequiredArgsConstructor
@Slf4j
public class RestExceptionAdvice extends ResponseEntityExceptionHandler {

    private final MessageTemplate messageService;

    private final JsonMapper mapper = new JsonMapper();

    @ExceptionHandler(ResourceNotFoundException.class)
    public CommonResponse handleNotFound(ResourceNotFoundException ex) {
        log.error(ex.getMessage(), ex);
        return CommonResponse.builder()
                .statusCode(0)
                .message(ex.getMessage())
                .timestamp(Instant.now())
                .build();
    }

    @ExceptionHandler(ValidationException.class)
    public CommonResponse handleValidation(ValidationException ex) {
        var detail = Optional.ofNullable(ex.getDetails())
                .map(details -> {
                    try {
                        return mapper.writeValueAsString(details);
                    } catch (JsonProcessingException jpe) {
                        log.error(jpe.getMessage());
                        return ex.getMessage();
                    }
                })
                .orElse(ex.getMessage());

        log.error("{}: {}", ex.getMessage(), detail);
        return CommonResponse.builder()
                .statusCode(0)
                .message(ex.getMessage())
                .timestamp(Instant.now())
                .build();
    }

    @ExceptionHandler(ProcessException.class)
    public CommonResponse handleProcess(ProcessException ex) {
        var detail = Optional.ofNullable(ex.getDetails())
                .map(details -> {
                    try {
                        return mapper.writeValueAsString(details);
                    } catch (JsonProcessingException jpe) {
                        log.error(jpe.getMessage());
                        return ex.getMessage();
                    }
                })
                .orElse(ex.getMessage());

        log.error("{}: {}", ex.getMessage(), detail);
        return CommonResponse.builder()
                .statusCode(0)
                .message(messageService.msg("error.service-unavailable"))
                .timestamp(Instant.now())
                .build();
    }

    @ExceptionHandler({AuthenticationException.class})
    public ResponseEntity<?> handleAuthentication(AuthenticationException ex) {
        log.error(ex.getMessage());
        CommonResponse body = CommonResponse.builder()
                .statusCode(0)
                .message(messageService.msg("error.unauthorized"))
                .timestamp(Instant.now())
                .build();
        return new ResponseEntity<>(body, new HttpHeaders(), HttpStatus.UNAUTHORIZED);
    }

    @ExceptionHandler(AccessDeniedException.class)
    public CommonResponse handleAccessDenied(AccessDeniedException ex) {
        log.error(ex.getMessage());

        return CommonResponse.builder()
                .statusCode(0)
                .message(messageService.msg("error.forbidden"))
                .timestamp(Instant.now())
                .build();
    }

    @ExceptionHandler(StatusRuntimeException.class)
    public CommonResponse handleStatusRuntime(StatusRuntimeException ex) {
        var key = Metadata.Key.of("detail", Metadata.ASCII_STRING_MARSHALLER);
        var detail = Objects.nonNull(ex.getTrailers()) && ex.getTrailers().containsKey(key)
                ? Optional.ofNullable(ex.getTrailers().get(key)).orElse("")
                : ex.getStatus().getDescription();

        log.error("{}{}", ex.getMessage(), StringUtils.isNotBlank(detail) ? ": " + detail : "");
        return CommonResponse.builder()
                .statusCode(0)
                .message(messageService.msg("error.system"))
                .timestamp(Instant.now())
                .build();
    }

    @ExceptionHandler(OptimisticLockingFailureException.class)
    public CommonResponse handleOptimisticLockingFailure(OptimisticLockingFailureException ex) {
        log.error(ex.getMessage());
        return CommonResponse.builder()
                .statusCode(0)
                .message(messageService.msg("error.optimistic-locking"))
                .timestamp(Instant.now())
                .build();
    }

    @ExceptionHandler({
            IllegalArgumentException.class,
            IllegalAccessException.class,
            InvocationTargetException.class,
            InvalidDataAccessApiUsageException.class
    })
    public CommonResponse handleIllegalArgument(Exception ex) {
        log.error(ex.getMessage());
        return CommonResponse.builder()
                .statusCode(0)
                .message(messageService.msg("error.validation"))
                .timestamp(Instant.now())
                .build();
    }

    @ExceptionHandler({BadCredentialsException.class, InvalidBearerTokenException.class})
    public ResponseEntity<Object> badCredentialsException(Exception ex) {
        log.error("Global badCredentialsException", ex);
        CommonResponse body = CommonResponse.builder()
                .statusCode(0)
                .message(messageService.msg("error.authen"))
                .timestamp(Instant.now())
                .build();
        return new ResponseEntity<>(body, new HttpHeaders(), HttpStatus.UNAUTHORIZED);
    }


    @Override
    protected ResponseEntity<Object> handleMethodArgumentNotValid(
            MethodArgumentNotValidException ex,
            HttpHeaders headers,
            HttpStatusCode status,
            WebRequest request) {

        var errors = new HashMap<>();
        var target = ex.getBindingResult().getTarget();
        var clazz = target != null ? target.getClass() : null;

        ex.getBindingResult().getAllErrors().forEach((error) -> {
            String fieldName = ((FieldError) error).getField();
            if (clazz != null) {
                fieldName = Stream.of(clazz.getDeclaredFields())
                        .filter(field -> field.getName().equals(((FieldError) error).getField()))
                        .map(Field::getDeclaredAnnotations)
                        .flatMap(Stream::of)
                        .filter(annotation -> annotation instanceof JsonProperty)
                        .map(annotation -> ((JsonProperty) annotation).value())
                        .filter(StringUtils::isNotBlank)
                        .findFirst()
                        .orElse(((FieldError) error).getField());
            }
            var msg = error.getDefaultMessage();
            errors.put(fieldName, msg);
        });

        var message = messageService.msg("error.validation");
        log.error("{}: {}", ex.getMessage(), errors);

        CommonResponse body = CommonResponse.builder()
                .statusCode(0)
                .message(message)
                .data(errors)
                .timestamp(Instant.now())
                .build();

        return new ResponseEntity<>(body, headers, status);
    }

    @ExceptionHandler(ConstraintViolationException.class)
    public final CommonResponse handleConstraintViolation(ConstraintViolationException ex) {
        var errors = new HashMap<String, String>();

        ex.getConstraintViolations()
                .parallelStream()
                .forEach(violation -> errors.put(violation.getPropertyPath().toString(), violation.getMessage()));

        String detail = messageService.msg("error.validation");
        try {
            detail = mapper.writeValueAsString(errors);
        } catch (JsonProcessingException jpe) {
            log.error(jpe.getMessage());
        }

        log.error("{}: {}", ex.getMessage(), detail);
        return CommonResponse.builder()
                .statusCode(0)
                .message(messageService.msg("error.validation"))
                .timestamp(Instant.now())
                .build();
    }

    @ExceptionHandler(RestClientResponseException.class)
    public final CommonResponse handleClientResponse(RestClientResponseException ex) {
        var detail = Optional.ofNullable(ex.getResponseBodyAs(ProblemDetail.class))
                .orElseGet(() -> {
                    ProblemDetail problemDetail;
                    if (ex.getCause() instanceof ResourceNotFoundException) {
                        problemDetail = ProblemDetail.forStatusAndDetail(HttpStatus.NOT_FOUND, messageService.msg("error.notfound"));
                    } else {
                        problemDetail = ProblemDetail.forStatusAndDetail(HttpStatus.SERVICE_UNAVAILABLE, messageService.msg("error.service-unavailable"));
                    }

                    problemDetail.setTitle(problemDetail.getDetail());
                    problemDetail.setProperty("timestamp", Instant.now());

                    return problemDetail;
                });

        log.error("{}: {}", ex.getMessage(), detail);
        return CommonResponse.builder()
                .statusCode(0)
                .message(detail.getDetail())
                .timestamp(Instant.now())
                .build();
    }

    @ExceptionHandler(Exception.class)
    public CommonResponse handleGlobalException(Exception ex) {
        log.error(ex.getMessage(), ex);
        return CommonResponse.builder()
                .statusCode(0)
                .message(messageService.msg("error.service-unavailable"))
                .timestamp(Instant.now())
                .build();
    }
}
