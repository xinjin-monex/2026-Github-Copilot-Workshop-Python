# Pomodoro Timer Web App Architecture

## 目的
このドキュメントは、Flask と HTML/CSS/JavaScript を使ってポモドーロタイマー Web アプリを構築する際のアーキテクチャ案をまとめたものです。UI モックに沿って、分担とテストしやすさを意識した設計を提案します。

## 1. 全体構成

- バックエンド: Flask
  - 画面レンダリング
  - API 提供
  - 進捗データ保存
- フロントエンド: HTML/CSS/JavaScript
  - UI 描画
  - タイマー制御
  - API 連携

## 2. 推奨ディレクトリ構成

```
1.pomodoro/
  app.py
  config.py
  services.py
  repositories.py
  models.py
  templates/
    index.html
  static/
    css/
      style.css
    js/
      app.js
      timer.js
  tests/
    test_app.py
    test_services.py
    test_repositories.py
```

## 3. バックエンド設計

### 3.1 Flask アプリ構造

- `app.py`
  - `create_app()` を定義し、Flask インスタンスを返す
  - `config.py` の設定を読み込む
  - ルートと API エンドポイントを登録する
- `services.py`
  - 進捗集計や更新などのビジネスロジックを担当
- `repositories.py`
  - データ保存/読み込みロジックを担当
  - SQLite もしくは JSON を扱う実装を分離
- `models.py`
  - 進捗データの型定義やヘルパーを定義

### 3.2 API 例

- `GET /api/progress`
  - 今日の完了数、集中時間などを返す
- `POST /api/progress`
  - 1 セッション完了を受け取りデータを保存する
- `POST /api/reset`
  - 今日の進捗をリセットする

### 3.3 データ保存

- 日付ごとに `completed_sessions`, `focus_minutes` を保持
- 最初は `JSON` で実装しても十分
- 将来的に `SQLite` を使う場合も、`repositories.py` を差し替えるだけで済む

## 4. フロントエンド設計

### 4.1 HTML

- `templates/index.html`
  - UI モックに合わせた構成
  - タイトル、状態、円形タイマー表示、開始/リセットボタン、今日の進捗表示

### 4.2 CSS

- `static/css/style.css`
  - モックに合わせた色・角丸・影付きカードスタイル
  - 円形タイマーは CSS と SVG もしくは canvas で表現

### 4.3 JavaScript

- `static/js/app.js`
  - ページ読み込み時に `GET /api/progress` を呼び出す
  - ボタン操作を受け取り、UI 更新と API 呼び出しを行う
- `static/js/timer.js`
  - タイマーの状態遷移とカウントダウン処理を担当
  - `idle`, `running`, `paused`, `completed` などの状態を管理
  - 経過時間と表示文字列の生成を行う
  - DOM 操作は `app.js` に委譲し、ロジックは独立させる

## 5. テストしやすさの考慮

### 5.1 Flask 側

- `create_app()` でテストクライアントを利用しやすくする
- ルート関数は入力検証とサービス呼び出しだけにする
- データアクセスは `repositories.py` に集約し、テスト時はモックに置き換え可能にする
- 設定値は `config.py` にまとめ、テスト環境用設定を差し替えられるようにする

### 5.2 ビジネスロジック

- `services.py` に集計・保存・リセットのロジックを集約
- 日付切り替えや今日の集計処理を単体テスト対象にする

### 5.3 フロントエンド

- タイマー制御を `timer.js` に分離し、純粋関数に近い設計にする
- DOM 依存のコードは最小化し、UI 描画と状態遷移を切り離す
- JS 単体テストを導入する場合は `timer.js` のロジックだけを対象にできる

## 6. 実装フェーズ提案

1. HTML/CSS で UI モックを再現する
2. Flask で `index.html` を表示するシンプルなアプリを構築する
3. JavaScript でタイマーを動かし、画面表示を更新する
4. Flask API を実装し、進捗データの取得・保存を追加する
5. `tests/` を作成し、バックエンドとロジックをテストする

## 7. 追加拡張イメージ

- `short break` / `long break` の切り替え機能
- セッション履歴の表示
- 日別・週別の集計グラフ
- ユーザー設定（作業時間・休憩時間の変更）
- 認証付きのマルチユーザー対応
