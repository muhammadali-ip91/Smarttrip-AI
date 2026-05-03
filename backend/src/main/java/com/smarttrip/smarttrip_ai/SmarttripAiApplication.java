package com.smarttrip.smarttrip_ai;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.scheduling.annotation.EnableScheduling;

@SpringBootApplication
@EnableScheduling
public class SmarttripAiApplication {

	public static void main(String[] args) {
		SpringApplication.run(SmarttripAiApplication.class, args);
	}

}
