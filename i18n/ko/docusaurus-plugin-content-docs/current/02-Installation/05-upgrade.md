---
sidebar_position: 6
description: "VarSQL 버전 올리기: 배포판 파일 교체, Docker, 1.x 에서 2.0 으로 올릴 때 달라진 점."
---

# 버전 올리기

올리기 전에 반드시 **설치 경로**(`varsql-home`)를 **백업**하세요.

## 실행형 배포판

1. `bin\stop.bat`(Linux: `bin/stop.sh`)으로 VarSQL 을 멈춥니다.
2. `varsql-home` 폴더를 백업합니다.
3. `app/varsql.war` 와 `bin` 의 `start` / `stop` 스크립트를 새 배포판의 것으로 바꿉니다. `-jre` 배포판을 쓰면 `jre` 폴더도 새 것으로 바꿉니다.
4. `bin/env.bat`, `bin/env.sh`, `varsql-home`, 그리고 `app` 에 넣어 둔 JDBC 드라이버 jar 는 그대로 둡니다.
5. `bin\start.bat`(Linux: `bin/start.sh`)으로 시작합니다.

## Docker

[Docker 로 실행](/02-Installation/04-docker.md#새-버전으로-바꾸기)의 순서대로 이미지를 새로 받고 같은 볼륨으로 컨테이너를 다시 만듭니다.

## 1.x 에서 2.0 으로 {#from-1x}

2.0 은 실행 환경이 바뀌었습니다.

| 항목 | 1.x | 2.0 |
| --- | --- | --- |
| Java | 17 | 21 이상 |
| Tomcat | 9, 따로 설치 | 필요 없음(war 를 직접 배포할 때는 10.1 이상) |
| 주소 | `/varsql` | `/varsql/`(화면은 `/varsql/app/` 아래) |

:::caution
내장 메타 DB(H2)의 버전이 올라가서 1.x 에서 만든 `varsql.mv.db` 는 2.0 에서 바로 열리지 않습니다. 올리기 전에 설치 경로를 백업하고, 저장소 문서 [`docs/08-BOOT3-MIGRATION-LOG.md`](https://github.com/varsqlinfo/varsql/blob/master/docs/08-BOOT3-MIGRATION-LOG.md) 의 H2 이전 절차를 따르세요.
:::

코드 템플릿 문법도 바뀌었습니다. 1.x 의 handlebars 템플릿은 2.0 에서 실행되지 않으므로 [코드 템플릿](/03-feature/user/05-table-template-create.md)을 참고해 새 문법으로 옮기거나 기본값으로 되돌립니다.
