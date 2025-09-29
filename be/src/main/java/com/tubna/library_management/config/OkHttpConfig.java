package com.tubna.library_management.config;

import lombok.extern.slf4j.Slf4j;
import okhttp3.OkHttpClient;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import javax.net.ssl.SSLContext;
import javax.net.ssl.SSLSocketFactory;
import javax.net.ssl.TrustManager;
import javax.net.ssl.X509TrustManager;
import java.util.concurrent.TimeUnit;

@Configuration
@Slf4j
public class OkHttpConfig {

    @Value("${okhttp.connection-timeout:120}")
    private long OK_HTTP_CONNECTION_TIMEOUT;

    @Value("${okhttp.write-timeout:60}")
    private long OK_HTTP_WRITE_TIMEOUT;

    @Value("${okhttp.read-timeout:60}")
    private long OK_HTTP_READ_TIMEOUT;

    @Value("${okhttp.call-timeout:120}")
    private long OK_HTTP_CALL_TIMEOUT;

    private static OkHttpClient.Builder configureToIgnoreCertificate(OkHttpClient.Builder builder) {
        try {

            // Create a trust manager that does not validate certificate chains
            final TrustManager[] trustAllCerts = new TrustManager[]{
                    new X509TrustManager() {
                        @Override
                        public void checkClientTrusted(java.security.cert.X509Certificate[] chain, String authType) {
                        }

                        @Override
                        public void checkServerTrusted(java.security.cert.X509Certificate[] chain, String authType) {
                        }

                        @Override
                        public java.security.cert.X509Certificate[] getAcceptedIssuers() {
                            return new java.security.cert.X509Certificate[]{};
                        }
                    }
            };

            // Install the all-trusting trust manager
            final SSLContext sslContext = SSLContext.getInstance("SSL");
            sslContext.init(null, trustAllCerts, new java.security.SecureRandom());
            // Create a ssl socket factory with our all-trusting manager
            final SSLSocketFactory sslSocketFactory = sslContext.getSocketFactory();

            builder.sslSocketFactory(sslSocketFactory, (X509TrustManager) trustAllCerts[0]);
            builder.hostnameVerifier((hostname, session) -> true);
        } catch (Exception e) {
            log.warn("Exception while configuring IgnoreSslCertificate" + e, e);
        }
        return builder;
    }

    @Bean
    public OkHttpClient okHttpClient() {
        OkHttpClient.Builder builder = new OkHttpClient.Builder();
        builder = configureToIgnoreCertificate(builder);
        return builder
                .connectTimeout(OK_HTTP_CONNECTION_TIMEOUT, TimeUnit.SECONDS)
                .writeTimeout(OK_HTTP_WRITE_TIMEOUT, TimeUnit.SECONDS)
                .readTimeout(OK_HTTP_READ_TIMEOUT, TimeUnit.SECONDS)
                .callTimeout(OK_HTTP_CALL_TIMEOUT, TimeUnit.SECONDS)
                .build();
    }
}
