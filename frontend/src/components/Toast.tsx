import { CircleAlert, CircleCheck, X } from "lucide-react";

export type ToastMessage = { kind: "success" | "error"; text: string };

type ToastProps = { toast: ToastMessage | null; onClose: () => void };

export function Toast({ toast, onClose }: ToastProps) {
  return (
    // This box is always on the page, so screen readers announce text added to it
    <div role="status" className="fixed inset-x-4 bottom-4 z-20 sm:left-auto sm:w-96">
      {toast && (
        <div className="flex items-center gap-3 rounded-xl bg-slate-900 py-2 pr-2 pl-4 text-white shadow-lg transition starting:translate-y-4 starting:opacity-0 motion-reduce:transition-none">
          {toast.kind === "success" ? (
            <CircleCheck className="size-5 shrink-0 text-green-400" aria-hidden />
          ) : (
            <CircleAlert className="size-5 shrink-0 text-red-400" aria-hidden />
          )}
          <p className="flex-1">{toast.text}</p>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close message"
            className="cursor-pointer rounded-lg p-3 hover:bg-slate-700 focus-visible:outline-2 focus-visible:outline-white"
          >
            <X className="size-5" aria-hidden />
          </button>
        </div>
      )}
    </div>
  );
}
