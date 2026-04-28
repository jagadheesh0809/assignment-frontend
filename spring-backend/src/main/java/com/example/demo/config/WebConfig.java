package com.example.demo.config;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Configuration;
import org.springframework.web.servlet.config.annotation.*;

@Configuration
public class WebConfig implements WebMvcConfigurer {

    private final AuthInterceptor authInterceptor;
    private final String allowedOrigins;
    private final String uploadDir;

    public WebConfig(
            AuthInterceptor authInterceptor,
            @Value("${app.cors.allowed-origins:*}") String allowedOrigins,
            @Value("${app.upload.dir:uploads}") String uploadDir
    ) {
        this.authInterceptor = authInterceptor;
        this.allowedOrigins = allowedOrigins;
        this.uploadDir = uploadDir;
    }

    @Override
    public void addCorsMappings(CorsRegistry registry) {
        String[] origins = "*".equals(allowedOrigins)
                ? new String[] { "*" }
                : allowedOrigins.split(",");

        registry.addMapping("/**")
                .allowedMethods("*")
                .allowedOrigins(origins);
    }

    @Override
    public void addInterceptors(InterceptorRegistry registry) {
        registry.addInterceptor(authInterceptor)
                .addPathPatterns("/api/assignments/**");
    }

    @Override
    public void addResourceHandlers(ResourceHandlerRegistry registry) {
        registry.addResourceHandler("/uploads/**")
                .addResourceLocations("file:" + uploadDir + "/");
    }
}
