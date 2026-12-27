# STOP PACHINKO（二人用・Googleログイン版）

スマホ2台から同じ記録を共有するWebアプリです。Firebase Authentication（Googleログイン）と Cloud Firestore を使います。

## できること

- Googleアカウントでログイン（登録した2つのメールアドレスのみ）
- 二人ともお互いの記録を閲覧
- 毎日の「行きたい気持ち」4段階スタンプ
- 「行かなかった／行った」の記録
- 行った日は投資額・回収額を入力し、収支を自動計算
- 月間・累計収支、連続非遊技日数、カレンダー、履歴
- メンバーは自分の記録のみ編集、管理者は二人分を編集・削除可能（削除UIは未実装）
- Firestoreルールで、登録した2アカウント以外の読み書きを拒否

> 注意：このZIPはアプリのソース一式です。Firebaseプロジェクトを作成し、設定値を入れて公開するまでは、二人で共有できる公開サイトにはなりません。Firebaseの秘密鍵・サービスアカウント鍵は不要です。Firebase Web設定の apiKey はクライアント用設定であり、データ保護はFirestoreセキュリティルールで行います。

---

## 1. Firebaseプロジェクトを作る

1. https://console.firebase.google.com/ を開き、Googleアカウントでログイン。
2. 「プロジェクトを追加」から `stop-pachinko` などのプロジェクトを作成。
3. プロジェクト概要の歯車 →「プロジェクトの設定」→「マイアプリ」→ Web（</>）を追加。
4. 表示された `firebaseConfig` の値をコピーしておく。

## 2. Googleログインを有効にする

1. Firebaseコンソールの「Authentication」→「始める」。
2. 「ログイン方法」から Google を有効にして保存。
3. 「Authentication」→「設定」→「承認済みドメイン」に、公開後の `プロジェクトID.web.app` があることを確認（なければ追加）。

## 3. Firestoreを作る

1. Firebaseコンソールの「Firestore Database」→「データベースを作成」。
2. 本番モードで作成し、ロケーションを選択。
3. 初期データは不要です。

## 4. 二人のGoogleメールアドレスを設定

### A. `public/config.js`

- `YOUR_API_KEY` など6項目を Firebase の Web アプリ設定で置き換える。
- `admin@example.com` をあなたのGoogleメールアドレスに置き換える。
- `friend@example.com` を友達のGoogleメールアドレスに置き換える。

### B. `firestore.rules`

同じ2か所を、同じメールアドレスに置き換える。

```js
request.auth.token.email == 'admin@example.com'
request.auth.token.email == 'friend@example.com'
```

**config.js と firestore.rules のメールアドレスが完全一致していることを確認してください。** メールアドレスは小文字で入力してください。

## 5. 公開する（Firebase Hosting）

PCまたは Google Cloud Shell で、ZIPを展開したフォルダを開いて実行します。

```bash
npm install -g firebase-tools
firebase login
firebase use --add
firebase deploy --only hosting,firestore:rules
```

- `firebase use --add` で、手順1で作ったFirebaseプロジェクトを選択。
- デプロイが終わると `https://プロジェクトID.web.app` のURLが表示されます。
- そのURLを二人のスマホで開けば使えます。

Firebase公式の Hosting 手順： https://firebase.google.com/docs/hosting/quickstart

## 6. 使い始める

1. あなたが管理者メールアドレスでログイン。
2. 友達が友達のメールアドレスでログイン。
3. 友達が初回ログインすると、管理画面に友達のプロフィールが表示されます。
4. 以後、どちらのスマホから記録しても同じデータに反映されます。

## 権限

- 登録済み2アカウント：二人の記録を閲覧可能。
- 友達：自分の記録のみ作成・編集可能。
- 管理者：二人の記録を作成・編集可能。
- 未登録アカウント：データの読み書き不可。
- Firestoreルールはクライアント画面とは別にサーバー側でアクセスを制御します。

## 記録の考え方

- 投資額：その日に使った総額
- 回収額：その日に換金・精算した総額
- 収支：回収額 − 投資額
- 「行かなかった」は投資・回収とも0円で記録
- 1人につき1日1件。後から編集できます。
- 連続非遊技日数は、今日の記録がなければ昨日から数えます。今日の記録が「行った」の場合は0日になります。

## 大切な注意

- 記録は二人のGoogleアカウント間で共有されます。友達にも金額が見える設定です。
- Firebaseプロジェクトのオーナーはあなたが管理し、Googleアカウントのパスワードや秘密鍵を他人に共有しないでください。
- Firebaseの利用量・料金条件は公式ページで確認してください。少人数でも利用状況を定期的に確認しましょう。
- このアプリは記録・振り返りの補助です。依存症治療や専門相談の代わりではありません。
