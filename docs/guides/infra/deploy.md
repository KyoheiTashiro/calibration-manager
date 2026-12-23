# デプロイ

本書は [domain-model.md](../../spec/domain-model.md) §5、[tech-stack.md](../architecture/tech-stack.md) に基づくインフラ設計書である。

## GitHub Actions ワークフロー

CI とデプロイは `.github/workflows/ci.yml` に統一する。CI の全ジョブが成功しない限りデプロイしない(D-113)。

- **trigger**: `main` ブランチへの push、pull request、`workflow_dispatch` による手動実行
- **Node**: 24
- **timeout**: 全ジョブに `timeout-minutes` を設定し、止まったまま実行時間を使い続けるのを防ぐ。デプロイも対象
- **concurrency**: 同じブランチの古い実行を自動キャンセルする。続けて push したときに、古い内容が後からデプロイされるのを防ぐ

### CI ジョブ

次のジョブを並列に実行する。

- `format`: `npm run format:check`
- `lint`: `npm run lint:typed`
- `test`: `npm run test` と `npm run test:coverage`
- `build`: `npm run build`。`main` では `dist` を GitHub Pages 用の artifact としてアップロードする

### deploy ジョブ

- `needs: [format, lint, test, build]`。1つでも失敗するとスキップされる
- `main` でのみ実行する。手動実行の場合も CI の成功を必須とする
- `build` ジョブの artifact を `actions/deploy-pages` で GitHub Pages へデプロイ
- environment: `github-pages`

## Vite 設定

- `vite.config.ts` に `base: '/calibration-manager/'` 設定（リポジトリ名）
- `vite-plugin-pwa` が `dist/sw.js` `dist/manifest.webmanifest` 自動生成
- HashRouter のため SW スコープと干渉なし

## バックエンドなしの静的サイトである点

- 本アプリはバックエンド・外部APIを一切持たない（domain-model.md 冒頭）
- ビルド成果物（`dist`）はすべて静的アセットであり、GitHub Pages 単体でホスティング完結する
- CSVバックアップ・LocalStorage永続化を含め、サーバー側の処理は存在しない
