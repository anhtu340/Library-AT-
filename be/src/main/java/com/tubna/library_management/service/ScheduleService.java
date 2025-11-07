package com.tubna.library_management.service;

import com.tubna.library_management.model.entity.BookUser;
import com.tubna.library_management.model.enums.CommonStatus;
import com.tubna.library_management.repository.BookUserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.List;

@Service
@RequiredArgsConstructor
public class ScheduleService {
    private final BookUserRepository bookUserRepository;

    @Scheduled(cron = "0 0 0 * * *") // chạy lúc 00:00:00 mỗi ngày
    public void ResetStatusOfBook() {
        List<BookUser> bookUsers = bookUserRepository.findAll();
        bookUsers.forEach(bookUser -> {
            if (bookUser.getStatus() == CommonStatus.BORROWED.getValue()
                    && (bookUser.getExpectedReturnAt().isBefore(LocalDate.now())
                    || bookUser.getExpectedReturnAt().isEqual(LocalDate.now()))) {
                bookUser.setStatus(CommonStatus.OVERDUE.getValue());
                bookUserRepository.save(bookUser);
            }
        });
    }
}
