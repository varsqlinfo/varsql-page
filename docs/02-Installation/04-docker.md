---
sidebar_position: 5
description: "Run VarSQL with Docker: image, volumes, backup, settings and upgrading."
---

# Run with Docker

```bash
# Pull (use varsql/app:<version> for a specific version)
docker pull varsql/app:latest

# Run (settings, internal DB and uploads are kept in the varsql-data volume)
docker run -d --name=varsql-app -p 12312:8080 -v varsql-data:/usr/local/tomcat/resources varsql/app
```

Address: `http://localhost:12312/varsql/app/` — the first time, you will see the [setup screen](/02-Installation/02-app-settings.md).

## Data

- Data is stored in `/usr/local/tomcat/resources` in the container. Mount a named volume or a host folder so it survives removing the container or switching to a new image.
- Without `-v`, each container gets an anonymous volume and a new container starts from the setup screen again.
- Logs are written to `/usr/local/tomcat/logs`. Mount another volume to keep them (`-v varsql-logs:/usr/local/tomcat/logs`).

```bash
# Keep data in a host folder
docker run -d --name=varsql-app -p 12312:8080 -v /data/varsql:/usr/local/tomcat/resources varsql/app

# Back up (after stopping the container)
docker stop varsql-app
docker run --rm -v varsql-data:/data -v "$(pwd)":/backup alpine tar czf /backup/varsql-data.tgz -C /data .
docker start varsql-app
```

## Settings

| Environment variable | Default | Description |
| --- | --- | --- |
| `JAVA_OPTS` | `-Xms512m -Xmx1024m` | Memory |
| `CATALINA_OPTS` | `-Dfile.encoding=UTF8 -Dcom.varsql.resource.root=/usr/local/tomcat/resources` | To change the install path, change `com.varsql.resource.root` and the volume path together |

```bash
docker run -d --name=varsql-app -p 12312:8080 -e JAVA_OPTS="-Xms1g -Xmx2g" -v varsql-data:/usr/local/tomcat/resources varsql/app
```

## Upgrading

```bash
docker pull varsql/app:latest
docker rm -f varsql-app
docker run -d --name=varsql-app -p 12312:8080 -v varsql-data:/usr/local/tomcat/resources varsql/app
```
