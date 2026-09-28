"use client";

import dynamic from "next/dynamic";

// Leaflet touches `window` at module load time, so it can't be evaluated
// during SSR — load it client-only via a "use client" boundary, the same
// pattern used for other browser-only widgets in this codebase.
const PresenceMap = dynamic(() => import("./presence-map"), { ssr: false });

export default PresenceMap;
