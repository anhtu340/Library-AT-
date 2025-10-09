package com.tubna.library_management.repository.jdbc;

import org.apache.commons.lang3.StringUtils;

import java.util.ArrayList;
import java.util.List;
import java.util.Map;
import java.util.function.Function;

public class SqlCriteria {
    private final List<String> clauses = new ArrayList<>();
    private final Map<String, Object> params;

    private SqlCriteria(Map<String, Object> baseParams) {
        this.params = baseParams;
    }

    public static SqlCriteria from(Map<String, Object> baseParams) {
        return new SqlCriteria(baseParams);
    }

    public SqlCriteria like(String column, String param, String value, Function<String, String> norm) {
        if (StringUtils.isNotBlank(value)) {
            params.put(param, "%" + norm.apply(value).toLowerCase() + "%");
            clauses.add(column + " LIKE :" + param);
        }
        return this;
    }

    public SqlCriteria eq(String column, String param, Object value) {
        if (value != null && !(value instanceof String s && StringUtils.isBlank(s))) {
            params.put(param, value);
            clauses.add(column + " = :" + param);
        }
        return this;
    }

    public SqlCriteria gte(String column, String param, Object value) {
        if (value != null) {
            params.put(param, value);
            clauses.add(column + " >= :" + param);
        }
        return this;
    }

    public SqlCriteria lte(String column, String param, Object value) {
        if (value != null) {
            params.put(param, value);
            clauses.add(column + " <= :" + param);
        }
        return this;
    }

    public List<String> clauses() {
        return clauses;
    }

    public Map<String, Object> params() {
        return params;
    }

}
