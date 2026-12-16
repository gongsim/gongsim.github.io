---
code: AN-001
title: ESP로 만든 홈 자동화 시스템
date: 2026-01-01
summary: "[왜 만들게 됐는지] [어디서 막혔고 어떻게 풀었는지]"
image_label: 기기 사진 · 회로도
# image: /assets/img/an-001.jpg     # 사진을 assets/img 에 넣고 주석(#)을 지우세요
specs:
  HW: "ESP32 · [센서/액추에이터]"
  FW: "[C/C++ · Arduino 프레임워크 등]"
  COMM: "[Wi-Fi · MQTT 등]"
# repo: https://github.com/gongsim/[저장소]
---

## 개요

[무엇을, 왜 만들었는지 적어 주세요.]

## 하드웨어 구성

| 부품 | 역할 |
|---|---|
| ESP32 | 메인 MCU · Wi-Fi |
| [센서] | [역할] |
| [릴레이/액추에이터] | [역할] |

## 펌웨어

```cpp
void setup() {
  Serial.begin(115200);
  // [초기화 코드]
}

void loop() {
  // [메인 루프]
}
```

## 막혔던 부분

[문제] → [원인] → [해결]
