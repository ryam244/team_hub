# My Team Hub (MVP)

React Native (Expo Router) / Zustand / TanStack Query / Notifications / SecureStore 永続化のMVPです。

## セットアップ

```bash
npx create-expo-app@latest my-team-hub -t expo-router@latest
cd my-team-hub

npm i zustand @tanstack/react-query expo-notifications expo-linking
npx expo install expo-secure-store expo-localization
```

このzip内の `app/` と `src/` を作成したプロジェクトに上書きコピーしてください。

## 起動

```bash
npm run start
```

- iPhone実機: Expo GoでQRコード読み込み
- iOS Simulator: ターミナルで `i`

## 動作確認

- 初回: チーム選択 → Homeへ
- Home: 今日の試合 / 今日のイベント / 直近3試合
- Games: 30件表示 → 詳細へ
- Detail: スタッツ / ハイライト
- Settings: 通知ON/OFF / チーム変更・解除

## 永続化確認
1. チーム選択
2. アプリを完全終了
3. 再起動 → Homeが直接開けばOK

## GitHubへPush

```bash
git init
git add .
git commit -m "feat: initial MVP"
git branch -M main
git remote add origin <YOUR_REPO_URL>
git push -u origin main
```
