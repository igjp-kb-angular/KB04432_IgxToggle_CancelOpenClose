# [Ignite UI for Angular 10.2 新機能] IgxToggleDirective 展開と縮小をキャンセルする

IgxToggleDirective の展開時と縮小時のイベントで、展開と縮小をキャンセルするサンプルです。
Ignite UI for Angular 10.2 で、展開時と縮小時に発生するイベントの引数 (`ToggleViewCancelableEventArgs`) に、可否を制御する `cancel` プロパティが追加されました。
イベントハンドラーで `cancel` を `true` にすると、その展開または縮小が行われなくなります。
このサンプルでは、チェックボックスがオンのときだけ `cancel` を `true` にしています。

詳しい解説は、KB 記事「[[Ignite UI for Angular 10.2 新機能] IgxToggleDirective 展開と縮小をキャンセルする](https://kb.jp.infragistics.com/?p=4432)」を参照してください。

## ポイント

- [src/app/home/home.ts](src/app/home/home.ts): `opening` と `closing` のハンドラーで、チェックボックスの状態に応じて `args.cancel` を設定しています。
- [src/app/home/home.html](src/app/home/home.html): `igxToggle` に `(opening)` と `(closing)` を指定し、`igxToggleAction` のボタンで開閉します。

## 実行方法

Node.js と npm が必要です。以下のコマンドで実行できます。

```powershell
npm ci
npm run dev
```

## ライセンス

このリポジトリは Unlicense で公開されています。詳細は [LICENSE](LICENSE) を参照してください。
