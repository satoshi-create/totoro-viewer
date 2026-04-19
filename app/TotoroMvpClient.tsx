"use client";

import dynamic from "next/dynamic";

const TotoroMvp = dynamic(
  () => import("@/src/components/totoro/TotoroMvp").then((m) => ({ default: m.TotoroMvp })),
  {
    ssr: false,
    loading: () => <div className="min-h-dvh w-full bg-black" aria-hidden />,
  },
);

export function TotoroMvpClient() {
  return <TotoroMvp />;
}
