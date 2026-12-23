import { Table, TableBody, TableHead, Td, Th } from '@/components/ui/Table';
import type { CsvEntityKind } from '@/features/settings/components/csv/entityCsv';
import type { ReactElement, ReactNode } from 'react';

import { COLUMN_REQUIREMENT_LABELS, IMPORT_CHECK_COLUMNS } from './columns';

const CODE_CLASS_NAME = 'rounded bg-slate-100 px-1 py-0.5';

/** バッククォートで囲んだ部分を code 要素にする。split の奇数番目が囲まれた部分にあたる */
const renderDescription = (description: string): ReactNode[] =>
  description.split('`').map((text, index) =>
    index % 2 === 1 ? (
      // oxlint-disable-next-line react/no-array-index-key -- 固定文言の分割で並び替えが起きない
      <code key={index} className={CODE_CLASS_NAME}>
        {text}
      </code>
    ) : (
      text
    ),
  );

type Props = { kind: CsvEntityKind };

export const ImportCheckTable = ({ kind }: Props): ReactElement => (
  <Table>
    <TableHead>
      {/* 見出しは技術用語「列」を避け、CSV1行目の英語名=項目名 / 画面の表示ラベル=画面での名前 と呼ぶ(D-062) */}
      <tr>
        <Th>項目名</Th>
        <Th>画面での名前</Th>
        <Th>必須</Th>
        <Th>チェック内容</Th>
      </tr>
    </TableHead>
    <TableBody>
      {IMPORT_CHECK_COLUMNS[kind].map((column) => (
        <tr key={column.key} className='align-top'>
          <Td>
            <code className={CODE_CLASS_NAME}>{column.key}</code>
          </Td>
          <Td>{column.label}</Td>
          <Td>{COLUMN_REQUIREMENT_LABELS[column.requirement]}</Td>
          {/* 説明文は全文を読ませるため、一覧向けの省略(D-087)を外して折り返す */}
          <Td className='min-w-64' truncate={false}>
            {renderDescription(column.description)}
          </Td>
        </tr>
      ))}
    </TableBody>
  </Table>
);
