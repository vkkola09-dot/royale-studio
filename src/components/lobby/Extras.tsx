import { Court } from "./Court";
import { GameModal } from "./GameModal";
import type { ModalId } from "./contracts";
import daily from "@/modules/daily-bonus";
import challenges from "@/modules/challenges";
import leaderboards from "@/modules/rankings";
import freechips from "@/modules/free-rewards";
import invite from "@/modules/invite";
import lucky from "@/modules/lucky-draw";
const sections = { daily, challenges, leaderboards, freechips, invite, lucky };
const titles = {
  daily: "Daily Bonus",
  challenges: "Challenges",
  leaderboards: "Rankings",
  lucky: "Lucky Draw",
  invite: "Invite & Earn",
  freechips: "Free Rewards",
};
export function Extras({
  embedded = false,
  id,
  onClose,
  open,
  notify,
}: {
  embedded?: boolean;
  id: keyof typeof titles;
  onClose: () => void;
  open: (id: ModalId) => void;
  notify: (s: string) => void;
}) {
  const Section = sections[id];
  const full = ["daily", "challenges", "leaderboards"].includes(id);
  const content = (
    <div className={full ? "exhibit" : "ice"}>
      <Section onClose={onClose} notify={notify} open={open} />
    </div>
  );
  if (embedded) return content;
  return full ? (
    <Court title={titles[id]} kind={id} onClose={onClose}>
      {content}
    </Court>
  ) : (
    <GameModal size="lg" title={titles[id]} onClose={onClose}>
      {content}
    </GameModal>
  );
}
