"use client";
import { Suspense, useContext, useState } from "react";
import Link from "next/link";
import {
  ChevronDown,
  Headset,
  Heart,
  Mail,
  Menu,
  Phone,
  Search,
  ShoppingBasket,
  ShoppingCart,
  Truck,
  UserRound,
  UsersRound,
  Gift,
  X,
} from "lucide-react";
import type { Locale } from "@/i18n/config";
import { LocaleSwitcher } from "@/components/providers/locale-switcher";
import type { StoreCategory } from "@/api/categories";
import { signOut, useSession } from "next-auth/react";
import { CartContext } from "@/context/CartContextProvider";

type Labels = {
  home: string;
  shop: string;
  categories: string;
  brands: string;
  support: string;
  search: string;
  account: string;
  cart: string;
  wishlist: string;
  announcement: string;
  arrivals: string;
  phone: string;
  email: string;
  signIn: string;
  signUp: string;
  switchLanguage: string;
};
export function StoreHeader({
  locale,
  labels,
  categories,
  allCategoriesLabel,
  categoryNames,
}: {
  locale: Locale;
  labels: Labels;
  categories: StoreCategory[];
  allCategoriesLabel: string;
  categoryNames: Record<string, string>;
}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const prefix = "/" + locale;
  const { numCartItems } = useContext(CartContext);
  const navItems = [
    [labels.home, prefix],
    [labels.shop, prefix + "/products"],
    [labels.brands, prefix + "/brands"],
  ] as const;
  const categoryMenuSlugs = [
    "electronics",
    "women's-fashion",
    "men's-fashion",
    "beauty-and-health",
  ];
  const categoryMenu = categoryMenuSlugs
    .map((slug) => categories.find((category) => category.slug === slug))
    .filter((category): category is StoreCategory => Boolean(category));

  const data = useSession();

  function handleLogout() {
    signOut({ callbackUrl: prefix + "/login" });
  }
  return (
    <>
      <div className="store-announcement hidden border-b border-[#e9ecef] bg-white text-[11px] text-[#555] md:block">
        <div className="mx-auto flex max-w-[1800px] items-center justify-between gap-4 px-5 py-2">
          <div className="flex items-center gap-6">
            <span className="inline-flex items-center gap-2">
              <Truck size={14} className="text-primary" />
              {labels.announcement}
            </span>
            <span className="inline-flex items-center gap-2">
              <Gift size={14} className="text-primary" />
              {labels.arrivals}
            </span>
          </div>
          <div className="flex items-center gap-4">
            <a
              href="tel:+18001234567"
              className="inline-flex items-center gap-1.5"
            >
              <Phone size={13} />
              {labels.phone}
            </a>
            <a
              href="mailto:support@freshcart.com"
              className="inline-flex items-center gap-1.5 border-s border-border ps-4"
            >
              <Mail size={13} />
              {labels.email}
            </a>
            {data.status === "authenticated" ? (
              <h3>hi {data.data.user?.name}</h3>
            ) : (
              <>
                <Link
                  href={prefix + "/login"}
                  className="border-s border-border ps-4"
                >
                  {labels.signIn}
                </Link>
                <Link href={prefix + "/signup"}>{labels.signUp}</Link>
              </>
            )}
          </div>
        </div>
      </div>
      <header className="sticky top-0 z-40 border-b border-[#e8eaed] bg-white">
        <div className="mx-auto flex min-h-16 max-w-[1800px] items-center gap-4 px-4 sm:px-5 lg:min-h-[74px]">
          <Link
            href={prefix}
            className="flex shrink-0 items-center gap-2 text-[23px] font-bold tracking-tight text-[#202a31]"
            aria-label="FreshCart home"
          >
            <ShoppingBasket className="size-7 text-primary" strokeWidth={2.5} />
            <span>FreshCart</span>
          </Link>
          <form
            action={prefix + "/search"}
            className="hidden h-11 min-w-[190px] max-w-[330px] flex-1 items-center rounded-md border border-[#e6e8eb] bg-[#fbfbfb] ps-4 pe-1 md:flex"
          >
            <input
              name="q"
              className="min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-[#999]"
              placeholder={labels.search}
            />
            <button
              aria-label={labels.search}
              className="flex size-9 shrink-0 items-center justify-center rounded-md bg-primary text-white hover:bg-primary/90"
            >
              <Search size={17} />
            </button>
          </form>
          <nav
            aria-label="Main navigation"
            className="hidden flex-1 items-center justify-center gap-5 text-[14px] text-[#30343b] lg:flex"
          >
            <Link
              className="whitespace-nowrap hover:text-primary"
              href={navItems[0][1]}
            >
              {navItems[0][0]}
            </Link>
            <Link
              className="whitespace-nowrap hover:text-primary"
              href={navItems[1][1]}
            >
              {navItems[1][0]}
            </Link>
            <div className="group relative py-5">
              <Link
                aria-haspopup="true"
                href={prefix + "/categories"}
                className="inline-flex items-center gap-1 whitespace-nowrap transition-colors group-hover:text-primary group-focus-visible:text-primary"
              >
                {labels.categories}
                <ChevronDown
                  size={14}
                  className="transition-transform duration-200 group-hover:rotate-180 group-focus-visible:rotate-180"
                />
              </Link>
              <div className="invisible absolute start-0 top-full z-50 w-[250px] translate-y-1 pt-2 opacity-0 transition duration-150 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100">
                <div className="overflow-hidden rounded-2xl border border-[#edf0f2] bg-white py-2 shadow-[0_12px_32px_#13223020]">
                  <Link
                    href={prefix + "/categories"}
                    className="block px-5 py-3 text-[16px] text-[#536071] transition-colors hover:bg-[#f6faf7] hover:text-primary"
                  >
                    {allCategoriesLabel}
                  </Link>
                  {categoryMenu.map((category) => (
                    <Link
                      key={category.id}
                      href={`${prefix}/categories/${category.id}`}
                      className="block px-5 py-3 text-[16px] text-[#536071] transition-colors hover:bg-[#f6faf7] hover:text-primary"
                    >
                      {categoryNames[category.slug] ?? category.name}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
            <Link
              className="whitespace-nowrap hover:text-primary"
              href={navItems[2][1]}
            >
              {navItems[2][0]}
            </Link>
          </nav>
          <div className="ms-auto hidden shrink-0 items-center gap-3 sm:flex lg:ms-0">
            <Link
              href={prefix + "/contact"}
              className="hidden items-center gap-2 xl:flex"
            >
              <span className="grid size-9 place-items-center rounded-full bg-[#eef8f1] text-primary">
                <Headset size={18} />
              </span>
              <span className="text-[10px] leading-tight text-muted-foreground">
                {labels.support.split("|").map((line) => (
                  <span className="block" key={line}>
                    {line}
                  </span>
                ))}
              </span>
            </Link>
            <Suspense
              fallback={
                <span className="rounded-md border border-border px-3 py-2 text-sm">
                  {labels.switchLanguage}
                </span>
              }
            >
              <LocaleSwitcher locale={locale} label={labels.switchLanguage} />
            </Suspense>
            <Link
              aria-label={labels.wishlist}
              href={prefix + "/wishlist"}
              className="text-[#34383d] hover:text-primary"
            >
              <Heart size={21} />
            </Link>
            <Link
              aria-label={`${labels.cart} (${numCartItems})`}
              href={prefix + "/cart"}
              className="relative grid size-9 place-items-center text-[#34383d] hover:text-primary"
            >
              <ShoppingCart size={22} />
              {numCartItems > 0 && (
                <span className="absolute -end-1 -top-1 grid min-h-4 min-w-4 place-items-center rounded-full bg-red-600 px-1 text-[10px] font-bold leading-none text-white">
                  {numCartItems > 99 ? "99+" : numCartItems}
                </span>
              )}
            </Link>
            {data.status === "authenticated" ? (
              <span onClick={handleLogout}>Logout</span>
            ) : (
              <>
                <Link
                  href={prefix + "/login"}
                  className="hidden h-10 items-center gap-2 rounded-full bg-primary px-4 text-sm font-medium text-white hover:bg-primary/90 lg:inline-flex"
                >
                  <UserRound size={15} />
                  {labels.signIn}
                </Link>
              </>
            )}
          </div>
          <div className="ms-auto flex items-center gap-4 sm:hidden">
            <Link
              aria-label={labels.wishlist}
              href={prefix + "/wishlist"}
              className="text-[#34383d]"
            >
              <Heart size={22} />
            </Link>
            <Link
              aria-label={`${labels.cart} (${numCartItems})`}
              href={prefix + "/cart"}
              className="relative grid size-9 place-items-center text-[#34383d]"
            >
              <ShoppingCart size={22} />
              {numCartItems > 0 && (
                <span className="absolute -end-1 -top-1 grid min-h-4 min-w-4 place-items-center rounded-full bg-red-600 px-1 text-[10px] font-bold leading-none text-white">
                  {numCartItems > 99 ? "99+" : numCartItems}
                </span>
              )}
            </Link>
            <button
              type="button"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen(!menuOpen)}
              className="grid size-10 place-items-center rounded-full bg-primary text-white"
            >
              {menuOpen ? <X size={20} /> : <Menu size={21} />}
            </button>
          </div>
        </div>
        {menuOpen && (
          <div className="border-t border-border bg-white p-4 shadow-lg sm:hidden">
            <form
              action={prefix + "/search"}
              className="mb-3 flex h-11 items-center rounded-md border border-border px-3"
            >
              <input
                name="q"
                placeholder={labels.search}
                className="min-w-0 flex-1 bg-transparent text-sm outline-none"
              />
              <button aria-label={labels.search}>
                <Search size={17} />
              </button>
            </form>
            <nav className="grid gap-1">
              <div className="px-3 py-2">
                <Suspense
                  fallback={
                    <span className="rounded-md border border-border px-3 py-2 text-sm">
                      {labels.switchLanguage}
                    </span>
                  }
                >
                  <LocaleSwitcher
                    locale={locale}
                    label={labels.switchLanguage}
                  />
                </Suspense>
              </div>
              <Link
                onClick={() => setMenuOpen(false)}
                className="rounded-md px-3 py-3 text-sm hover:bg-muted"
                href={navItems[0][1]}
              >
                {navItems[0][0]}
              </Link>
              <Link
                onClick={() => setMenuOpen(false)}
                className="rounded-md px-3 py-3 text-sm hover:bg-muted"
                href={navItems[1][1]}
              >
                {navItems[1][0]}
              </Link>
              <Link
                onClick={() => setMenuOpen(false)}
                className="rounded-md px-3 py-3 text-sm hover:bg-muted"
                href={prefix + "/categories"}
              >
                {labels.categories}
              </Link>
              <Link
                onClick={() => setMenuOpen(false)}
                className="rounded-md px-3 py-3 text-sm hover:bg-muted"
                href={navItems[2][1]}
              >
                {navItems[2][0]}
              </Link>
              <Link
                onClick={() => setMenuOpen(false)}
                className="rounded-md px-3 py-3 text-sm hover:bg-muted"
                href={prefix + "/login"}
              >
                {labels.signIn}
              </Link>
              <Link
                onClick={() => setMenuOpen(false)}
                className="rounded-md px-3 py-3 text-sm hover:bg-muted"
                href={prefix + "/signup"}
              >
                {labels.signUp}
              </Link>
              <Link
                href={prefix + "/contact"}
                className="inline-flex items-center gap-2 px-3 py-3 text-sm"
              >
                <Headset size={16} />
                {labels.support.replace("|", " ")}
              </Link>
            </nav>
          </div>
        )}
      </header>
    </>
  );
}
