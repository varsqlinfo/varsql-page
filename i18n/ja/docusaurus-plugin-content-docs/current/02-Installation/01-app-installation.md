---
sidebar_position: 2
description: "VarSQL のインストール手順: パッケージを展開し、env.bat / env.sh に Java のパスを設定し、start.bat / start.sh で起動してインストール画面を開きます。"
---

# インストールと起動

VarSQL は展開してすぐ実行できるパッケージで提供されます。Tomcat を別途インストールする必要はありません。Web サーバーは `varsql.war` の中に入っています。

[Releases](https://github.com/varsqlinfo/varsql/releases/latest) には、リリースごとに次のファイルがあります。

| ファイル | 内容 |
| --- | --- |
| `varsql-<バージョン>-<platform>-jre.zip` / `.tar.gz` | VarSQL と起動スクリプトに、Java ランタイム(Eclipse Temurin 21 JRE)を `jre` フォルダーとして同梱したもの。**Java をインストールする必要はありません。** システムごとに 1 ファイルあります |
| `varsql-<バージョン>.zip` | VarSQL と起動スクリプト。Java は含みません。Java 21 以上がすでにインストールされているシステム向け |
| `varsql-<バージョン>.war` | WAR のみ。`java -jar` で動かすか、既存の Tomcat 10.1 以上に配置するとき。Java 21 以上が必要です |
| `varsql-<バージョン>.sha256` | 上のすべてのファイルの SHA-256 チェックサム |

## 1. ダウンロードして展開

システムに Java がない、またはバージョンが古い場合は、お使いのシステム用の `-jre` ファイルを選びます。Java 21 以上がすでにインストールされていれば、サイズの小さい `varsql-<バージョン>.zip` をどのシステムでも使えます。

| システム | ファイル |
| --- | --- |
| Windows (x64) | `varsql-<バージョン>-windows-x64-jre.zip` |
| Linux (x64) | `varsql-<バージョン>-linux-x64-jre.tar.gz` |
| Linux (ARM64) | `varsql-<バージョン>-linux-aarch64-jre.tar.gz` |
| macOS (Apple シリコン) | `varsql-<バージョン>-macos-aarch64-jre.tar.gz` |
| macOS (Intel) | `varsql-<バージョン>-macos-x64-jre.tar.gz` |
| Java 21 以上がインストールされたすべてのシステム | `varsql-<バージョン>.zip` |

好きな場所に展開します。パスに空白を含まない場所をおすすめします。どのファイルも `varsql-<バージョン>` フォルダーに展開されます。以下のコマンドの `<バージョン>` はリリース番号(例: `2.8.0`)に置き換えます。

**Windows**

Releases からファイルをダウンロードして展開します(右クリック → すべて展開)。コマンドプロンプトでは次のようにします。

```bat
curl.exe -LO https://github.com/varsqlinfo/varsql/releases/download/v<バージョン>/varsql-<バージョン>-windows-x64-jre.zip
tar -xf varsql-<バージョン>-windows-x64-jre.zip
```

**Linux**

ARM64 では `linux-x64` の代わりに `linux-aarch64` を使います。`uname -m` で確認できます(`x86_64` または `aarch64`)。

```bash
curl -LO https://github.com/varsqlinfo/varsql/releases/download/v<バージョン>/varsql-<バージョン>-linux-x64-jre.tar.gz
tar xzf varsql-<バージョン>-linux-x64-jre.tar.gz
```

**macOS**

Intel Mac では `macos-aarch64` の代わりに `macos-x64` を使います。`uname -m` で確認できます(`arm64` または `x86_64`)。

```bash
curl -LO https://github.com/varsqlinfo/varsql/releases/download/v<バージョン>/varsql-<バージョン>-macos-aarch64-jre.tar.gz
tar xzf varsql-<バージョン>-macos-aarch64-jre.tar.gz
```

ブラウザーでダウンロードしたファイルで、macOS が同梱の Java の実行を拒否する場合は、ダウンロードの印を一度だけ取り除きます: `xattr -dr com.apple.quarantine varsql-<バージョン>`

**Java を含まないパッケージ(`varsql-<バージョン>.zip`)**: どのシステムでも同じです。展開し、Java 21 以上をインストールしておきます([手順 3](#java-path) を参照)。

ダウンロードしたファイルを確認するには、SHA-256 の値を `varsql-<バージョン>.sha256` にあるそのファイルの行と比べます。

```bash
# Windows
certutil -hashfile varsql-<バージョン>-windows-x64-jre.zip SHA256

# Linux
sha256sum varsql-<バージョン>-linux-x64-jre.tar.gz

# macOS
shasum -a 256 varsql-<バージョン>-macos-aarch64-jre.tar.gz
```

```
varsql-<バージョン>/
├─ app/
│  └─ varsql.war            VarSQL 本体。JDBC ドライバーの jar もこのフォルダーに置きます
├─ bin/
│  ├─ env.bat, env.sh       設定: Java のパス、インストールパス、ポート、JVM オプション
│  ├─ start.bat, start.sh   起動
│  └─ stop.bat, stop.sh     停止
├─ jre/                     Java ランタイム (-jre のファイルのみ)
├─ licenses/                同梱しているオープンソースのライセンス
├─ README.txt
├─ LICENSE.txt              Apache License 2.0
└─ THIRD-PARTY-LICENSES.txt
```

インストールパスである `varsql-home` フォルダーは、最初に起動したときに `bin` の隣に作られます。

## 2. 起動

`bin` フォルダーの起動スクリプトを実行します。

```bash
# Windows
bin\start.bat

# Linux / macOS
bin/start.sh
```

Java が見つかると、使用する Java、インストールパス、アドレスが表示されます。サーバーは 1 分ほどで準備ができます。

```
[VarSQL] java    : C:\Java\jdk-21\bin\java.exe (21.0.2)
[VarSQL] home    : C:\varsql\varsql-<バージョン>\varsql-home
[VarSQL] address : http://127.0.0.1:12345/varsql/
```

- **Windows**: そのウィンドウで VarSQL が動きます。ウィンドウは閉じずにそのままにします。`Ctrl+C` で終了すると VarSQL が停止します。
- **Linux / macOS**: `bin/start.sh` はバックグラウンドで起動してすぐ戻ります。ターミナルで直接動かすには `bin/start.sh run` を使います(停止は `Ctrl+C`)。
- Linux で `Permission denied` と表示されたら、一度だけ実行権限を付けます: `chmod +x bin/*.sh`

## 3. Java が見つからないとき: Java のパスを設定 {#java-path}

起動スクリプトは起動前に Java のバージョンを確認します。Java がないか 21 より古い場合は、次のようなメッセージを表示して止まります。

```
[VarSQL] Java was not found (PATH: java).
[VarSQL] Install Java 21 or later (or use the VarSQL package that includes a JRE), then open bin\env.bat and set its folder:
[VarSQL]     set "VARSQL_JAVA_HOME=C:\path\to\jdk-21"
```

```
[VarSQL] Java 21 or later is required, but this is Java 17.0.9 (PATH: java).
```

解決方法は 2 つあります。

- **Java を同梱したパッケージを使う**: お使いのシステム用の `-jre` ファイルをダウンロードします(手順 1)。インストールするものはありません。
- **Java 21 以上をインストールする**:

```bash
# Windows
winget install EclipseAdoptium.Temurin.21.JRE

# Ubuntu / Debian
sudo apt install openjdk-21-jre-headless

# RHEL / Rocky Linux / Fedora
sudo dnf install java-21-openjdk-headless

# macOS (Homebrew)
brew install --cask temurin@21
```

[Adoptium](https://adoptium.net/temurin/releases/?version=21) からインストーラーをダウンロードすることもできます。

インストールした Java が `PATH` の `java` でない場合は、設定ファイルをテキストエディターで開いて、Java をインストールしたフォルダーを書きます。`bin` フォルダーではなく JDK のフォルダーそのものを書きます。

**Windows — `bin\env.bat`**

```bat
rem Java 21 or later is required.
rem If the "java" on PATH is older (or missing), set the JDK/JRE folder here.
set "VARSQL_JAVA_HOME=C:\Java\jdk-21"
```

**Linux / macOS — `bin/env.sh`**

```bash
# Java 21 or later is required.
# If the "java" on PATH is older (or missing), set the JDK/JRE folder here.
VARSQL_JAVA_HOME="/usr/lib/jvm/java-21-openjdk"
```

保存して起動スクリプトをもう一度実行します。Java は `VARSQL_JAVA_HOME` → パッケージの `jre` フォルダー(`-jre` のファイル) → 環境変数 `JAVA_HOME` → `PATH` の `java` の順に探します。`VARSQL_JAVA_HOME` が空でも、残りのどれかが Java 21 以上なら設定は不要です。

## 4. その他の設定

ほかの設定も同じファイルにあります。起動する前に変更します。

| 名前 | 既定値 | 説明 |
| --- | --- | --- |
| `VARSQL_JAVA_HOME` | 空 | Java 21 以上をインストールしたフォルダー。空の場合はパッケージの `jre` フォルダー、次に `JAVA_HOME`、次に `PATH` の `java` |
| `VARSQL_HOME` | 空 | インストールパス(設定、内部 DB、アップロードファイル、ログ)。空の場合はパッケージの `varsql-home` フォルダー |
| `VARSQL_PORT` | `12345` | HTTP ポート。ほかのプログラムが使っている場合は変更します |
| `VARSQL_JAVA_OPTS` | `-Xms512m -Xmx2g` | メモリなどの JVM オプション |

```bat
rem bin\env.bat
set "VARSQL_HOME=D:\varsql-data"
set "VARSQL_PORT=18080"
```

コンテキストパス(`/varsql`)は変更できません。

## 5. ブラウザーで開く

```
http://127.0.0.1:12345/varsql/
```

`VARSQL_PORT` を変更した場合はそのポートを使います。最初は[インストール画面](/02-Installation/02-app-settings.md)が表示されます。

## 6. 停止

```bash
# Windows
bin\stop.bat

# Linux / macOS
bin/stop.sh
```

停止スクリプトは、VarSQL が内部 DB をディスクに書き込んでから終了するようにします。

```
[VarSQL] stopped.
```

:::caution
タスクマネージャー、`taskkill /F`、`kill -9` で終了しないでください。強制終了すると内部 DB のファイルが壊れることがあります。
:::

## 同梱の Java ランタイム {#bundled-jre}

`-jre` のファイルには、変更を加えていない Eclipse Temurin 21 JRE が `jre` フォルダーに入っています。この Java を使うのは VarSQL だけです。システムには何もインストールされず、`PATH` も変わりません。

- **別の Java を使う**: `VARSQL_JAVA_HOME` にそのフォルダーを書くか、`jre` フォルダーを削除します。
- **Java のセキュリティ更新**: 新しい VarSQL パッケージの `jre` フォルダーに入れ替えるか、自分で更新している Java を `VARSQL_JAVA_HOME` に指定します。
- **ライセンス**: ランタイムは VarSQL とは別のプログラムで、GNU GPL v2 + Classpath Exception に従います。`licenses/JRE-NOTICE.txt` とランタイムの `legal` フォルダーを参照してください。

## WAR のみ {#war-only}

### java -jar で実行

WAR ファイルはそのまま実行できます。

```bash
java -Dfile.encoding=UTF-8 -jar varsql-<バージョン>.war --server.port=12345 --server.servlet.context-path=/varsql
```

WAR ファイルに Java は含まれないため、Java 21 以上がインストールされている必要があります([システムごとのインストールコマンド](#java-path))。Java をインストールせずに動かすには、`java` の代わりに `-jre` パッケージの Java を使います: `varsql-<バージョン>/jre/bin/java` (Windows: `jre\bin\java.exe`、macOS: `jre/Contents/Home/bin/java`)。

- アドレス: `http://localhost:12345/varsql/`
- インストールパスの既定値はホームフォルダーの `.varsql` です。`-Dcom.varsql.resource.root=パス` で変更します。

### 既存の Tomcat に配置

Tomcat 10.1 以上の `webapps` フォルダーに `varsql.war` という名前で置き、Tomcat を起動します。Tomcat 9 以下では動作しません。

## 次へ

[初期設定](/02-Installation/02-app-settings.md)に進みます。
