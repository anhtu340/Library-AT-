package com.tubna.library_management.util;

import java.text.Normalizer;
import java.util.regex.Pattern;

public class DataConvertUtil {
    public static String generateRoleCode(String input, int maxLength) {
        if (input == null || input.isEmpty()) {
            return "";
        }
        String normalized = normalizeVietnamese(input);
        String[] words = normalized.split("\\s+");
        return String.join("_", words).toUpperCase();
    }

    public static String normalizeVietnamese(String input) {
        input = input.replace("đ", "d")
                .replace("Đ", "D")
                .replace("ư", "u")
                .replace("Ư", "U");
        String temp = Normalizer.normalize(input, Normalizer.Form.NFD);
        Pattern pattern = Pattern.compile("\\p{InCombiningDiacriticalMarks}+");
        return pattern.matcher(temp).replaceAll("");
    }

    public static boolean isNullOrZero(String value) {
        return (value == null || value.trim().equals(""));
    }

    public static boolean isNullOrZero(Integer value) {
        return (value == null || value.equals(0));
    }

    public static boolean isNullOrZero(Long value) {
        return (value == null || value.equals(0L));
    }
}

