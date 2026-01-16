package com.tubna.library_management.controller;


import com.fasterxml.jackson.databind.JsonNode;
import com.tubna.library_management.model.base.CommonResponse;
import com.tubna.library_management.model.entity.Book;
import com.tubna.library_management.repository.BookRepository;
import com.tubna.library_management.service.AuthService;
import com.tubna.library_management.util.DataConvertUtil;
import com.tubna.library_management.util.JacksonUtil;
import com.tubna.library_management.util.JsonNodeUtil;
import lombok.RequiredArgsConstructor;
import net.datafaker.Faker;
import org.springframework.web.bind.annotation.*;

import java.util.*;

@RestController
@RequestMapping("/public")
@RequiredArgsConstructor
public class PublicController {
    private final BookRepository bookRepository;

    @PostMapping("/fake-data")
    public void fakeData() {
        Faker faker = new Faker(new Locale("vi"));
        Set<String> usedTitles = new HashSet<>();

        for (int i = 1; i <= 1010; i++) {
            String bookTitle = generateUniqueVietnameseTitle(faker, usedTitles);
            usedTitles.add(bookTitle);

            String category = getRandomCategory();
            String language = getRandomLanguage();

            generateInsertStatement(i, bookTitle, category, language, faker);
            System.out.println("Generate booK: " + bookTitle);
        }
    }

    private String generateUniqueVietnameseTitle(Faker faker, Set<String> usedTitles) {
        String[] prefixes = {
                "Hành trình", "Bí mật", "Nghệ thuật", "Kỹ năng", "Chiến lược",
                "Phương pháp", "Cẩm nang", "Hướng dẫn", "Khám phá", "Bí quyết",
                "Con đường", "Sức mạnh", "Quyền lực", "Sự thật về", "Bản chất"
        };

        String[] topics = {
                "thành công", "hạnh phúc", "kinh doanh", "tâm hồn", "trí tuệ",
                "sức khỏe", "tài chính", "mối quan hệ", "phát triển bản thân",
                "lãnh đạo", "giao tiếp", "thuyết phục", "đàm phán", "quản lý thời gian"
        };

        String[] suffixes = {
                "trong cuộc sống", "để thành công", "bí ẩn", "vĩ đại", "đích thực",
                "thông minh", "hiệu quả", "bền vững", "toàn diện", "thực tế"
        };

        Random random = new Random();
        String title;
        int attempts = 0;

        do {
            title = prefixes[random.nextInt(prefixes.length)] + " " +
                    topics[random.nextInt(topics.length)] + " " +
                    suffixes[random.nextInt(suffixes.length)];

            // Thêm từ ngẫu nhiên để đảm bảo unique
            if (attempts > 0) {
                title += " " + faker.lorem().word();
            }
            attempts++;
        } while (usedTitles.contains(title) && attempts < 10);

        return title;
    }

    private String getRandomCategory() {
        String[] categories = {
                "Văn học", "Tâm lý", "Khoa học", "Lịch sử", "Kỹ năng",
                "Fantasy", "Fiction", "Self-help", "Kinh tế", "Tiểu thuyết",
                "Kinh doanh", "Phát triển bản thân", "Truyện ngắn", "Thơ"
        };
        return categories[new Random().nextInt(categories.length)];
    }

    private String getRandomLanguage() {
        String[] languages = {"Tiếng việt", "English", "French"};
        return languages[new Random().nextInt(languages.length)];
    }

    private Date fakePublishYear(Faker faker) {
        Calendar calendar = Calendar.getInstance();

        int year = faker.number().numberBetween(1980, 2024);
        int month = faker.number().numberBetween(0, 11); // Calendar month: 0-11
        int day = faker.number().numberBetween(1, 28);   // tránh lỗi tháng 2

        calendar.set(year, month, day, 0, 0, 0);
        calendar.set(Calendar.MILLISECOND, 0);

        return calendar.getTime();
    }


    private void generateInsertStatement(int id, String title, String category,
                                         String language, Faker faker) {
        Book entity = new Book();
        entity.setQuantity(20L);
        entity.setName(title);
        entity.setNameLower(DataConvertUtil.normalizeVietnamese(title).toLowerCase());
        entity.setCategory(category);
        entity.setLanguage(language);
        entity.setAuthorName(faker.name().fullName());
        entity.setYop(fakePublishYear(faker));
        entity.setStatus(1);
        bookRepository.save(entity);
    }
}
