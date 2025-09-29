package com.tubna.library_management.config;

import com.fasterxml.jackson.core.type.TypeReference;
import com.fasterxml.jackson.databind.JavaType;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.fasterxml.jackson.databind.type.TypeFactory;
import org.msgpack.jackson.dataformat.MessagePackMapper;
import org.springframework.data.redis.serializer.JacksonObjectReader;
import org.springframework.data.redis.serializer.JacksonObjectWriter;
import org.springframework.data.redis.serializer.RedisSerializer;
import org.springframework.data.redis.serializer.SerializationException;

import java.io.IOException;

public class MsgPackRedisSerializer<T> implements RedisSerializer<T> {

    private final JavaType javaType;

    private final ObjectMapper mapper;

    private final JacksonObjectReader reader;

    private final JacksonObjectWriter writer;

    public MsgPackRedisSerializer(Class<T> type) {
        this.mapper = new MessagePackMapper();
        this.reader = JacksonObjectReader.create();
        this.writer = JacksonObjectWriter.create();
        this.javaType = TypeFactory.defaultInstance().constructType(type);
    }

    public MsgPackRedisSerializer(TypeReference<T> type) {
        this.mapper = new MessagePackMapper();
        this.reader = JacksonObjectReader.create();
        this.writer = JacksonObjectWriter.create();
        this.javaType = TypeFactory.defaultInstance().constructType(type);
    }

    @Override
    public byte[] serialize(T value) throws SerializationException {
        if (value == null) {
            return new byte[0];
        }
        try {
            return this.writer.write(this.mapper, value);
        } catch (IOException ex) {
            String message = String.format("Could not write JSON: %s", ex.getMessage());
            throw new SerializationException(message, ex);
        }
    }

    @Override
    public T deserialize(byte[] bytes) throws SerializationException {
        if (bytes == null || bytes.length == 0) {
            return null;
        }

        try {
            return (T) this.reader.read(this.mapper, bytes, javaType);
        } catch (Exception ex) {
            String message = String.format("Could not read JSON:%s ", ex.getMessage());
            throw new SerializationException(message, ex);
        }
    }
}
