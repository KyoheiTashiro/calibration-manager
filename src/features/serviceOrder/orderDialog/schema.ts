/**
 * 発注ダイアログ（planned → ordered、screen-design/08-service-orders.md）のフォームスキーマ
 * （RHF + zodResolver）。日付整合（orderedDate ≤ dueDate）は警告表示のみでブロックしない（D-019）ため
 * zod では扱わずコンポーネント側で判定する。
 */

import { optionalNonNegativeIntegerString } from '@/utils/form';
import { isIsoDateString } from '@/utils/time';
import { z } from 'zod';

export const Schema = z.object({
  orderedDate: z
    .string()
    .min(1, '発注日は必須です')
    .refine(isIsoDateString, { message: '発注日の形式が不正です' }),
  dueDate: z.string().refine((value) => value === '' || isIsoDateString(value), {
    message: '返却予定日の形式が不正です',
  }),
  // なぜ整数限定か: D-021。ServiceOrderModal(案件作成)の費用検証と粒度を統一する。
  cost: optionalNonNegativeIntegerString('費用は0以上の数値で入力してください'),
});
export type FormType = z.infer<typeof Schema>;
