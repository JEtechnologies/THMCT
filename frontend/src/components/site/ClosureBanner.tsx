"use client";

import Link from "next/link";
import { CalendarCheck } from "lucide-react";
import { contact } from "@/lib/site";

/**
 * Date-controlled holiday closure banner for Home, Book, and Contact.
 * Active from 18 December to 15 January each year.
 */
export function ClosureBanner() {
  const now = new Date();
  const month = now.getMonth(); // 0 = Jan, 11 = Dec
  const day = now.getDate();
  const isClosed = (month === 11 && day >= 18) || (month === 0 && day <= 15);

  if (!isClosed) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="bg-gold-soft border-b border-gold/40 text-ink px-4 py-3 text-sm"
    >
      <div className="container-page flex flex-col sm:flex-row items-center justify-between gap-2 text-center sm:text-left">
        <p className="font-medium">
          <span className="font-bold text-kawakawa-deep">Closed 18 December to 15 January.</span>{" "}
          For urgent need, call{" "}
          <a href={contact.phoneHref} className="font-bold underline hover:text-kawakawa">
            {contact.phone}
          </a>
          . Online booking remains open.
        </p>
        <Link
          href="/book"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-kawakawa-deep hover:underline shrink-0"
        >
          <CalendarCheck size={14} /> Book online
        </Link>
      </div>
    </div>
  );
}
