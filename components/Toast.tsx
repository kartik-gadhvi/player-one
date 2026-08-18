"use client";

import { useEffect, useState } from "react";
import { useGame } from "@/lib/store";

export default function Toast() {
  const toast = useGame((s) => s.toast);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!toast) return;
    setVisible(true);
    const t = setTimeout(() => setVisible(false), 2200);
    return () => clearTimeout(t);
  }, [toast]);

  if (!toast) return null;
  return (
    <div className={`toast px${visible ? " show" : ""}`} role="status" key={toast.id}>
      {toast.msg}
    </div>
  );
}
