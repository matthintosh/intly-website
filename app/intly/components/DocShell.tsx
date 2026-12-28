import { PropsWithChildren } from "react";
import { Navbar } from "./Navbar";
import { SiteFooter } from "./brand";

/** Layout for the long-form pages: legal notice, privacy policy, support. */
export function DocShell({ children }: PropsWithChildren) {
  return (
    <>
      <Navbar />
      <main className="mx-auto max-w-[42rem] px-5 pb-24 pt-12 sm:px-8 sm:pt-16">{children}</main>
      <SiteFooter />
    </>
  );
}
