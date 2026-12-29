import type { ReactNode } from "react";
import clsx from "clsx";
import Link from "@docusaurus/Link";
import Head from "@docusaurus/Head";
import Layout from "@theme/Layout";
import Heading from "@theme/Heading";
import Tabs from "@theme/Tabs";
import TabItem from "@theme/TabItem";
import CodeBlock from "@theme/CodeBlock";
import ThemedImage from "@theme/ThemedImage";
import useBaseUrl from "@docusaurus/useBaseUrl";
import { translate } from "@docusaurus/Translate";
import styles from "./index.module.css";

const RELEASES_URL = "https://github.com/varsqlinfo/varsql/releases/latest";
const GITHUB_URL = "https://github.com/varsqlinfo/varsql";
const INSTALL_DOC = "/docs/Installation/app-installation";

// 문구는 영어가 기본이고, 다른 언어는 i18n/<언어>/code.json 의 같은 id 로 바꾼다
const t = (id: string, message: string): string => translate({ id, message });

type Feature = { icon: string; title: string; body: string; isNew?: boolean };

const FEATURES: Feature[] = [
  {
    icon: "⌨️",
    title: t("home.feature.editor.title", "SQL editor"),
    body: t(
      "home.feature.editor.body",
      "Monaco-based editor with dialect-aware autocomplete, formatting, multiple file tabs, #{name} / ${name} parameters and per-tab results.",
    ),
  },
  {
    icon: "✨",
    isNew: true,
    title: t("home.feature.ai.title", "AI SQL assistant"),
    body: t(
      "home.feature.ai.body",
      "Describe what you need in plain words to write, modify or fix SQL. Answers are never applied automatically — you review and apply them.",
    ),
  },
  {
    icon: "🗺️",
    isNew: true,
    title: t("home.feature.erd.title", "ERD"),
    body: t(
      "home.feature.erd.body",
      "Draw tables and relations of a schema, edit and save the diagram, compare saved versions, and download it as PNG or SVG.",
    ),
  },
  {
    icon: "🧭",
    isNew: true,
    title: t("home.feature.plan.title", "Execution plan"),
    body: t(
      "home.feature.plan.body",
      "See the plan as a tree, table or raw text. Full table scans and the most expensive step are highlighted.",
    ),
  },
  {
    icon: "📄",
    title: t("home.feature.export.title", "Export and documents"),
    body: t(
      "home.feature.export.body",
      "Table specification (Excel), DDL and table data export. Download query results as Excel, CSV, JSON or XML.",
    ),
  },
  {
    icon: "🔀",
    title: t("home.feature.compare.title", "DB compare"),
    body: t(
      "home.feature.compare.body",
      "Compare tables and other objects between two databases or schemas and download the result as HTML, Excel or PDF.",
    ),
  },
  {
    icon: "🧩",
    title: t("home.feature.template.title", "Code templates"),
    body: t(
      "home.feature.template.body",
      "Generate SQL, MyBatis statements or Java beans from a table with your own templates, right from the object menu.",
    ),
  },
  {
    icon: "🗄️",
    title: t("home.feature.multidb.title", "Multi-DB SQL execution"),
    body: t(
      "home.feature.multidb.body",
      "Run the same SQL on several databases at once and see each result side by side.",
    ),
  },
  {
    icon: "⏱️",
    title: t("home.feature.schedule.title", "Backup and scheduling"),
    body: t(
      "home.feature.schedule.body",
      "Schedule data and DDL backups, SQL tasks and data migration with cron expressions, and check the run history.",
    ),
  },
  {
    icon: "🔐",
    title: t("home.feature.access.title", "Access control and audit"),
    body: t(
      "home.feature.access.body",
      "Database accounts stay on the server. Grant databases per user or group, and review SQL logs and statistics.",
    ),
  },
];

type Showcase = { title: string; body: string; points: string[]; image: string; alt: string };

const SHOWCASES: Showcase[] = [
  {
    title: t("home.show.erd.title", "Understand a schema at a glance"),
    body: t(
      "home.show.erd.body",
      "Open the ERD of any schema you can access. Relations come from foreign keys, and can be inferred by column name for databases without them.",
    ),
    points: [
      t("home.show.erd.p1", "Edit tables, columns and relations, then save"),
      t("home.show.erd.p2", "Every save keeps a version you can compare"),
      t("home.show.erd.p3", "Download as PNG or SVG"),
    ],
    image: "/img/screens/erd.png",
    alt: t("home.show.erd.alt", "ERD of the example database"),
  },
  {
    title: t("home.show.plan.title", "Find slow queries before they ship"),
    body: t(
      "home.show.plan.body",
      "Ask for the execution plan of the selected statements. The plan is fetched only when you ask, and it is rolled back afterwards.",
    ),
    points: [
      t("home.show.plan.p1", "Estimated and actual plans"),
      t("home.show.plan.p2", "Full table scan warnings"),
      t("home.show.plan.p3", "Tree, table and raw views"),
    ],
    image: "/img/screens/execution-plan.png",
    alt: t("home.show.plan.alt", "Execution plan tab showing a full table scan"),
  },
  {
    title: t("home.show.stats.title", "Know who ran what"),
    body: t(
      "home.show.stats.body",
      "Managers see SQL runs per day, by command type and by user, and can open the log of each statement or cancel one that is still running.",
    ),
    points: [
      t("home.show.stats.p1", "SQL statistics and logs per database"),
      t("home.show.stats.p2", "Approve or block users and databases"),
      t("home.show.stats.p3", "Glossary, boards and Q&A for the team"),
    ],
    image: "/img/screens/sql-stats.png",
    alt: t("home.show.stats.alt", "SQL statistics charts"),
  },
];

type Role = { name: string; summary: string; items: string[] };

const ROLES: Role[] = [
  {
    name: t("home.role.user.name", "User"),
    summary: t("home.role.user.summary", "Works with the databases they were granted."),
    items: [
      t("home.role.user.i1", "Run, format and save SQL"),
      t("home.role.user.i2", "AI SQL assistant, ERD, execution plan"),
      t("home.role.user.i3", "Export specifications, DDL and data"),
      t("home.role.user.i4", "Glossary, SQL history, boards and notes"),
    ],
  },
  {
    name: t("home.role.manager.name", "Manager"),
    summary: t("home.role.manager.summary", "Looks after users and the databases assigned to them."),
    items: [
      t("home.role.manager.i1", "Approve users, manage DB groups"),
      t("home.role.manager.i2", "SQL statistics, logs and running SQL"),
      t("home.role.manager.i3", "DB compare, glossary, boards, Q&A"),
      t("home.role.manager.i4", "Backups, SQL tasks, data migration"),
    ],
  },
  {
    name: t("home.role.admin.name", "Administrator"),
    summary: t("home.role.admin.summary", "Owns connections and the system itself."),
    items: [
      t("home.role.admin.i1", "Database connections and pools"),
      t("home.role.admin.i2", "JDBC drivers"),
      t("home.role.admin.i3", "Managers and their databases"),
      t("home.role.admin.i4", "AI providers and models, error logs"),
    ],
  },
];

const DATABASES = [
  "H2", "MySQL", "MariaDB", "Oracle", "SQL Server", "PostgreSQL", "CUBRID", "Tibero",
  "DB2", "Sybase", "Derby", "HSQLDB", "SQLite", "Firebird", "ClickHouse", "Altibase",
];

const DOCKER_CODE = `docker pull varsql/app:latest
docker run -d --name=varsql-app -p 12312:8080 \\
  -v varsql-data:/usr/local/tomcat/resources varsql/app

# http://localhost:12312/varsql/app/`;

// Java 런타임이 들어 있는 배포판(-jre). 시스템마다 파일이 다르다
const WINDOWS_CODE = `:: Java is included (jre folder). Nothing else to install
curl.exe -LO https://github.com/varsqlinfo/varsql/releases/download/v<version>/varsql-<version>-windows-x64-jre.zip
tar -xf varsql-<version>-windows-x64-jre.zip
cd varsql-<version>
bin\\start.bat

:: http://127.0.0.1:12345/varsql/   (stop: bin\\stop.bat)`;

const LINUX_CODE = `# Java is included (jre folder). On ARM64 use linux-aarch64
curl -LO https://github.com/varsqlinfo/varsql/releases/download/v<version>/varsql-<version>-linux-x64-jre.tar.gz
tar xzf varsql-<version>-linux-x64-jre.tar.gz
cd varsql-<version>
bin/start.sh

# http://127.0.0.1:12345/varsql/   (stop: bin/stop.sh)`;

const MACOS_CODE = `# Java is included (jre folder). On an Intel Mac use macos-x64
curl -LO https://github.com/varsqlinfo/varsql/releases/download/v<version>/varsql-<version>-macos-aarch64-jre.tar.gz
tar xzf varsql-<version>-macos-aarch64-jre.tar.gz
cd varsql-<version>
bin/start.sh

# http://127.0.0.1:12345/varsql/   (stop: bin/stop.sh)`;

// Java 가 없는 배포판: 설치된 Java 21 이상을 쓴다
const PACKAGE_CODE = `# For any system that already has Java 21 or later
# 1. Download varsql-<version>.zip from Releases and unzip it
# 2. If "java" on PATH is older, set VARSQL_JAVA_HOME in bin/env.sh or bin\\env.bat
bin/start.sh      # Windows: bin\\start.bat

# http://127.0.0.1:12345/varsql/
bin/stop.sh       # Windows: bin\\stop.bat`;

const WAR_CODE = `# Java 21 or later is required. Download varsql-<version>.war from Releases
java -Dfile.encoding=UTF-8 -jar varsql-<version>.war \\
  --server.port=12345 --server.servlet.context-path=/varsql

# http://localhost:12345/varsql/
# Or copy it to the webapps folder of Tomcat 10.1+ as varsql.war`;

function Hero(): ReactNode {
  return (
    <header className={styles.hero}>
      <div className={clsx("container", styles.heroInner)}>
        <Link className={styles.badge} to={RELEASES_URL}>
          <span className={styles.badgeTag}>2.0</span>
          {t("home.hero.badge", "New UI, AI SQL assistant, ERD and execution plan")}
        </Link>
        <Heading as="h1" className={styles.heroTitle}>
          {t("home.hero.title", "The web SQL tool for your whole team")}
        </Heading>
        <p className={styles.heroLead}>
          {t(
            "home.hero.lead",
            "VarSQL lets developers and DBAs work with databases from a browser, with no client to install. Connections are managed in one place, so access stays under control.",
          )}
        </p>
        <div className={styles.heroButtons}>
          <Link className="button button--primary button--lg" to={INSTALL_DOC}>
            {t("home.hero.start", "Get started")}
          </Link>
          <Link className="button button--secondary button--lg" to={RELEASES_URL}>
            {t("home.hero.download", "Download")}
          </Link>
          <Link className={clsx("button button--link button--lg", styles.heroLink)} to={GITHUB_URL}>
            GitHub →
          </Link>
        </div>
        <p className={styles.heroMeta}>
          {t("home.hero.meta", "Open source · Apache License 2.0 · Java included · Docker image")}
        </p>
      </div>
      <div className={clsx("container", styles.heroShot)}>
        <ThemedImage
          className={styles.shot}
          alt={t("home.hero.shotAlt", "VarSQL SQL workspace: object list, SQL editor and result grid")}
          width={1440}
          height={900}
          sources={{
            light: useBaseUrl("/img/screens/workspace-light.png"),
            dark: useBaseUrl("/img/screens/workspace-dark.png"),
          }}
        />
      </div>
    </header>
  );
}

function DatabaseStrip(): ReactNode {
  return (
    <section className={styles.dbStrip}>
      <div className="container">
        <p className={styles.dbLabel}>{t("home.db.label", "Works with")}</p>
        <ul className={styles.dbList}>
          {DATABASES.map((name) => (
            <li key={name}>{name}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Features(): ReactNode {
  return (
    <section className={styles.section}>
      <div className="container">
        <Heading as="h2" className={styles.sectionTitle}>
          {t("home.features.title", "Everything you do with a database, in the browser")}
        </Heading>
        <p className={styles.sectionLead}>
          {t(
            "home.features.lead",
            "From a quick query to schema documents and scheduled backups.",
          )}
        </p>
        <div className={styles.featureGrid}>
          {FEATURES.map((feature) => (
            <article key={feature.title} className={styles.featureCard}>
              <span className={styles.featureIcon} aria-hidden="true">
                {feature.icon}
              </span>
              <Heading as="h3" className={styles.featureTitle}>
                {feature.title}
                {feature.isNew && <span className={styles.newTag}>{t("home.features.new", "New")}</span>}
              </Heading>
              <p>{feature.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Showcases(): ReactNode {
  return (
    <section className={clsx(styles.section, styles.sectionAlt)}>
      <div className="container">
        {SHOWCASES.map((item, index) => (
          <div key={item.title} className={clsx(styles.showRow, index % 2 === 1 && styles.showRowReverse)}>
            <div className={styles.showText}>
              <Heading as="h2" className={styles.showTitle}>
                {item.title}
              </Heading>
              <p>{item.body}</p>
              <ul className={styles.checkList}>
                {item.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </div>
            <div className={styles.showImage}>
              <img className={styles.shot} src={useBaseUrl(item.image)} alt={item.alt} width={1440} height={900} loading="lazy" />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function Roles(): ReactNode {
  return (
    <section className={styles.section}>
      <div className="container">
        <Heading as="h2" className={styles.sectionTitle}>
          {t("home.roles.title", "One tool, three roles")}
        </Heading>
        <p className={styles.sectionLead}>
          {t("home.roles.lead", "Each person sees only the screens and databases their role allows.")}
        </p>
        <div className={styles.roleGrid}>
          {ROLES.map((role) => (
            <article key={role.name} className={styles.roleCard}>
              <Heading as="h3">{role.name}</Heading>
              <p className={styles.roleSummary}>{role.summary}</p>
              <ul className={styles.checkList}>
                {role.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function QuickStart(): ReactNode {
  return (
    <section className={clsx(styles.section, styles.sectionAlt)}>
      <div className={clsx("container", styles.quickStart)}>
        <div className={styles.quickText}>
          <Heading as="h2" className={styles.showTitle}>
            {t("home.start.title", "Up and running in minutes")}
          </Heading>
          <p>
            {t(
              "home.start.body",
              "Start the server, open the address in a browser and follow the setup screen: administrator account, site settings and an optional example database.",
            )}
          </p>
          <p>
            {t(
              "home.start.java",
              "The Windows, Linux and macOS packages include Java, so there is nothing else to install. If Java 21 or later is already installed, use the ZIP without Java or the WAR.",
            )}
          </p>
          <Link className="button button--primary" to={INSTALL_DOC}>
            {t("home.start.guide", "Read the installation guide")}
          </Link>
        </div>
        <div className={styles.quickCode}>
          <Tabs groupId="install-kind">
            <TabItem value="docker" label="Docker" default>
              <CodeBlock language="bash">{DOCKER_CODE}</CodeBlock>
            </TabItem>
            <TabItem value="windows" label="Windows">
              <CodeBlock language="bat">{WINDOWS_CODE}</CodeBlock>
            </TabItem>
            <TabItem value="linux" label="Linux">
              <CodeBlock language="bash">{LINUX_CODE}</CodeBlock>
            </TabItem>
            <TabItem value="macos" label="macOS">
              <CodeBlock language="bash">{MACOS_CODE}</CodeBlock>
            </TabItem>
            <TabItem value="package" label={t("home.start.tab.zip", "ZIP (your Java)")}>
              <CodeBlock language="bash">{PACKAGE_CODE}</CodeBlock>
            </TabItem>
            <TabItem value="war" label="WAR">
              <CodeBlock language="bash">{WAR_CODE}</CodeBlock>
            </TabItem>
          </Tabs>
        </div>
      </div>
    </section>
  );
}

function Closing(): ReactNode {
  return (
    <section className={styles.closing}>
      <div className="container">
        <Heading as="h2" className={styles.closingTitle}>
          {t("home.closing.title", "Try VarSQL with the example database")}
        </Heading>
        <p className={styles.closingLead}>
          {t("home.closing.lead", "It is free and open source. Issues and pull requests are welcome.")}
        </p>
        <div className={styles.heroButtons}>
          <Link className="button button--primary button--lg" to={RELEASES_URL}>
            {t("home.closing.download", "Download the latest release")}
          </Link>
          <Link className="button button--secondary button--lg" to="/docs/intro">
            {t("home.closing.docs", "Read the docs")}
          </Link>
        </div>
      </div>
    </section>
  );
}

// 검색엔진용 구조화 데이터(schema.org SoftwareApplication)
function structuredData(description: string): object {
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "VarSQL",
    description,
    url: "https://varsql.com/",
    applicationCategory: "DeveloperApplication",
    applicationSubCategory: "Database tool",
    operatingSystem: "Windows, Linux, macOS, Docker",
    softwareRequirements: "Java 21",
    license: "https://www.apache.org/licenses/LICENSE-2.0",
    isAccessibleForFree: true,
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    downloadUrl: "https://github.com/varsqlinfo/varsql/releases/latest",
    codeRepository: GITHUB_URL,
    screenshot: "https://varsql.com/img/screens/workspace-light.png",
    image: "https://varsql.com/img/screens/workspace-light.png",
    featureList: FEATURES.map((feature) => feature.title).join(", "),
    inLanguage: ["en", "ko", "zh", "ja", "hi"],
  };
}

export default function Home(): ReactNode {
  const description = t(
    "home.meta.description",
    "VarSQL is an open source web SQL tool: SQL editor, AI SQL assistant, ERD, execution plan, export, DB compare and access control in the browser.",
  );
  return (
    <Layout title={t("home.meta.title", "Open source web SQL tool")} description={description}>
      <Head>
        <script type="application/ld+json">{JSON.stringify(structuredData(description))}</script>
      </Head>
      <Hero />
      <main>
        <DatabaseStrip />
        <Features />
        <Showcases />
        <Roles />
        <QuickStart />
        <Closing />
      </main>
    </Layout>
  );
}
