<!-- BEGIN:nextjs-agent-rules -->
# このプロジェクトの Next.js は従来の前提と異なります

Next.js 16.2.9 + React 19.2 を使用しています。破壊的変更があるため、Next.js 固有のコードを書く前に `node_modules/next/dist/docs/` の該当ガイドを確認し、非推奨事項に従ってください。
<!-- END:nextjs-agent-rules -->

# プロジェクト前提

## 概要

- 大学生アルバイトを管理する日本語の管理ダッシュボードです。
- 管理者向け画面は、ダッシュボード（`/`）、シフト管理（`/shifts`）、勤怠管理（`/attendance`）、スタッフ管理（`/staff`）です。
- 学生向け画面は打刻（`/student`）です。
- 現在はバックエンドを持たず、全画面がモックデータで動作します。将来は Neon（Postgres）へ移行する前提です。

## 構成とデータ境界

- `src/app/` は App Router のルートです。各ルートは `page.tsx` で実装します。
- `src/app/layout.tsx` が `SidebarProvider`、`AppSidebar`、`SidebarInset` による共通サイドバーの画面枠を提供します。ナビゲーション定義は `src/components/app-sidebar.tsx` に置きます。
- ドメイン型の正本は `src/lib/types.ts` です。エンティティやステータスを変える場合は、ここから変更します。
- モックデータは `src/lib/mock-data.ts` に置きます。コンポーネントは配列を直接参照せず、必ず `getKpi()`、`getStudents()`、`getPendingAttendance()`、`getShifts()`、`getTodayShifts()`、`getAlerts()`、`getWeeklyTrend()` などの getter を経由してください。これが将来の Postgres 置換点です。
- 金額・時間の表示と各ステータスの日本語ラベルは `src/lib/format.ts` に集約します。コンポーネント内でステータス表示文言をハードコードしません。

## UI 実装規約

- UI 文言は日本語で記述します。`yearlyIncome` は 103 万円の壁（¥1,030,000）を追跡する値です。
- shadcn/ui コンポーネントは `src/components/ui/` にあり、必要な追加は CLI を使ってプロジェクト設定に従ってください。
- 機能コンポーネントはドメイン別ディレクトリ（`dashboard/`、`attendance/`、`staff/`、`shifts/`、`student/`）に配置します。
- インポートは `@/*`（`src/*`）のエイリアスを使えます。Tailwind のクラス結合には `@/lib/utils` の `cn()` を使います。

## 開発コマンド

```bash
npm run dev    # 開発サーバー起動
npm run build  # 本番ビルド
npm run start  # 本番サーバー起動
npm run lint   # ESLint 実行
```

- テストランナーは未導入です。機能追加や不具合修正では、必要に応じてテスト基盤の導入も検討してください。
