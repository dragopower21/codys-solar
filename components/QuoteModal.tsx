"use client";

import {
  createContext,
  useContext,
  useState,
  useCallback,
  type ReactNode,
} from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import QuoteFormWizard from "./QuoteFormWizard";
import { trackEvent } from "@/lib/analytics";

/* ── Context ─────────────────────────────────────────────── */
interface QuoteModalCtx {
  isOpen: boolean;
  open: () => void;
  close: () => void;
}

const Ctx = createContext<QuoteModalCtx>({
  isOpen: false,
  open: () => {},
  close: () => {},
});

export function useQuoteModal() {
  return useContext(Ctx);
}

/* ── Provider ────────────────────────────────────────────── */
export function QuoteModalProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);

  const open = useCallback(() => {
    trackEvent("open_quote_modal");
    setIsOpen(true);
  }, []);

  const close = useCallback(() => setIsOpen(false), []);

  return (
    <Ctx.Provider value={{ isOpen, open, close }}>
      {children}
      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogContent className="max-w-xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="font-display text-xl text-foreground">
              Get Your Free Solar Quote
            </DialogTitle>
          </DialogHeader>
          <QuoteFormWizard onSuccess={() => {}} />
        </DialogContent>
      </Dialog>
    </Ctx.Provider>
  );
}
