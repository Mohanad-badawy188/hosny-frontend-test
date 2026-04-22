"use client";

import { useEffect } from "react";
import {
  clearStoredAccessToken,
  initClientAuthSession,
} from "@/lib/client-auth";

export default function AuthSessionBootstrap() {
  useEffect(() => {
    const bootstrap = async () => {
      try {
        await initClientAuthSession();
      } catch {
        clearStoredAccessToken();
      }
    };

    void bootstrap();
  }, []);

  return null;
}
