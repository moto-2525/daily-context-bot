# daily-context-bot

## 概要
**daily-context-bot** は、Google Apps Script を使って  
「今日の予定」と「今日やること」を毎朝メールで受け取れるようにする  
シンプルな自動通知スクリプトです。

- 今日の Google カレンダー予定
- 未完了の Google Tasks

をまとめて Gmail に送信します。

---

## 機能
- 当日の Google カレンダー予定を取得（開始時刻〜終了時刻＋タイトル）
- 未完了の Google Tasks を一覧で取得
- 上記内容を 1 通のメールとして送信

---

## 動作イメージ
毎朝、以下のようなメールが届きます。

▪️今日の予定：
09:00 - 10:00 : 定例ミーティング
13:00 - 14:00 : 作業時間

▪️今日のタスク：
・資料作成
・コードレビュー

---

## 使用技術
- Google Apps Script（V8 Runtime）
- Google Calendar API
- Google Tasks API
- GmailApp

---

## セットアップ手順
1. Google Apps Script プロジェクトを作成
2. 本リポジトリのコードを貼り付け
3. **Advanced Google Services** で以下を有効化
   - Google Calendar API
   - Google Tasks API
4. Apps Script エディタでトリガーを設定  
   （時間主導型トリガーで毎朝実行）

---

## ファイル構成

```
.
├── sendDailyScheduleEmail.gs   # メインスクリプト
└── appsscript.json             # Apps Script 設定ファイル
```

---

## 補足
- メール送信先は `Session.getActiveUser().getEmail()` を使用しています
- 個人利用・学習用途を想定したシンプルな構成です
