// Firebase Console の「プロジェクトの設定」>「マイアプリ」から Web アプリ設定をコピーしてください。
// 下記は公開用の Firebase クライアント設定です。秘密鍵やサービスアカウント鍵は絶対に貼らないでください。
export const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_PROJECT_ID.firebaseapp.com",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_PROJECT_ID.firebasestorage.app",
  messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
  appId: "YOUR_APP_ID"
};

// 管理者（あなた）と友達の Google アカウントのメールアドレスに置き換えてください。
// firestore.rules 側にも同じメールアドレスを設定します。
export const ADMIN_EMAIL = "admin@example.com";
export const FRIEND_EMAIL = "friend@example.com";
