# デプロイ

本書は [domain-model.md](../../spec/domain-model.md) §5、[tech-stack.md](../architecture/tech-stack.md) に基づくインフラ設計書である。

## GitHub Actions ワークフロー

CI は `ci.yml`、デプロイは `deploy.yml` に分ける。`deploy.yml` は `ci.yml` を呼び出し、CI の全ジョブが成功しない限りデプロイしない(D-113)。

- **Node**: 24
- **timeout**: 全ジョブに `timeout-minutes` を設定し、止まったまま実行時間を使い続けるのを防ぐ。デプロイも対象
- **concurrency**: 古い実行を自動キャンセルする。続けて push したときに、古い内容が後からデプロイされるのを防ぐ

### ci.yml

- **trigger**: pull request と、`deploy.yml` からの呼び出し

次のジョブを並列に実行する。

- `format`: `npm run format:check`
- `lint`: `npm run lint:typed`
- `test`: `npm run test` と `npm run test:coverage`
- `build`: `npm run build`。`main` では `dist` を GitHub Pages 用の artifact としてアップロードする

### deploy.yml

- **trigger**: `main` ブランチへの push と、`workflow_dispatch` による手動実行
- `ci` ジョブで `ci.yml` を呼び出す。手動実行の場合も CI を必ず通す
- `deploy` ジョブは `needs: ci` とし、CI が1つでも失敗するとスキップする。`main` でのみ実行する
- CI の `build` ジョブが作った artifact を `actions/deploy-pages` で GitHub Pages へデプロイする
- environment: `github-pages`
- `main` の CI は `deploy.yml` の実行に含まれるため、README のバッジは `deploy.yml` のものだけを置く。バッジはワークフロー名を表示するため、名前を `CI / deploy` として両方の結果を表すことを示す

## Vite 設定

- `vite.config.ts` に `base: '/calibration-manager/'` 設定（リポジトリ名）
- `vite-plugin-pwa` が `dist/sw.js` `dist/manifest.webmanifest` 自動生成
- HashRouter のため SW スコープと干渉なし

## バックエンドなしの静的サイトである点

- 本アプリはバックエンド・外部APIを一切持たない（domain-model.md 冒頭）
- ビルド成果物（`dist`）はすべて静的アセットであり、GitHub Pages 単体でホスティング完結する
- CSVバックアップ・LocalStorage永続化を含め、サーバー側の処理は存在しない
