import { PropsWithChildren } from "react";
import { DocShell } from "../components/DocShell";

export default function Layout({ children }: PropsWithChildren) {
  return <DocShell>{children}</DocShell>;
}
