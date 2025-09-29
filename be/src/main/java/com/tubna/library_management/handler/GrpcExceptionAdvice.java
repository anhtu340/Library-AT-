package com.tubna.library_management.handler;

import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.databind.json.JsonMapper;
import io.grpc.Metadata;
import io.grpc.Status;
import io.grpc.StatusRuntimeException;
import jakarta.validation.ConstraintViolationException;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import net.devh.boot.grpc.server.advice.GrpcAdvice;
import net.devh.boot.grpc.server.advice.GrpcExceptionHandler;
import org.springframework.dao.InvalidDataAccessApiUsageException;
import org.springframework.security.access.AccessDeniedException;
import org.springframework.security.core.AuthenticationException;
import vn.teca.pdam.system.config.MessageTemplate;

import java.lang.reflect.InvocationTargetException;
import java.util.HashMap;
import java.util.Optional;

@GrpcAdvice
@RequiredArgsConstructor
@Slf4j
public class GrpcExceptionAdvice {

    private final MessageTemplate messageService;

    private final JsonMapper mapper = new JsonMapper();

    @GrpcExceptionHandler({
            IllegalArgumentException.class,
            IllegalAccessException.class,
            InvocationTargetException.class,
            InvalidDataAccessApiUsageException.class
    })
    public Status handleInvalidArgument(Exception ex) {
        log.error(ex.getMessage());
        return Status.INVALID_ARGUMENT.withDescription(messageService.msg("error.validation"));
    }

    @GrpcExceptionHandler({ConstraintViolationException.class})
    public StatusRuntimeException handleConstraintViolation(ConstraintViolationException ex) {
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
        log.error(ex.getMessage() + ": " + detail);

        var status = Status.INVALID_ARGUMENT.withDescription(messageService.msg("error.validation"));
        var metadata = new Metadata();
        metadata.put(Metadata.Key.of("detail", Metadata.ASCII_STRING_MARSHALLER), detail);

        return status.asRuntimeException(metadata);
    }

    @GrpcExceptionHandler({ValidationException.class})
    public StatusRuntimeException handleValidation(ValidationException ex) {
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
        log.error(ex.getMessage() + ": " + detail);

        var status = Status.INVALID_ARGUMENT.withDescription(ex.getMessage());
        var metadata = new Metadata();
        metadata.put(Metadata.Key.of("detail", Metadata.ASCII_STRING_MARSHALLER), detail);

        return status.asRuntimeException(metadata);
    }

    @GrpcExceptionHandler({ProcessException.class})
    public StatusRuntimeException handleProcess(ProcessException ex) {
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
        log.error(ex.getMessage() + ": " + detail);

        var status = Status.UNAVAILABLE.withDescription(messageService.msg("error.service-unavailable"));
        var metadata = new Metadata();
        metadata.put(Metadata.Key.of("detail", Metadata.ASCII_STRING_MARSHALLER), detail);

        return status.asRuntimeException(metadata);
    }

    @GrpcExceptionHandler(ResourceNotFoundException.class)
    public Status handleResourceNotFound(ResourceNotFoundException ex) {
        log.error(ex.getMessage());
        return Status.NOT_FOUND.withDescription(ex.getMessage());
    }

    @GrpcExceptionHandler(AuthenticationException.class)
    public Status handleAuthentication(AuthenticationException ex) {
        log.error(ex.getMessage());
        return Status.UNAUTHENTICATED.withDescription(messageService.msg("error.unauthorized"));
    }

    @GrpcExceptionHandler(AccessDeniedException.class)
    public Status handleAccessDenied(AccessDeniedException ex) {
        log.error(ex.getMessage());
        return Status.PERMISSION_DENIED.withDescription(messageService.msg("error.forbidden"));
    }

    @GrpcExceptionHandler(StatusRuntimeException.class)
    public StatusRuntimeException handleStatusRuntime(StatusRuntimeException ex) {
        log.error(ex.getMessage());
        return ex;
    }

    @GrpcExceptionHandler(Exception.class)
    public Status handleGlobalException(Exception ex) {
        log.error(ex.getMessage());
        return Status.UNAVAILABLE.withDescription(messageService.msg("error.service-unavailable"));
    }
}
