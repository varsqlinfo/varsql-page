---
sidebar_position: 1
description: "VarSQL インストール前の準備: Java 21 と、実行パッケージ / WAR / Docker のどれで動かすかの選び方。"
---

# 準備

## Java 21 以上

VarSQL 2.0 は Java 21 以上で動作します。Docker で動かす場合は Java を別途インストールする必要はありません。

バージョンの確認:

```bash
java -version
```

システムの Java を変更する必要はありません。`PATH` の `java` が古い場合は、`bin/env.bat`(Linux: `bin/env.sh`)に Java 21 をインストールしたフォルダーを書けば、VarSQL だけがその Java を使います。[インストールと起動](/02-Installation/01-app-installation.md#java-path)を参照してください。

## 実行方法を選ぶ

| 方法 | 必要なもの | 案内 |
| --- | --- | --- |
| 実行パッケージ(推奨) | Java 21 | [インストールと起動](/02-Installation/01-app-installation.md) |
| WAR のみ | Java 21、(任意) Tomcat 10.1 以上 | [インストールと起動](/02-Installation/01-app-installation.md#war-only) |
| Docker | Docker | [Docker で実行](/docs/Installation/docker) |

実行パッケージに Tomcat は必要ありません。Web サーバーは `varsql.war` の中に入っています。

## 保存場所

設定、内部 DB、アップロード・エクスポートしたファイル、ログはすべて**インストールパス**(`varsql-home`)の 1 か所に保存されます。バージョンアップのときにこのフォルダーを残せばデータはそのまま残るので、削除されない場所に置き、定期的にバックアップしてください。
