export default function AuthLayout({ children }: LayoutProps<"/[locale]">) {
  return <main className="min-h-screen w-full">{children}</main>;
}
