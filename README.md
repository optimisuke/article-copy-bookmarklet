# 📋 記事本文コピー ブックマークレット

開いているWebページの記事本文を自動的に検出し、クリップボードにコピーするシンプルなブックマークレットです。

## ✨ 特徴

- **シンプル**: ワンクリックで記事本文をコピー
- **自動検出**: 記事本文を自動的に識別（広告やナビゲーションを除外）
- **ローカル動作**: インターネット接続不要、完全にブラウザ内で動作
- **軽量**: インストール不要、ブックマークとして保存するだけ
- **視覚的フィードバック**: コピー成功時に通知を表示

## 🚀 インストール方法

> **💡 ヒント**: ブックマークレット（`javascript:`で始まるURL）には直接faviconを設定できません。ブックマークの名前を「📋 記事本文をコピー」のように絵文字付きにすることで、視覚的に識別しやすくなります。

### 方法1: ドラッグ&ドロップ（推奨）

1. `bookmarklet.html` をブラウザで開く
2. 表示されている「📋 記事本文をコピー」リンクをブックマークバーにドラッグ&ドロップ

### 方法2: 手動インストール

1. ブックマークバーを右クリック → 「ページを追加」を選択
2. 名前: `📋 記事本文をコピー`（絵文字を含めると識別しやすい）
3. URL: 以下のコードをコピーして貼り付け

```javascript
javascript: (function () {
  const findMainContent = () => {
    const selectors = [
      "article",
      "main",
      '[role="main"]',
      ".article",
      ".post-content",
      ".entry-content",
      ".content",
      ".main-content",
      "#content",
      "#main",
    ];
    for (const selector of selectors) {
      const el = document.querySelector(selector);
      if (el && el.innerText.trim().length > 100) {
        return el;
      }
    }
    return document.body;
  };
  const copyToClipboard = async (text) => {
    try {
      await navigator.clipboard.writeText(text);
      showNotification("✅ 記事本文をコピーしました！");
      return true;
    } catch (err) {
      const textarea = document.createElement("textarea");
      textarea.value = text;
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      const success = document.execCommand("copy");
      document.body.removeChild(textarea);
      if (success) {
        showNotification("✅ 記事本文をコピーしました！");
      } else {
        showNotification("❌ コピーに失敗しました", true);
      }
      return success;
    }
  };
  const showNotification = (message, isError = false) => {
    const notification = document.createElement("div");
    notification.textContent = message;
    notification.style.cssText = `position:fixed;top:20px;right:20px;background:${isError ? "#f44336" : "#4CAF50"};color:white;padding:15px 25px;border-radius:5px;box-shadow:0 4px 6px rgba(0,0,0,0.1);z-index:999999;font-family:sans-serif;font-size:16px;animation:slideIn 0.3s ease-out;`;
    const style = document.createElement("style");
    style.textContent =
      "@keyframes slideIn{from{transform:translateX(400px);opacity:0;}to{transform:translateX(0);opacity:1;}}";
    document.head.appendChild(style);
    document.body.appendChild(notification);
    setTimeout(() => {
      notification.style.transition = "opacity 0.3s ease-out";
      notification.style.opacity = "0";
      setTimeout(() => {
        document.body.removeChild(notification);
        document.head.removeChild(style);
      }, 300);
    }, 3000);
  };
  const main = async () => {
    const contentElement = findMainContent();
    const text = contentElement.innerText.trim();
    if (text) {
      await copyToClipboard(text);
    } else {
      showNotification("❌ 本文が見つかりませんでした", true);
    }
  };
  main();
})();
```

## 📖 使い方

1. 記事を読んでいるページで、ブックマークバーの「記事本文をコピー」をクリック
2. 画面右上に「✅ 記事本文をコピーしました！」と表示される
3. クリップボードに本文がコピーされているので、好きな場所に貼り付け（Ctrl+V / ⌘+V）

## 🔍 対応サイト

ほとんどのニュースサイト、ブログ、記事サイトで動作します：

- ニュースサイト（朝日新聞、読売新聞、NHKなど）
- ブログ（note、はてなブログ、Mediumなど）
- 技術記事（Qiita、Zennなど）
- Wikipedia
- その他、一般的なWebページ

## ⚙️ 仕組み

### 記事本文の検出

以下の優先順位で記事本文を検索します：

1. `<article>` タグ
2. `<main>` タグ
3. `role="main"` 属性を持つ要素
4. 一般的なクラス名（`.article`, `.post-content`, `.entry-content` など）
5. フォールバック: ページ全体（`<body>`）

### クリップボードへのコピー

- 最新のブラウザ: `navigator.clipboard.writeText()` API を使用
- 古いブラウザ: `document.execCommand('copy')` にフォールバック

### 通知表示

- 画面右上に3秒間、成功/失敗メッセージを表示
- アニメーション付きでスムーズに表示・非表示

## 🛠️ 技術スタック

- **純粋なJavaScript**: 外部ライブラリ不要
- **Clipboard API**: モダンなクリップボード操作
- **DOM API**: 記事本文の検出と抽出
- **CSS Animations**: 通知のアニメーション

## 📝 ソースコード（整形版）

ブックマークレットは1行にまとめる必要がありますが、読みやすいように整形したコードは以下の通りです：

```javascript
(function () {
  // 記事本文を検出する関数
  const findMainContent = () => {
    const selectors = [
      "article",
      "main",
      '[role="main"]',
      ".article",
      ".post-content",
      ".entry-content",
      ".content",
      ".main-content",
      "#content",
      "#main",
    ];

    for (const selector of selectors) {
      const el = document.querySelector(selector);
      if (el && el.innerText.trim().length > 100) {
        return el;
      }
    }

    return document.body;
  };

  // クリップボードにコピーする関数
  const copyToClipboard = async (text) => {
    try {
      // モダンなClipboard APIを使用
      await navigator.clipboard.writeText(text);
      showNotification("✅ 記事本文をコピーしました！");
      return true;
    } catch (err) {
      // フォールバック: 古いブラウザ対応
      const textarea = document.createElement("textarea");
      textarea.value = text;
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      const success = document.execCommand("copy");
      document.body.removeChild(textarea);

      if (success) {
        showNotification("✅ 記事本文をコピーしました！");
      } else {
        showNotification("❌ コピーに失敗しました", true);
      }
      return success;
    }
  };

  // 通知を表示する関数
  const showNotification = (message, isError = false) => {
    const notification = document.createElement("div");
    notification.textContent = message;
    notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: ${isError ? "#f44336" : "#4CAF50"};
            color: white;
            padding: 15px 25px;
            border-radius: 5px;
            box-shadow: 0 4px 6px rgba(0,0,0,0.1);
            z-index: 999999;
            font-family: sans-serif;
            font-size: 16px;
            animation: slideIn 0.3s ease-out;
        `;

    const style = document.createElement("style");
    style.textContent = `
            @keyframes slideIn {
                from {
                    transform: translateX(400px);
                    opacity: 0;
                }
                to {
                    transform: translateX(0);
                    opacity: 1;
                }
            }
        `;

    document.head.appendChild(style);
    document.body.appendChild(notification);

    setTimeout(() => {
      notification.style.transition = "opacity 0.3s ease-out";
      notification.style.opacity = "0";
      setTimeout(() => {
        document.body.removeChild(notification);
        document.head.removeChild(style);
      }, 300);
    }, 3000);
  };

  // メイン処理
  const main = async () => {
    const contentElement = findMainContent();
    const text = contentElement.innerText.trim();

    if (text) {
      await copyToClipboard(text);
    } else {
      showNotification("❌ 本文が見つかりませんでした", true);
    }
  };

  main();
})();
```

## 🔒 プライバシー

- **完全にローカル動作**: データは一切外部に送信されません
- **権限不要**: 特別な権限やインストールは不要
- **オープンソース**: コードは完全に公開されており、確認可能

## 🐛 トラブルシューティング

### ブックマークレットが動作しない

1. ブックマークのURLが `javascript:` で始まっているか確認
2. コードが完全にコピーされているか確認（途中で切れていないか）
3. ブラウザのコンソールでエラーが出ていないか確認（F12キーで開発者ツールを開く）

### 本文が正しく取得できない

一部のサイトでは、特殊な構造のため本文を正しく検出できない場合があります。その場合は、ページ全体のテキストが取得されます。

### クリップボードにコピーできない

一部のブラウザやセキュリティ設定により、クリップボードへのアクセスが制限されている場合があります。ブラウザの設定を確認してください。

## 📄 ライセンス

MIT License - 自由に使用、改変、配布できます。

## 🤝 貢献

改善案やバグ報告は歓迎します！

---

**作成日**: 2026年4月15日  
**バージョン**: 1.0.0
