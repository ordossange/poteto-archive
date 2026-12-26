"use client";

import { ReactNode } from "react";

export default function Theme({ children }: { children: ReactNode }) {
  return (
    <>
      <style jsx>{`
        #theme {
          background-color: rgb(0 255 0);
        }
      `}</style>
      <div id="theme">{children}</div>
    </>
  );
}
