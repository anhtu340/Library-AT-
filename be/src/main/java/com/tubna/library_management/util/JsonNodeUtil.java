package com.tubna.library_management.util;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.node.ArrayNode;
import lombok.SneakyThrows;

import java.util.ArrayList;
import java.util.List;

public class JsonNodeUtil {

    /**
     * Lấy giá trị từ JsonNode theo path động, hỗ trợ cả object và array
     *
     * @param tclass Kiểu dữ liệu mong muốn (String.class, Integer.class, Boolean.class, etc.)
     * @param node   JsonNode gốc
     * @param fields Các field theo path, hỗ trợ array index: "users[0].name"
     * @return Giá trị có kiểu T, hoặc null nếu không tìm thấy
     */

    @SneakyThrows
    @SuppressWarnings("unchecked")
    public static <T> T getValue(Class<T> tclass, JsonNode node, String... fields) {
        if (node == null || fields == null || fields.length == 0) {
            return null;
        }

        JsonNode current = node;

        for (String field : fields) {
            if (current.isNull() || current.isMissingNode()) {
                return null;
            }
            // Xử lý array index: "users[0]" hoặc "items[1].name"
            if (field.contains("[") && field.contains("]")) {
                current = handleArrayAccess(current, field);
            } else {
                // Xử lý object field thông thường
                current = current.path(field);
            }
            if (current == null || current.isMissingNode() || current.isNull()) {
                return null;
            }
        }

        // Convert về kiểu mong muốn
        return convertToType(tclass, current);
    }

    public static boolean exists(JsonNode node, String... fields) {
        return getValue(JsonNode.class, node, fields) != null;
    }

    private static JsonNode handleArrayAccess(JsonNode node, String fieldPath) {

        try {
            // Tách field và index: users[0] -> users và 0
            String fieldName = fieldPath.substring(0, fieldPath.indexOf("["));
            String indexPart = fieldName.substring(fieldPath.indexOf('[') + 1, fieldPath.indexOf(']'));

            JsonNode arrayNode = node.path(fieldName);

            if (!arrayNode.isArray() || arrayNode.isEmpty()) {
                return null;
            }

            ArrayNode array = (ArrayNode) arrayNode;
            int index = Integer.parseInt(indexPart);

            if (index < 0 || index >= array.size()) {
                return null;
            }

            return array.get(index);
        } catch (Exception e) {
            throw new RuntimeException(e);
        }
    }

    @SuppressWarnings("unchecked")
    private static <T> T convertToType(Class<T> tClass, JsonNode node) {
        if (node == null || node.isNull() || node.isMissingNode()) {
            return null;
        }

        try {
            if (tClass == String.class) {
                return (T) node.asText();
            } else if (tClass == Integer.class || tClass == int.class) {
                return (T) Integer.valueOf(node.asInt());
            } else if (tClass == Long.class || tClass == long.class) {
                return (T) Long.valueOf(node.asLong());
            } else if (tClass == Double.class || tClass == double.class) {
                return (T) Double.valueOf(node.asDouble());
            } else if (tClass == Boolean.class || tClass == boolean.class) {
                return (T) Boolean.valueOf(node.asBoolean());
            } else if (tClass == JsonNode.class) {
                return (T) node;
            } else if (tClass == List.class) {
                // Xử lý trường hợp muốn lấy List từ ArrayNode
                return (T) convertToList(node);
            } else {
                // Cho các kiểu phức tạp, sử dụng ObjectMapper
                return JacksonUtil.stringToObject(node.toString(), tClass);
            }
        } catch (Exception e) {
            return null;
        }
    }

    private static List<Object> convertToList(JsonNode node) {
        if (!node.isArray()) {
            return null;
        }

        List<Object> result = new ArrayList<>();
        node.forEach(element -> {
            if (element.isTextual()) {
                result.add(element.asText());
            } else if (element.isInt()) {
                result.add(element.asInt());
            } else if (element.isBoolean()) {
                result.add(element.asBoolean());
            } else {
                result.add(element);
            }
        });

        return result;
    }
}
