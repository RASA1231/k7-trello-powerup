K7 Power-Up V0.1 / 検証用

■ まず画面だけ確認
form.html をブラウザで開く（file: ではデモモード）。実際のカードは生成されません。

■ Trello で試す
1. https://trello.com/apps/admin でテスト用の非公開ワークスペース向けに Power-Up を新規作成。
2. Trello Auth で API キーを発行し config.js の appKey に設定。API キーは公開クライアント識別子。トークンやシークレットは絶対に記載しない。
3. 全ファイルを HTTPS 静的ホスティングへ公開し、Connector URL に index.html の HTTPS URL を登録。必要なら Allowed Origins にホスティング元の origin を登録。
4. Capabilities で board-buttons と card-back-section を有効化。
5. テスト用の非公開ボードに Power-Up を追加。「登録前」リストを作る。
6. ボードの「宅配買取登録」からフォームを開き、架空情報で登録。API 認証を求められたら許可。カードを開いて K7 業務パネルを確認し、変更を保存する。

■ 試作の仕様・注意
・画面の項目は提示画像をもとに構成。プルダウン選択肢は仮設定。
・カード説明に構造化された見出しで保存し、パネルから読み書き。標準カスタムフィールドにはまだ保存しない。説明の K7-BEGIN / K7-END 内を直接編集しないこと。
・添付は Trello に保存。Drive、採番、PDF、部署別表示、同期、運用ログは未実装。
・API は各利用者の権限で認証する構成。実際の Trello 接続、ブラウザの認証、添付、モバイルは未検証。認証失敗時は本番に導入しない。
・カード生成と添付は別処理。失敗時の再試行は同一画面内のみ。タイムアウトなどに起因する重複を完全には防止しない。複数人の同時編集も完全には防げない。
・入力内容は試作段階では個人情報を使用しない。ファイルもダミーのみ。

参考: https://developer.atlassian.com/cloud/trello/power-ups/capabilities/board-buttons/
https://developer.atlassian.com/cloud/trello/power-ups/capabilities/card-back-section/
https://developer.atlassian.com/cloud/trello/power-ups/rest-api-client/
