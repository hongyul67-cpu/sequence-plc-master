# 시퀀스·PLC 마스터

자동화설비 기능사 대비 시퀀스 & PLC 기초 학습 게임 (9단계 · XG5000 래더 포함)

👉 https://hongyul67-cpu.github.io/sequence-plc-master/

## 단계
1 제어반 배선 · 2 회로 실습 · 3 자기유지·정역 · 4 래더·PLC · 5 주회로 배선 · 6 PLC 기본 · 7 XG5000 래더 · 8 응용 회로 도전 · **9 응용 명령·데이터**

단계마다 「📖 먼저 배우기」(요점 + 그림) → 게임 순서. 요점은 `lesson.js`(수업 슬라이드 원고와 같음), 그림은 `figs.js`(공용 `links/fig.js` 로 그림).

## 9단계 응용 명령·데이터 (2026-12-04)
LS XGB 트레이너 교재(IEC형, 교원연수 2026-12-03 받음) 목차와 맞대 1~8단계에 **없던 것만** 더했다.
교재 문장·그림은 옮기지 않고 새로 썼다(래더는 이 도구 약속대로 X·Y 표기).

- 배우기 7장 · 그림 7장: OFF 타이머(TOFF) · 카운터 리셋 · ADD/SUB/INC/DEC · MOV와 비교 · I/O 점수 세기 · 입출력 리프레시 · IEC 다섯 언어(LD·FBD·IL·ST·SFC)
- 게임 13문항(`APP9_Q`). 문제 그림 3개(`tofSVG` · `ctuRstSVG` · `addPlainSVG`)는 PNG로 굽지 않고 SVG 그대로.
- 실린더 편솔·양솔 제어는 [공유압 마스터](https://hongyul67-cpu.github.io/pneumatic-master/)와 겹쳐 링크만 걸었다.
- 교재에 있는 ON 타이머 1(TON)·2(플리커)는 4·8단계에, 자기유지·인터록·양변환 ON-OFF는 3·8단계에 이미 있다.
