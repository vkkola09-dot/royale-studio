import { ArrowLeft } from "lucide-react";
import { forwardRef } from "react";
export const Back = forwardRef<HTMLButtonElement, { to: string; onClick: () => void }>(
  function Back({ to, onClick }, ref) {
    return (
      <button
        type="button"
        ref={ref}
        className="royal-back"
        aria-label={"Back to " + to.toLowerCase()}
        title={"Back to " + to}
        onClick={onClick}
      >
        <ArrowLeft aria-hidden />
        Back
      </button>
    );
  },
);
