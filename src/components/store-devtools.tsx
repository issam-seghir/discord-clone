"use client";

import { useStore } from "@/store/store";
import { useEffect } from "react";

/** React runs effects twice in Strict Mode; a second `createRoot` would warn. */
let mounted = false;

/**
 * Mounts the `simple-zustand-devtools` panel after hydration.
 *
 * This must not run at module scope: creating any other React root *before* the
 * app root hydrates makes React mark `document` as already listening, so Next's
 * `hydrateRoot(document)` skips attaching its delegated events and every click
 * handler in the app silently stops firing. Next 16.5 hydrates on `document`,
 * which is why the module-scope mount broke the whole dev UI.
 */
export function StoreDevtools() {
	useEffect(() => {
		if (process.env.NODE_ENV !== "development" || mounted) return;
		mounted = true;

		void import("simple-zustand-devtools").then(({ mountStoreDevtool }) =>
			mountStoreDevtool("store", useStore)
		);
	}, []);

	return null;
}
