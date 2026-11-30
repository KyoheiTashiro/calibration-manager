import { useEffect, useRef, type RefObject } from 'react';

// なぜ dialog.open を見てから呼ぶか: 既に開/閉状態のときに再度呼ぶと
// InvalidStateError になるため。
export const useDialog = (open: boolean): RefObject<HTMLDialogElement | null> => {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialogElement = dialogRef.current;
    if (!dialogElement) return;
    if (open && !dialogElement.open) {
      dialogElement.showModal();
    }
    if (!open && dialogElement.open) {
      dialogElement.close();
    }
  }, [open]);

  // なぜ: アンマウント時に開いたままだと（トップレイヤーに残る等の）不整合が起きうるため、
  // マウント中のみ有効なcleanupで開いていれば閉じる。cleanup実行時点ではrefが指す先が
  // 変わっている可能性があるため、effect実行時点のノードを変数に退避してcleanupで参照する。
  useEffect(() => {
    const dialogElement = dialogRef.current;

    return (): void => {
      if (dialogElement?.open === true) {
        dialogElement.close();
      }
    };
  }, []);

  return dialogRef;
};
