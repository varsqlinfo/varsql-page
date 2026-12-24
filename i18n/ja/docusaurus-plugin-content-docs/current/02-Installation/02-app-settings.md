---
sidebar_position: 3
description: "VarSQL のインストール画面の手順: 表示言語、管理者アカウント、サイト設定、メタ DB と JDBC ドライバーのアップロード、サンプル DB、インストール、サーバーの再起動。"
---

# 初期設定

`http://127.0.0.1:12345/varsql/` を最初に開くと、インストール画面が表示されます。4 つのステップで、入力する項目はわずかです。

## 1. 開始

インストールパスを確認し、表示言語(한국어、English、日本語、中文)を選んで**インストール開始**を押します。インストールパスは `varsql-home` フォルダー、または `VARSQL_HOME` に書いたフォルダーです。

![インストール開始](/img/screens/setup/ja/1-start.png)

## 2. 管理者アカウント

最初にログインする管理者アカウントを作成します。

- **ID**、**名前**、**メール**
- **パスワード**: 3 文字以上で、数字と文字を両方含み、ID と異なるもの

![管理者アカウント](/img/screens/setup/ja/2-account.png)

## 3. サイト設定

| 項目 | 説明 |
| --- | --- |
| データパス | アップロードファイルを保存するパス。既定値はインストールパス |
| 文字セット | 既定は `UTF-8` |
| ファイル保管期間(日) | エクスポート / インポートファイルを保管する期間 |
| メタ DB 種類 | VarSQL 自身のデータ(ユーザー、DB 接続情報など)を保存する DB。既定は内蔵 H2 |

![サイト設定](/img/screens/setup/ja/3-site.png)

既定の内蔵 H2(一覧では **H2 (내장)** と表示)なら、ほかに準備するものはありません。**次へ**を押します。

### メタ DB を H2 以外にする

VarSQL 自身のデータを MySQL、MariaDB、Oracle、SQL Server、PostgreSQL、CUBRID、Tibero に置くことができます。空の DB(スキーマ)と、テーブル・シーケンスを作成できるアカウントを事前に用意します。

1. **メタ DB 種類**で DB を選びます。**(ドライバーなし)** と表示される種類は、サーバーにその JDBC ドライバーがまだないことを示します。
2. ドライバーの jar ファイルを選び、**ドライバーをアップロード**を押します。サーバーを再起動せずにそのままインストールを続けられます。ファイルは `varsql-home/jdbcDriver/meta` に保存されます。
3. JDBC URL、DB アカウント、パスワードを入力します。

![メタ DB と JDBC ドライバーのアップロード](/img/screens/setup/ja/3-metadb.png)

ドライバーを手動で追加する場合は、jar をパッケージの `app` フォルダー(`varsql.war` と同じ場所)に置いて VarSQL を再起動します。既存の Tomcat に配置した場合は Tomcat の `lib` フォルダーに置きます。

| 種類 | JDBC URL の例 |
| --- | --- |
| MySQL | `jdbc:mysql://localhost:3306/varsql` |
| MariaDB | `jdbc:mariadb://localhost:3306/varsql` |
| Oracle | `jdbc:oracle:thin:@localhost:1521/ORCLPDB1` |
| SQL Server | `jdbc:sqlserver://localhost:1433;databaseName=varsql;encrypt=false` |
| PostgreSQL | `jdbc:postgresql://localhost:5432/varsql` |
| CUBRID | `jdbc:cubrid:localhost:33000:varsql:::?charset=UTF-8` |
| Tibero | `jdbc:tibero:thin:@localhost:8629:tibero` |

:::caution
H2 以外のメタ DB は、実際のサーバーではまだ十分に検証されていません。本番で使う前に、テスト用のインストールで確認してください。
:::

## 4. サンプル DB

SQL をすぐ試せるサンプル DB(`testdb`)を作成するかどうかを選びます。

![サンプル DB](/img/screens/setup/ja/4-example.png)

## 5. 確認とインストール

入力内容を確認して**インストール**を押します。直したいところがあれば**修正**でそのステップに戻ります。インストールには 1〜2 分かかり、進行状況がステップごとに表示されます。

![インストール内容の確認](/img/screens/setup/ja/5-confirm.png)

## 6. サーバーを再起動

インストールが終わったら、新しい設定で動くように VarSQL を再起動します。

```bash
# Windows
bin\stop.bat
bin\start.bat

# Linux / macOS
bin/stop.sh
bin/start.sh
```

1 分ほど待ってから、インストール画面の**再起動を確認**を押すか、`http://127.0.0.1:12345/varsql/` をもう一度開きます。ログイン画面が表示されたら、管理者アカウントでログインします。

## 7. ログインしたあと

- **DB を開く**: ログイン直後は開いているデータベースがありません。上部の**データベース選択**で `testdb` を選びます。作業画面が開き、すぐに SQL を実行できます。
- **DB とユーザーの追加**: 管理者が [DB とマネージャー](/docs/feature/admin/database-and-manager)で DB を登録し、マネージャーが[ユーザー管理](/docs/feature/manager/user-management)でユーザーを承認します。
- **AI 機能**: [AI 設定](/docs/feature/admin/ai-settings)で API キーを登録します。
