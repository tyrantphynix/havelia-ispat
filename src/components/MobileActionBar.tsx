'use client';

import React from 'react';
import { MessageCircle, Phone, ShoppingBag } from 'lucide-react';
import { useQuoteCart } from '@/context/QuoteCartContext';
import { company } from '@/lib/data';
import { buildWhatsAppUrl } from '@/lib/whatsapp';
import type { Dictionary, Lang } from '@/lib/i18n';

export function MobileActionBar({ lang, dict }: { lang: Lang; dict: Dictionary }) {
  const { totalItems, openDrawer } = useQuoteCart();
  const waMsg =
    lang === 'hi'
      ? 'नमस्ते हवेलिया इस्पात टीम, मुझे स्टील और निर्माण सामग्री के लिए कोटेशन चाहिए।'
      : 'Hello Havelia Ispat Team, I would like a quotation for steel and building materials.';

  return (
    <div className="fixed inset-x-0 bottom-0 z-30 border-t border-line bg-surface/95 px-2 py-2 backdrop-blur-md md:hidden">
      <div className="grid grid-cols-4 gap-1.5">
        <a
          href={`tel:${company.contacts[0].phone}`}
          className="flex flex-col items-center justify-center gap-0.5 rounded-lg bg-subtle px-1 py-2 text-[10px] font-semibold text-ink active:bg-line"
        >
          <Phone className="h-4 w-4 text-accent" />
          <span className="truncate">{dict.common.callDirector}</span>
        </a>
        <a
          href={`tel:${company.contacts[1].phone}`}
          className="flex flex-col items-center justify-center gap-0.5 rounded-lg bg-subtle px-1 py-2 text-[10px] font-semibold text-ink active:bg-line"
        >
          <Phone className="h-4 w-4 text-accent" />
          <span className="truncate">{dict.common.callSales}</span>
        </a>
        <a
          href={buildWhatsAppUrl(waMsg)}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center justify-center gap-0.5 rounded-lg bg-[#1F9D55] px-1 py-2 text-[10px] font-semibold text-white active:opacity-90"
        >
          <MessageCircle className="h-4 w-4" />
          <span>{dict.common.whatsapp}</span>
        </a>
        <button
          type="button"
          onClick={openDrawer}
          className="relative flex flex-col items-center justify-center gap-0.5 rounded-lg bg-accent px-1 py-2 text-[10px] font-semibold text-white active:opacity-90"
        >
          <ShoppingBag className="h-4 w-4" />
          <span className="truncate">{dict.nav.quoteCart}</span>
          {totalItems > 0 && (
            <span className="absolute right-1.5 top-1 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-white px-1 text-[10px] font-bold text-[#11161F]">
              {totalItems}
            </span>
          )}
        </button>
      </div>
    </div>
  );
}

