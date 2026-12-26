'use client';

import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import type { QuoteUnit } from '@/lib/data';

export interface QuoteItem {
  id: string;
  slug?: string;
  name: string;
  nameHi?: string;
  quantity: number;
  unit: QuoteUnit;
  note?: string;
}

interface QuoteCartContextValue {
  items: QuoteItem[];
  totalItems: number;
  isOpen: boolean;
  openDrawer: () => void;
  closeDrawer: () => void;
  addItem: (item: Omit<QuoteItem, 'quantity'> & { quantity?: number }) => void;
  addItems: (items: QuoteItem[]) => void;
  updateQty: (id: string, quantity: number) => void;
  updateUnit: (id: string, unit: QuoteUnit) => void;
  removeItem: (id: string) => void;
  clearCart: () => void;
  notes: string;
  setNotes: (notes: string) => void;
  toast: string | null;
}

const QuoteCartContext = createContext<QuoteCartContextValue | undefined>(undefined);
const STORAGE_KEY = 'hi-quote-cart-v1';
const NOTES_KEY = 'hi-quote-notes-v1';

export function QuoteCartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<QuoteItem[]>([]);
  const [notes, setNotesState] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) setItems(parsed);
      }
      const savedNotes = localStorage.getItem(NOTES_KEY);
      if (savedNotes) setNotesState(savedNotes);
    } catch {
      // ignore storage errors
    } finally {
      setHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // ignore
    }
  }, [items, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(NOTES_KEY, notes);
    } catch {
      // ignore
    }
  }, [notes, hydrated]);

  const showToast = useCallback((msg: string) => {
    setToast(msg);
    setTimeout(() => {
      setToast((prev) => (prev === msg ? null : prev));
    }, 2400);
  }, []);

  const addItem = useCallback(
    (incoming: Omit<QuoteItem, 'quantity'> & { quantity?: number }) => {
      const qty = incoming.quantity && incoming.quantity > 0 ? incoming.quantity : 1;
      setItems((prev) => {
        const idx = prev.findIndex((x) => x.id === incoming.id);
        if (idx >= 0) {
          const updated = [...prev];
          updated[idx] = {
            ...updated[idx],
            quantity: Number((updated[idx].quantity + qty).toFixed(2)),
          };
          return updated;
        }
        return [...prev, { ...incoming, quantity: qty }];
      });
      showToast(incoming.name);
    },
    [showToast]
  );

  const addItems = useCallback(
    (incoming: QuoteItem[]) => {
      if (incoming.length === 0) return;
      setItems((prev) => {
        const next = [...prev];
        incoming.forEach((item) => {
          const idx = next.findIndex((x) => x.id === item.id);
          if (idx >= 0) {
            next[idx] = {
              ...next[idx],
              quantity: Number((next[idx].quantity + item.quantity).toFixed(2)),
            };
          } else {
            next.push(item);
          }
        });
        return next;
      });
      showToast(`${incoming.length} items`);
      setIsOpen(true);
    },
    [showToast]
  );

  const updateQty = useCallback((id: string, quantity: number) => {
    if (quantity <= 0 || Number.isNaN(quantity)) return;
    setItems((prev) => prev.map((x) => (x.id === id ? { ...x, quantity } : x)));
  }, []);

  const updateUnit = useCallback((id: string, unit: QuoteUnit) => {
    setItems((prev) => prev.map((x) => (x.id === id ? { ...x, unit } : x)));
  }, []);

  const removeItem = useCallback((id: string) => {
    setItems((prev) => prev.filter((x) => x.id !== id));
  }, []);

  const clearCart = useCallback(() => {
    setItems([]);
    setNotesState('');
  }, []);

  return (
    <QuoteCartContext.Provider
      value={{
        items,
        totalItems: items.length,
        isOpen,
        openDrawer: () => setIsOpen(true),
        closeDrawer: () => setIsOpen(false),
        addItem,
        addItems,
        updateQty,
        updateUnit,
        removeItem,
        clearCart,
        notes,
        setNotes: setNotesState,
        toast,
      }}
    >
      {children}
    </QuoteCartContext.Provider>
  );
}

export function useQuoteCart() {
  const ctx = useContext(QuoteCartContext);
  if (!ctx) throw new Error('useQuoteCart must be used within QuoteCartProvider');
  return ctx;
}

