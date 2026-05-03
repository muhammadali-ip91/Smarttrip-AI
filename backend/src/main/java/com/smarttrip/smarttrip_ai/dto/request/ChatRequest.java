package com.smarttrip.smarttrip_ai.dto.request;

import lombok.Data;

@Data
public class ChatRequest {
    private String tripId;
    private String content;
}
