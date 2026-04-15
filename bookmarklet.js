// 記事本文コピー ブックマークレット
// このファイルは開発・カスタマイズ用です
// 実際のブックマークレットとして使用する場合は、bookmarklet.html を参照してください

(function () {
  "use strict";

  /**
   * 記事本文を検出する関数
   * 優先順位に従って記事本文の要素を検索します
   * @returns {HTMLElement} 記事本文の要素
   */
  const findMainContent = () => {
    // 検索するセレクタの優先順位リスト
    const selectors = [
      "article", // HTML5のarticleタグ
      "main", // HTML5のmainタグ
      '[role="main"]', // ARIA role属性
      ".article", // 一般的なクラス名
      ".post-content",
      ".entry-content",
      ".content",
      ".main-content",
      "#content", // 一般的なID
      "#main",
    ];

    // 各セレクタを順番に試す
    for (const selector of selectors) {
      const el = document.querySelector(selector);
      // 要素が存在し、十分なテキストがある場合に採用
      if (el && el.innerText.trim().length > 100) {
        return el;
      }
    }

    // どれも見つからない場合はbody全体を返す
    return document.body;
  };

  /**
   * テキストをクリップボードにコピーする関数
   * モダンなClipboard APIを使用し、失敗時は古い方法にフォールバック
   * @param {string} text - コピーするテキスト
   * @returns {Promise<boolean>} コピーの成功/失敗
   */
  const copyToClipboard = async (text) => {
    try {
      // モダンなClipboard APIを使用（推奨）
      await navigator.clipboard.writeText(text);
      showNotification("✅ 記事本文をコピーしました！", text, false);
      return true;
    } catch (err) {
      // フォールバック: 古いブラウザ対応
      // 一時的なtextarea要素を作成してコピー
      const textarea = document.createElement("textarea");
      textarea.value = text;
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();

      const success = document.execCommand("copy");
      document.body.removeChild(textarea);

      if (success) {
        showNotification("✅ 記事本文をコピーしました！", text, false);
      } else {
        showNotification("❌ コピーに失敗しました", "", true);
      }

      return success;
    }
  };

  /**
   * 画面に通知を表示する関数
   * 右上に3秒間、アニメーション付きで通知を表示
   * @param {string} message - 表示するメッセージ
   * @param {string} copiedText - コピーされたテキスト（プレビュー用）
   * @param {boolean} isError - エラー通知かどうか
   */
  const showNotification = (message, copiedText = "", isError = false) => {
    // 通知要素を作成
    const notification = document.createElement("div");

    // メインメッセージ
    const messageDiv = document.createElement("div");
    messageDiv.textContent = message;
    messageDiv.style.fontWeight = "bold";
    messageDiv.style.marginBottom = copiedText ? "8px" : "0";
    notification.appendChild(messageDiv);

    // コピーした内容のプレビュー（最初の3行）
    if (copiedText && !isError) {
      const lines = copiedText.split("\n").filter((line) => line.trim());
      const preview = lines.slice(0, 3).join("\n");
      const previewDiv = document.createElement("div");
      previewDiv.textContent = preview + (lines.length > 3 ? "..." : "");
      previewDiv.style.cssText = `
        font-size: 13px;
        opacity: 0.9;
        margin-top: 8px;
        padding-top: 8px;
        border-top: 1px solid rgba(255,255,255,0.3);
        max-width: 300px;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: pre-wrap;
        line-height: 1.4;
      `;
      notification.appendChild(previewDiv);
    }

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
            max-width: 400px;
        `;

    // アニメーション用のスタイルを追加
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

    // 3秒後にフェードアウトして削除
    setTimeout(() => {
      notification.style.transition = "opacity 0.3s ease-out";
      notification.style.opacity = "0";

      setTimeout(() => {
        document.body.removeChild(notification);
        document.head.removeChild(style);
      }, 300);
    }, 3000);
  };

  /**
   * メイン処理
   * 記事本文を検出してクリップボードにコピー
   */
  const main = async () => {
    // 記事本文の要素を取得
    const contentElement = findMainContent();

    // テキストを抽出（前後の空白を削除）
    const text = contentElement.innerText.trim();

    if (text) {
      // クリップボードにコピー
      await copyToClipboard(text);
    } else {
      // テキストが見つからない場合
      showNotification("❌ 本文が見つかりませんでした", true);
    }
  };

  // 実行
  main();
})();

// Made with Bob
