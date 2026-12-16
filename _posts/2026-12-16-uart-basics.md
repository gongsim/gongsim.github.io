---
title: UART 통신 기초 정리 (예시 글)
category: 임베디드
summary: 비동기 직렬 통신의 프레임 구조와 보율, 아두이노에서 쓰는 법까지.
---

> 블로그 글 형식을 보여 주는 **예시 글**이에요. 내용을 고치거나 지우고 새 글을 쓰면 됩니다.

## UART란

UART(Universal Asynchronous Receiver/Transmitter)는 클럭 선 없이 **TX/RX 두 선**으로 데이터를 주고받는 직렬 통신입니다. 클럭이 없으니 양쪽이 미리 같은 속도(보율, baud rate)를 약속해야 해요.

## 프레임 구조

| 구간 | 비트 수 | 설명 |
|---|---|---|
| Start | 1 | 항상 LOW — 전송 시작 신호 |
| Data | 5–9 (보통 8) | LSB부터 전송 |
| Parity | 0–1 | 오류 검출용 (선택) |
| Stop | 1–2 | 항상 HIGH |

흔히 말하는 `9600 8N1`은 9600bps, 데이터 8비트, 패리티 없음, 정지 비트 1개라는 뜻입니다.

## 아두이노에서

```cpp
void setup() {
  Serial.begin(9600);          // 보율 설정
}

void loop() {
  if (Serial.available()) {
    char c = Serial.read();    // 받은 글자를
    Serial.print(c);           // 그대로 돌려보냄 (echo)
  }
}
```

## 헷갈렸던 점

- TX ↔ RX는 **교차**해서 연결한다 (내 TX → 상대 RX).
- 3.3V 보드(ESP32)와 5V 보드(Uno)를 바로 연결하면 안 된다 → 레벨 시프터 사용.
