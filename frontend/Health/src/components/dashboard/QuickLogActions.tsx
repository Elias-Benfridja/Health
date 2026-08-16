import { useNavigate } from "react-router-dom";
import { BoltIcon, EditNoteIcon } from "../ui/Icons";

export function QuickLogActions() {
  const navigate = useNavigate();

  return (
    <section className="grid grid-cols-2 gap-4">
      <button
        onClick={() => navigate("/log/seizure")}
        className="bg-primary-container text-on-primary-container rounded-xl p-4 flex flex-col items-center justify-center gap-3 h-32 border border-primary-dim transition-transform active:scale-[0.98]"
      >
        <BoltIcon width={28} height={28} />
        <span className="text-sm font-bold text-center">Log a Seizure</span>
      </button>
      <button
        onClick={() => navigate("/log/context")}
        className="bg-card text-on-surface rounded-xl p-4 flex flex-col items-center justify-center gap-3 h-32 border border-card-border transition-transform active:scale-[0.98]"
      >
        <EditNoteIcon className="text-primary" width={28} height={28} />
        <span className="text-sm font-bold text-center">Log Daily Context</span>
      </button>
    </section>
  );
}
