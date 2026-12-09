"use client";

import { useEffect, useState } from "react";
import type { Plan } from "@/content/types";
import { loadPlans, normalizePlans } from "@/lib/plans";
import { useAuth } from "./auth";
import { useLocale } from "./locale";

export function usePlans() {
  const { locale, t } = useLocale();
  const { token } = useAuth();
  const [loaded, setLoaded] = useState<{
    key: string;
    items: Plan[];
  } | null>(null);
  const key = `${locale}:${token ?? ""}`;

  useEffect(() => {
    if (!token) return;
    let cancelled = false;
    loadPlans(locale, token).then((rows) => {
      if (cancelled) return;
      setLoaded({
        key: `${locale}:${token}`,
        items: rows.length ? rows : normalizePlans(t.plans.items),
      });
    });
    return () => {
      cancelled = true;
    };
  }, [locale, token, t.plans.items]);

  if (!token) return { items: [] as Plan[], loading: false };
  if (!loaded || loaded.key !== key) return { items: [] as Plan[], loading: true };
  return { items: loaded.items, loading: false };
}
