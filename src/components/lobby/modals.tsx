import { Frames } from "@/modules/frames";
import { GameTableModal } from "@/modules/rooms";
import { Market } from "@/modules/store";
import { GiftGallery } from "@/modules/gifts";
import { Extras } from "./Extras";
import type { ModalId, ModalProps } from "./contracts";
export function LobbyModal({ modal, ...props }: ModalProps & { modal: ModalId }) {
  if (typeof modal === "object") return <GameTableModal game={modal.game} {...props} />;
  switch (modal) {
    case "challenges":
      return <Extras key={modal} id={modal} {...props} />;
    case "leaderboards":
      return <Extras key={modal} id={modal} {...props} />;
    case "lucky":
      return <Extras key={modal} id={modal} {...props} />;
    case "gifts":
      return <GiftGallery close={props.onClose} />;
    case "bazaar":
      return <Market FramePanel={Frames} close={props.onClose} />;
    case "invite":
      return <Extras key={modal} id={modal} {...props} />;
    case "daily":
      return <Extras key={modal} id={modal} {...props} />;
    case "freechips":
      return <Extras key={modal} id={modal} {...props} />;
  }
}
