"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import type { PublicAccount } from "@/types";

export function AccountMenu() {
  const router = useRouter();
  const pathname = usePathname();
  const [user, setUser] = useState<PublicAccount | null>(null);
  const [open, setOpen] = useState(false);
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let cancelled = false;
    async function load() {
      try {
        const response = await fetch("/api/auth/me", { cache: "no-store", credentials: "same-origin" });
        const data = (await response.json()) as { user?: PublicAccount | null };
        if (!cancelled) setUser(data.user ?? null);
      } catch {
        if (!cancelled) setUser(null);
      }
    }
    void load();
    const onAuth = () => void load();
    window.addEventListener("ontoan-auth", onAuth);
    return () => {
      cancelled = true;
      window.removeEventListener("ontoan-auth", onAuth);
    };
  }, [pathname]);

  useEffect(() => {
    function onPointer(event: MouseEvent) {
      if (!box.current?.contains(event.target as Node)) setOpen(false);
    }
    document.addEventListener("mousedown", onPointer);
    return () => document.removeEventListener("mousedown", onPointer);
  }, []);

  async function logout() {
    await fetch("/api/auth/logout", { method: "POST" });
    setUser(null);
    setOpen(false);
    window.dispatchEvent(new Event("ontoan-auth"));
    router.refresh();
    router.push("/");
  }

  if (!user) {
    return (
      <Link href="/dang-nhap" className="rounded-full px-3 py-2 text-sm font-semibold text-[#153565] hover:bg-[#f4f8fb]">
        Đăng nhập
      </Link>
    );
  }

  return (
    <div ref={box} className="relative flex items-center gap-2">
      {user.role === "admin" ? (
        <Link href="/admin" className="rounded-full bg-[#fff3ef] px-3 py-2 text-sm font-semibold text-[#ff792f]">
          Quản trị
        </Link>
      ) : null}
      <button
        type="button"
        className="max-w-40 truncate rounded-full bg-[#e7f3fb] px-3 py-2 text-sm font-semibold text-[#153565]"
        aria-expanded={open}
        aria-haspopup="menu"
        onClick={() => setOpen((value) => !value)}
      >
        {user.username}
      </button>
      {open ? (
        <div role="menu" className="absolute right-0 z-50 mt-2 w-48 rounded-2xl border border-[#d0dcf0] bg-white p-2 shadow-lg">
          <p className="truncate px-3 py-1 text-xs text-[#5a6173]">{user.displayName}</p>
          <Link href="/tien-do" role="menuitem" className="block rounded-xl px-3 py-2 text-sm font-semibold text-[#153565] hover:bg-[#f4f8fb]" onClick={() => setOpen(false)}>
            Tiến độ
          </Link>
          {user.role === "admin" ? (
            <Link href="/admin" role="menuitem" className="block rounded-xl px-3 py-2 text-sm font-semibold text-[#ff792f] hover:bg-[#fff3ef]" onClick={() => setOpen(false)}>
              Quản trị
            </Link>
          ) : null}
          <button type="button" role="menuitem" className="block w-full rounded-xl px-3 py-2 text-left text-sm font-semibold text-[#5a6173] hover:bg-[#f4f8fb]" onClick={() => void logout()}>
            Đăng xuất
          </button>
        </div>
      ) : null}
    </div>
  );
}
