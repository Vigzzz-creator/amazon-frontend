import { X, CheckCircle, Info, AlertCircle } from "lucide-react";
import { useAppDispatch, useAppSelector } from "../hooks/hooks";
import { hideToast } from "../features/toastSlice";

function Toast() {
  const dispatch = useAppDispatch();
  const { message, type } = useAppSelector((state) => state.toast);

  if (!message) return null;

  const styles = {
    success: "bg-green-600 text-white",
    info: "bg-[#131921] text-white",
    error: "bg-red-600 text-white",
  };

  const Icon =
    type === "success"
      ? CheckCircle
      : type === "error"
      ? AlertCircle
      : Info;

  return (
    <div
      role="status"
      aria-live="polite"
      className={`fixed bottom-5 right-5 z-50 flex max-w-sm items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium shadow-lg transition-all ${styles[type]}`}
    >
      <Icon size={18} className="shrink-0" />
      <span className="truncate">{message}</span>
      <button
        type="button"
        onClick={() => dispatch(hideToast())}
        aria-label="Close notification"
        className="ml-2 shrink-0 rounded p-0.5 hover:bg-white/20"
      >
        <X size={16} />
      </button>
    </div>
  );
}

export default Toast;