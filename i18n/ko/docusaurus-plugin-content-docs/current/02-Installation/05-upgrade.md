---
sidebar_position: 6
description: "VarSQL 버전 올리기와 1.x 에서 2.0 으로 올릴 때 달라지는 점."
---

# 버전 올리기

올리기 전에 항상 **설치 경로를 백업** 합니다.

## Tomcat 포함 배포판

1. Tomcat 을 멈춥니다.
2. `varsql-home` 폴더를 백업합니다.
3. `apache-tomcat` 폴더만 새 배포판의 것으로 바꿉니다. `varsql-home` 은 그대로 둡니다.
4. Tomcat 을 시작합니다.

## Docker

[Docker 로 실행](./04-docker.md#새-버전으로-바꾸기)의 순서대로 이미지를 새로 받고 같은 볼륨으로 컨테이너를 다시 만듭니다.

## 1.x 에서 2.0 으로

2.0 은 실행 환경이 바뀌었습니다.

| 항목 | 1.x | 2.0 |
| --- | --- | --- |
| Java | 17 | 21 이상 |
| Tomcat | 9 | 10.1 이상 |
| 화면 주소 | `/varsql` | `/varsql/app/` |

:::caution
내장 메타 DB(H2)의 버전이 올라가서 1.x 에서 만든 `varsql.mv.db` 는 2.0 에서 바로 열리지 않습니다. 올리기 전에 설치 경로를 백업하고, 저장소 문서 [`docs/08-BOOT3-MIGRATION-LOG.md`](https://github.com/varsqlinfo/varsql/blob/master/docs/08-BOOT3-MIGRATION-LOG.md) 의 H2 이전 절차를 따르세요.
:::

코드 템플릿 문법도 바뀌었습니다. 1.x 의 handlebars 템플릿은 2.0 에서 실행되지 않으므로 [코드 템플릿](../03-feature/user/05-table-template-create.md)을 참고해 새 문법으로 옮기거나 기본값으로 되돌립니다.
