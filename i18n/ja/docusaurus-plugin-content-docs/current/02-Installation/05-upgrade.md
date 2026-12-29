---
sidebar_position: 6
description: "VarSQL のバージョンアップ: パッケージのファイルの入れ替え、Docker、1.x から 2.0 への変更点。"
---

# バージョンアップ

バージョンアップの前に、必ず**インストールパス**(`varsql-home`)を**バックアップ**してください。

## 実行パッケージ

1. `bin\stop.bat`(Linux: `bin/stop.sh`)で VarSQL を停止します。
2. `varsql-home` フォルダーをバックアップします。
3. `app/varsql.war` と `bin` の `start` / `stop` スクリプトを新しいパッケージのものに入れ替えます。 `-jre` のパッケージを使っている場合は、`jre` フォルダーも入れ替えます。
4. `bin/env.bat`、`bin/env.sh`、`varsql-home`、そして `app` に置いた JDBC ドライバーの jar はそのままにします。
5. `bin\start.bat`(Linux: `bin/start.sh`)で起動します。

## Docker

[Docker で実行](/docs/Installation/docker#upgrading)の手順どおり、新しいイメージを取得し、同じボリュームでコンテナーを作り直します。

## 1.x から 2.0 へ {#from-1x}

2.0 では実行環境が変わりました。

| 項目 | 1.x | 2.0 |
| --- | --- | --- |
| Java | 17 | 21 以上 |
| Tomcat | 9、別途インストール | 不要(WAR を自分で配置する場合は 10.1 以上) |
| アドレス | `/varsql` | `/varsql/`(画面は `/varsql/app/` 以下) |

:::caution
内蔵メタ DB(H2)のバージョンが上がったため、1.x で作成した `varsql.mv.db` は 2.0 ではそのまま開けません。先にインストールパスをバックアップし、リポジトリの [`docs/08-BOOT3-MIGRATION-LOG.md`](https://github.com/varsqlinfo/varsql/blob/master/docs/08-BOOT3-MIGRATION-LOG.md)(韓国語)にある H2 の移行手順に従ってください。
:::

コードテンプレートの文法も変わりました。1.x の Handlebars テンプレートは 2.0 では動作しません。[コードテンプレート](/docs/feature/user/table-template-create)を参考に書き直すか、既定値に戻してください。
