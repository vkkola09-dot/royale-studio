import type { GameId } from "@/lib/lobby-map";
export type ModalId =
  | "challenges"
  | "leaderboards"
  | "lucky"
  | "gifts"
  | "bazaar"
  | "invite"
  | "daily"
  | "freechips"
  | { game: GameId };

export type ModalProps = {
  onClose: () => void;
  open: (modal: ModalId) => void;
  notify: (message: string) => void;
};
