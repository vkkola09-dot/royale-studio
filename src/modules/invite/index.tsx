import { shareText } from "@/themes";

import { useGame } from "@/hooks/use-game";
import { formatChips as fmt } from "@/lib/lobby-map";
import { PLAYER_ID } from "@/lib/player-data";
import * as R from "./rules";

import { Row } from "@/components/lobby/activities";
import type { ModalProps } from "@/components/lobby/contracts";
export default function Section({ notify }: ModalProps) {
  const { records: r, record } = useGame();
  const code = R.referralCode(PLAYER_ID),
    joined = R.REFERRAL_HISTORY.filter((f) => f.status === "joined").length;
  return (
    <>
      <Row>
        {code}
        <button
          onClick={async () => {
            try {
              await navigator.clipboard.writeText(code);
              notify("Code copied");
            } catch {
              notify("Copy the code shown above");
            }
          }}
        >
          Copy code
        </button>
        <button onClick={() => shareText("Join me with invite code " + code)}>
          Share invitation
        </button>
      </Row>
      <progress max={5} value={joined} />
      <div className="ice-grid">
        {R.REFERRAL_TIERS.map((t) => (
          <button
            className="ice-item"
            key={t.id}
            disabled={joined < t.friends || !!r[t.id]}
            onClick={() => record(t.id, 1, t.chips)}
          >
            {t.name} · {t.friends} invited
            <strong>{r[t.id] ? "Collected" : fmt(t.chips)}</strong>
          </button>
        ))}
      </div>
      <h3>Sample invitations</h3>
      {R.REFERRAL_HISTORY.map((h) => (
        <Row key={h.id}>
          {h.name} · {h.when}
          <strong>{h.status}</strong>
        </Row>
      ))}
    </>
  );
}
