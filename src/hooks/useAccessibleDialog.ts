import { useEffect, type RefObject } from "react";

const FOCUSABLE_SELECTOR = [
  "a[href]",
  "button:not(:disabled)",
  "input:not(:disabled):not([type='hidden'])",
  "select:not(:disabled)",
  "textarea:not(:disabled)",
  "iframe",
  "video[controls]",
  "[tabindex]:not([tabindex='-1'])",
].join(", ");

let activeModalCount = 0;

function setBackgroundInert(inert: boolean) {
  const root = document.getElementById("root") as (HTMLElement & { inert?: boolean }) | null;
  if (!root) return;
  if (inert) {
    root.inert = true;
    root.setAttribute("aria-hidden", "true");
  } else {
    root.inert = false;
    root.removeAttribute("aria-hidden");
  }
}

interface UseAccessibleDialogOptions {
  open: boolean;
  onClose: () => void;
  dialogRef: RefObject<HTMLElement | null>;
  initialFocusRef?: RefObject<HTMLElement | null>;
}

/**
 * W3C APG compliant modal focus manager for body-portaled dialogs:
 * - Marks `#root` inert & aria-hidden so focus/SR cannot escape behind the dialog
 * - Moves initial focus inside the dialog (to Close button by default)
 * - Traps Tab / Shift+Tab inside the dialog and closes on Escape
 * - Restores focus cleanly to the triggering element on close
 */
export function useAccessibleDialog({
  open,
  onClose,
  dialogRef,
  initialFocusRef,
}: UseAccessibleDialogOptions) {
  useEffect(() => {
    if (!open || typeof document === "undefined") return;

    const previousFocus =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const prevOverflow = document.body.style.overflow;

    activeModalCount += 1;
    setBackgroundInert(true);
    document.body.style.overflow = "hidden";

    const focusInitial = () => {
      if (initialFocusRef?.current) {
        initialFocusRef.current.focus({ preventScroll: true });
        return;
      }
      const first = dialogRef.current?.querySelector<HTMLElement>(FOCUSABLE_SELECTOR);
      if (first) {
        first.focus({ preventScroll: true });
      } else {
        dialogRef.current?.focus({ preventScroll: true });
      }
    };

    const rafId = window.requestAnimationFrame(focusInitial);

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        event.stopPropagation();
        onClose();
        return;
      }

      if (event.key !== "Tab") return;
      const container = dialogRef.current;
      if (!container) return;

      const focusables = Array.from(
        container.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)
      ).filter((el) => el.offsetParent !== null || el === document.activeElement);

      if (focusables.length === 0) {
        event.preventDefault();
        container.focus({ preventScroll: true });
        return;
      }

      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      const active = document.activeElement as HTMLElement | null;

      if (!active || !container.contains(active)) {
        event.preventDefault();
        (event.shiftKey ? last : first).focus({ preventScroll: true });
        return;
      }

      if (event.shiftKey && active === first) {
        event.preventDefault();
        last.focus({ preventScroll: true });
      } else if (!event.shiftKey && active === last) {
        event.preventDefault();
        first.focus({ preventScroll: true });
      }
    };

    document.addEventListener("keydown", onKeyDown, true);

    return () => {
      window.cancelAnimationFrame(rafId);
      document.removeEventListener("keydown", onKeyDown, true);
      activeModalCount = Math.max(0, activeModalCount - 1);
      if (activeModalCount === 0) {
        setBackgroundInert(false);
        document.body.style.overflow = prevOverflow;
      }
      if (previousFocus && document.contains(previousFocus)) {
        previousFocus.focus({ preventScroll: true });
      }
    };
  }, [open, onClose, dialogRef, initialFocusRef]);
}
