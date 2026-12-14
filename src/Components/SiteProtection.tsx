"use client";

import { useEffect, useRef, useState } from "react";
import { ShieldCheck } from "lucide-react";

function isEditableElement(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false;
  const tag = target.tagName;
  if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") {
    return true;
  }
  return Boolean(target.closest('[contenteditable="true"]'));
}

export function SiteProtection() {
  const [noticeVisible, setNoticeVisible] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const showNotice = () => {
      setNoticeVisible(true);
      if (timerRef.current) clearTimeout(timerRef.current);
      timerRef.current = setTimeout(() => setNoticeVisible(false), 2200);
    };

    const handleContextMenu = (event: MouseEvent) => {
      if (isEditableElement(event.target)) return;
      event.preventDefault();
      showNotice();
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      const key = event.key.toUpperCase();
      const ctrlOrMeta = event.ctrlKey || event.metaKey;

      // Block F12 developer tools key
      if (event.key === "F12") {
        event.preventDefault();
        showNotice();
        return;
      }

      // Block Ctrl/Cmd + U (View Source) and Ctrl/Cmd + S (Save Complete Page)
      if (ctrlOrMeta && !event.shiftKey && !event.altKey && (key === "U" || key === "S")) {
        event.preventDefault();
        showNotice();
        return;
      }

      // Block DevTools / Console / Element Picker shortcuts (Ctrl/Cmd + Shift + I/J/C/K)
      if (
        ctrlOrMeta &&
        event.shiftKey &&
        (key === "I" || key === "J" || key === "C" || key === "K")
      ) {
        event.preventDefault();
        showNotice();
        return;
      }

      // Block macOS Cmd + Option + I/J/C/U inspection shortcuts
      if (
        event.metaKey &&
        event.altKey &&
        (key === "I" || key === "J" || key === "C" || key === "U")
      ) {
        event.preventDefault();
        showNotice();
      }
    };

    const handleDragStart = (event: DragEvent) => {
      if (isEditableElement(event.target)) return;
      event.preventDefault();
    };

    const handleCopy = (event: ClipboardEvent) => {
      if (isEditableElement(event.target)) return;
      event.preventDefault();
      showNotice();
    };

    console.warn(
      "%cTechno Dorbit Security Notice%c All code, UI designs, brochures and brand assets are proprietary to Techno Dorbit.",
      "color:#00D9FF;font-weight:700;font-size:13px;",
      "color:inherit;font-size:12px;"
    );

    document.addEventListener("contextmenu", handleContextMenu);
    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("dragstart", handleDragStart);
    document.addEventListener("copy", handleCopy);

    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
      document.removeEventListener("contextmenu", handleContextMenu);
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("dragstart", handleDragStart);
      document.removeEventListener("copy", handleCopy);
    };
  }, []);

  if (!noticeVisible) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="pointer-events-none fixed bottom-4 left-4 z-[90] flex items-center gap-2 rounded-full border border-td-cyan/35 bg-td-panel/95 px-3.5 py-2 text-[12px] font-medium text-td-ink shadow-[0_12px_32px_rgba(3,7,18,0.45)] backdrop-blur-xl sm:bottom-5 sm:left-5"
    >
      <ShieldCheck className="size-4 shrink-0 text-td-aqua" aria-hidden="true" />
      <span>Content &amp; source protection active — Techno Dorbit</span>
    </div>
  );
}
