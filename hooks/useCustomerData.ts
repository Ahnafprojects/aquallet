"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import { fetchCustomer, CustomerData } from "@/lib/api";

interface UseCustomerDataReturn {
  data: CustomerData | null;
  loading: boolean;
  error: string | null;
  refresh: () => Promise<void>;
}

export function useCustomerData(customerId: string | null): UseCustomerDataReturn {
  const [data, setData] = useState<CustomerData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  const isMountedRef = useRef(true);

  const load = useCallback(async (showLoading = false) => {
    if (!customerId) return;
    if (showLoading) setLoading(true);
    try {
      const result = await fetchCustomer(customerId);
      if (isMountedRef.current) {
        setData(result);
        setError(null);
      }
    } catch (err) {
      if (isMountedRef.current) {
        setError(err instanceof Error ? err.message : "Gagal memuat data");
      }
    } finally {
      if (isMountedRef.current) setLoading(false);
    }
  }, [customerId]);

  useEffect(() => {
    isMountedRef.current = true;
    load(true);

    intervalRef.current = setInterval(() => {
      load(false);
    }, 3000);

    return () => {
      isMountedRef.current = false;
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [load]);

  const refresh = useCallback(async () => {
    await load(false);
  }, [load]);

  return { data, loading, error, refresh };
}
