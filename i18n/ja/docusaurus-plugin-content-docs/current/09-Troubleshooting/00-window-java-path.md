---
sidebar_position: 1
description: "VarSQL の起動トラブルの解決: Java が見つからない、Java のバージョン、ポートの競合、ログ、1.x からのバージョンアップ。"
---

# 起動時のトラブル

## 「Java was not found」または「Java 21 or later is required」

`bin\start.bat`(Linux: `bin/start.sh`)は起動前に Java を確認し、問題があれば次のメッセージを表示して止まります。

```
[VarSQL] Java was not found (PATH: java).
[VarSQL] Java 21 or later is required, but this is Java 17.0.9 (PATH: java).
```

いちばん簡単な方法は、Java を同梱したパッケージを使うことです。Releases からお使いのシステム用の `-jre` ファイルをダウンロードします。[インストールと起動](/02-Installation/01-app-installation.md)を参照してください。インストールした Java を使う場合は次のようにします。

Java 21 以上をインストールし、設定ファイルにそのフォルダーを書きます。その Java を使うのは VarSQL だけなので、システムの Java はそのままで問題ありません。

```bat
rem Windows: bin\env.bat
set "VARSQL_JAVA_HOME=C:\Java\jdk-21"
```

```bash
# Linux / macOS: bin/env.sh
VARSQL_JAVA_HOME="/usr/lib/jvm/java-21-openjdk"
```

- `bin` フォルダーではなく JDK のフォルダーそのものを書きます。
- メッセージのかっこの中は、その Java をどこから見つけたかを示します: `VARSQL_JAVA_HOME in bin\env.bat`、`JAVA_HOME`、`PATH`。`VARSQL_JAVA_HOME` と表示される場合は、書いたフォルダーが間違っています。
- `bundled jre` は、パッケージの `jre` フォルダーにある Java です。

### 環境変数 JAVA_HOME を使う場合

`VARSQL_JAVA_HOME` が空のときは、環境変数 `JAVA_HOME` が使われます。Windows では、PC を右クリック → プロパティ → システムの詳細設定 → 環境変数 → 新規。

- 変数名: `JAVA_HOME`
- 変数値: Java 21 のインストールパス。例) `C:\Java\jdk-21`

設定したら、コマンドプロンプトを開き直してからもう一度起動します。

## 起動はするが画面が開かないとき

- **1 分ほど待つ**: 起動には 1 分ほどかかります。アドレスはスクリプトの開始時に表示されますが、画面が開くのはサーバーの準備ができてからです。
- **アドレス**: `http://127.0.0.1:12345/varsql/`。ポートは `bin/env.bat`(`bin/env.sh`)の `VARSQL_PORT` です。
- **ポートの競合**: ほかのプログラムがそのポートを使っている場合は、`VARSQL_PORT` を変更して起動し直します。
- **ログ**: `varsql-home/logs` でエラーを確認します。Linux でバックグラウンド起動したときのコンソール出力は `varsql-home/logs/console.log` にあります。

## Linux で「Permission denied」

一度だけ実行権限を付けます。

```bash
chmod +x bin/*.sh
```

## 強制終了のあと起動しないとき

タスクマネージャー、`taskkill /F`、`kill -9` で終了すると、内部 DB のファイルが壊れることがあります。必ず `bin\stop.bat`(Linux: `bin/stop.sh`)で停止し、ファイルが壊れた場合はバックアップした `varsql-home` から復元します。

## 1.x からバージョンアップしたあと起動しないとき

1.x の内蔵 DB ファイルは 2.0 ではそのまま開けません。[バージョンアップ](/02-Installation/05-upgrade.md#from-1x)を参照してください。
