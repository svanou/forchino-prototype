import { AccountShell } from "@/components/account/AccountShell";

export default function Layout({ children }: LayoutProps<"/account">) {
  return <AccountShell>{children}</AccountShell>;
}
