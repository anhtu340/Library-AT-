package com.tubna.library_management.config;

import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.web.server.ConfigurableWebServerFactory;
import org.springframework.boot.web.server.WebServerFactoryCustomizer;
import org.springframework.context.ConfigurableApplicationContext;

import java.io.IOException;
import java.net.ServerSocket;
import java.util.Arrays;

//@Component
@Slf4j
@RequiredArgsConstructor(onConstructor_ = {@Autowired})
public class PortCustomizerConfiguration implements WebServerFactoryCustomizer<ConfigurableWebServerFactory> {
    @Value("${port.range:8000,8000}")
    private Integer[] portRange;

    private final ConfigurableApplicationContext context;

    private int findAvailableTcpPort(int startPort, int endPort) throws IOException {
        for (int port = startPort; port <= endPort; port++) {
            try (ServerSocket ignored = new ServerSocket(port)) {
                return port;
            } catch (Exception ex) {
                log.warn("Port {} not available. Trying next port", port);
            }
        }
        throw new IOException("No free port found in the specified range " + Arrays.toString(portRange));
    }

    @Override
    public void customize(ConfigurableWebServerFactory factory) {
        int port = 0;
        try {
            port = findAvailableTcpPort(portRange[0], portRange[1]);
        } catch (IOException ex) {
            log.error(ex.getMessage());
            log.info("Shut down application");
            System.exit(SpringApplication.exit(context));
        }

        factory.setPort(port);
        System.setProperty("server.port", String.valueOf(port));
        log.info("Server port is set to {}", port);
    }
}
