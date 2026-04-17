# Pomodoro Timer Web App Implementation Plan

## フェーズ 1: UI とレイアウトの土台構築

- `templates/index.html` を作成し、UI モックに近い構造を実装
- `static/css/style.css` を作成し、見た目のベースを整える
- タイトル、ステータス、円形タイマー、ボタン、進捗カードを配置

## フェーズ 2: フロントエンドのタイマー動作

- `static/js/timer.js` にタイマー状態管理を実装
  - `idle`, `running`, `completed` などの状態
  - 1 秒ごとのカウントダウン
- `static/js/app.js` で UI 更新とボタン制御を実装
  - 時刻表示の更新
  - 円形進捗の描画
  - 開始 / リセットの挙動
- この段階ではバックエンド連携は不要

## フェーズ 3: Flask の基本構造と画面描画

- `app.py` に `create_app()` を実装
- `config.py` で設定値を分離
- `GET /` で `index.html` を返す
- Flask アプリが正常に起動することを確認

## フェーズ 4: API とデータ保存の追加

- `repositories.py` でデータ保存ロジックを抽象化
  - JSON もしくはメモリ保存で実装
- `services.py` で進捗ロジックを実装
- API エンドポイントを追加
  - `GET /api/progress`
  - `POST /api/progress`
  - `POST /api/reset`
- フロントエンドで API を呼び出し、進捗取得・保存・リセットを実装

## フェーズ 5: テストと整備

- `tests/test_app.py` で Flask API のテストを追加
- `tests/test_services.py` でビジネスロジックを検証
- `tests/test_repositories.py` でデータ保存処理を確認
- 必要に応じて `timer.js` の単体テストも検討

## フェーズ 6: 仕上げと拡張

- CSS の調整と UI のブラッシュアップ
- 休憩機能や履歴表示の追加
- SQLite など本番用ストレージへの切り替え
- ユーザー設定や UX 改善を行う

## 実装粒度の指針

- 各フェーズは 1 つの責務に集中する
- フェーズ 1〜3 は「見た目と構造」の完成
- フェーズ 4 は「状態管理と永続化」の実装
- フェーズ 5 は「品質保証とテスト」の整備
- フェーズ 6 は「拡張と改善」のフェーズ
