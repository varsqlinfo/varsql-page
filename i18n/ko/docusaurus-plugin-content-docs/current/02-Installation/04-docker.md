---
sidebar_position: 5
description: "Docker 로 VarSQL 실행하기: 이미지, 볼륨, 백업, 설정, 새 버전으로 바꾸기."
---

# Docker 로 실행

```bash
# 내려받기 (특정 버전은 varsql/app:<버전>)
docker pull varsql/app:latest

# 실행 (설정 · 내부 DB · 업로드 파일은 varsql-data 볼륨에 남습니다)
docker run -d --name=varsql-app -p 12312:8080 -v varsql-data:/usr/local/tomcat/resources varsql/app
```

접속: `http://localhost:12312/varsql/app/` — 처음에는 [설치 화면](/02-Installation/02-app-settings.md)이 나옵니다.

## 데이터

- 데이터는 컨테이너의 `/usr/local/tomcat/resources` 에 쌓입니다. 이름 있는 볼륨이나 호스트 폴더를 연결해야 컨테이너를 지우거나 새 버전 이미지로 바꿔도 이어서 쓸 수 있습니다.
- `-v` 를 빼면 컨테이너마다 익명 볼륨이 만들어져, 새 컨테이너에서는 설치 화면부터 다시 나옵니다.
- 로그는 `/usr/local/tomcat/logs` 에 쌓입니다. 남기려면 볼륨을 하나 더 연결합니다(`-v varsql-logs:/usr/local/tomcat/logs`).

```bash
# 호스트 폴더에 두기
docker run -d --name=varsql-app -p 12312:8080 -v /data/varsql:/usr/local/tomcat/resources varsql/app

# 백업 (컨테이너를 멈춘 뒤)
docker stop varsql-app
docker run --rm -v varsql-data:/data -v "$(pwd)":/backup alpine tar czf /backup/varsql-data.tgz -C /data .
docker start varsql-app
```

## 설정

| 환경 변수 | 기본값 | 내용 |
| --- | --- | --- |
| `JAVA_OPTS` | `-Xms512m -Xmx1024m` | 메모리 |
| `CATALINA_OPTS` | `-Dfile.encoding=UTF8 -Dcom.varsql.resource.root=/usr/local/tomcat/resources` | 설치 경로를 바꾸려면 `com.varsql.resource.root` 와 볼륨 경로를 함께 바꿉니다 |

```bash
docker run -d --name=varsql-app -p 12312:8080 -e JAVA_OPTS="-Xms1g -Xmx2g" -v varsql-data:/usr/local/tomcat/resources varsql/app
```

## 새 버전으로 바꾸기

```bash
docker pull varsql/app:latest
docker rm -f varsql-app
docker run -d --name=varsql-app -p 12312:8080 -v varsql-data:/usr/local/tomcat/resources varsql/app
```
