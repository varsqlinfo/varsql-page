---
sidebar_position: 1
description: "VarSQL 의 기능을 사용자, 매니저, 관리자 역할별로 정리했습니다."
---

# 기능 요약

VarSQL 은 권한에 따라 세 가지 화면을 제공합니다. 오른쪽 위 사용자 이름을 누르면 갈 수 있는 화면이 나옵니다.

## 사용자

SQL 작업 화면은 DB 마다 탭으로 열리고, 객체 / 메타 정보 / SQL / 결과 패널로 구성됩니다. 패널 위치와 크기는 끌어서 바꾸고 저장할 수 있습니다.

- [SQL 편집기](/03-feature/user/10-sql-editor.md): 실행, 포맷, 자동완성, 파일 탭, 파라미터(`#{a}`, `${b}`), 결과 내려받기
- [AI SQL 도우미](/03-feature/user/11-ai-sql-assistant.md): 말로 SQL 만들기 / 고치기 / 오류 수정
- [ERD](/03-feature/user/12-erd.md): 보기, 수정, 저장, 이력 비교, 이미지 내려받기
- [실행계획](/03-feature/user/13-execution-plan.md)
- [테이블 명세서 내보내기](/03-feature/user/01-table-spec-export.md)
- [DDL 내보내기](/03-feature/user/04-table-ddl-export.md)
- [테이블 데이터 내보내기](/03-feature/user/06-table-data-export.md)
- [테이블 DDL 변환](/03-feature/user/02-table-ddl-converter.md): 다른 DB 용 DDL 만들기
- [테이블 컬럼 조회](/03-feature/user/03-table-all-column-search.md)
- [코드 템플릿](/03-feature/user/05-table-template-create.md): 테이블로 SQL, MyBatis, Java bean 만들기
- [멀티 DB SQL 실행](/03-feature/user/14-multi-db-sql.md)
- SQL / JSON / XML 파일 가져오기, Text Diff
- 용어집, SQL 이력, DB 별 게시판
- 사용자 간 쪽지(SQL 보내기), Q&A

## 매니저

- [사용자와 DB 그룹](/03-feature/manager/02-user-management.md): 가입 승인, 차단, DB 그룹
- [SQL 통계와 로그](/03-feature/manager/03-sql-stats-log.md): 통계, 로그, 실행 중인 SQL 취소
- [DB 비교](/03-feature/manager/01-db-diff.md)
- [백업과 예약 작업](/03-feature/manager/04-backup-task.md): 데이터 / DDL 백업, SQL 작업, 데이터 이관
- 용어집, 게시판, Q&A 관리

## 관리자

- [Database 와 매니저 관리](/03-feature/admin/01-database-and-manager.md): 접속 정보, 커넥션 풀, JDBC 드라이버, 매니저
- [AI 설정](/03-feature/admin/02-ai-settings.md): AI Provider 와 모델
- 오류 로그, 환경정보
