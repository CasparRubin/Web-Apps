"use client";

import { Menu } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import * as React from "react";

import { GitHubIcon, HelvetyIdentifier } from "@/components/brand/helvety-mark";
import { InstallAppButton } from "@/components/layout/install-app-button";
import { LocalPrivacyBadge } from "@/components/layout/local-privacy-badge";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { GITHUB_ORG_URL } from "@/lib/config";
import { cn } from "@/lib/utils";
import { getWebTool } from "@/lib/web-tools";

export function SiteNavbar() {
  const pathname = usePathname();
  const [open, setOpen] = React.useState(false);

  const tool = getWebTool(pathname);

  const isActive = (href: string) =>
    pathname === href || pathname.startsWith(`${href}/`);
  const links = [
    {
      href: "/solutions",
      label: "Solutions",
      // The browser tools live outside /solutions but belong to it.
      active: isActive("/solutions") || tool !== undefined,
    },
    { href: "/about", label: "About", active: isActive("/about") },
  ];

  return (
    <header className="border-border bg-background/85 sticky top-0 z-50 h-14 w-full shrink-0 border-b backdrop-blur-md">
      <div
        className={cn(
          "mx-auto flex h-full w-full items-center justify-between px-4 sm:px-6",
          tool ? "max-w-[2000px]" : "max-w-7xl"
        )}
      >
        <div className="flex items-center gap-6">
          <Link
            href="/"
            className="flex items-center gap-2.5 text-sm font-semibold tracking-tight transition-opacity hover:opacity-85"
          >
            <HelvetyIdentifier className="border-border/60 size-6 shrink-0 rounded-[4px] border shadow-2xs" />
            <span>Helvety</span>
          </Link>

          <nav
            aria-label="Main navigation"
            className="hidden items-center gap-1 md:flex"
          >
            {links.map(({ href, label, active }) => (
              <Link
                key={href}
                href={href}
                aria-current={pathname === href ? "page" : undefined}
                className={cn(
                  "hover:bg-muted hover:text-foreground focus-visible:ring-ring/50 inline-flex h-8 items-center rounded-md px-2.5 text-sm font-medium transition-colors outline-none focus-visible:ring-3",
                  active ? "text-foreground" : "text-muted-foreground"
                )}
              >
                {label}
              </Link>
            ))}
          </nav>
        </div>

        <div className="flex items-center gap-1.5">
          {tool ? (
            <>
              <InstallAppButton key={tool.path} tool={tool} />
              <LocalPrivacyBadge />
            </>
          ) : null}

          <Button
            variant="ghost"
            size="icon-sm"
            nativeButton={false}
            render={
              <a
                href={GITHUB_ORG_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Helvety on GitHub"
              />
            }
          >
            <GitHubIcon className="size-4" />
          </Button>

          <ThemeToggle />

          <div className="md:hidden">
            <Sheet open={open} onOpenChange={setOpen}>
              <SheetTrigger
                render={
                  <Button
                    variant="ghost"
                    size="icon-sm"
                    aria-label="Open menu"
                  />
                }
              >
                <Menu className="size-4" />
              </SheetTrigger>
              <SheetContent side="right" className="w-72">
                <SheetHeader>
                  <SheetTitle className="flex items-center gap-2 text-left">
                    <HelvetyIdentifier className="size-5 rounded-[3px]" />
                    Helvety
                  </SheetTitle>
                </SheetHeader>
                <nav
                  aria-label="Mobile navigation"
                  className="flex flex-col gap-1 px-2 pb-6"
                >
                  {links.map(({ href, label, active }) => (
                    <Link
                      key={href}
                      href={href}
                      onClick={() => setOpen(false)}
                      aria-current={pathname === href ? "page" : undefined}
                      className={cn(
                        "rounded-md px-3 py-2.5 text-sm transition-colors",
                        active
                          ? "bg-muted text-foreground font-medium"
                          : "text-muted-foreground hover:bg-muted/60 hover:text-foreground"
                      )}
                    >
                      {label}
                    </Link>
                  ))}
                </nav>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
}
