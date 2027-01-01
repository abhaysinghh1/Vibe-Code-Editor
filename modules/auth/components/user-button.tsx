"use client";
import React, { useState } from "react";
import Link from "next/link";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import {
  BookOpen,
  Calendar,
  Check,
  Copy,
  Home,
  LayoutDashboard,
  LogOut,
  ShieldCheck,
} from "lucide-react";
import { signOut } from "next-auth/react";
import { useCurrentUser } from "../hooks/use-current-user";

function getInitials(name?: string | null, email?: string | null): string {
  if (name) {
    const parts = name.trim().split(/\s+/);
    return parts
      .slice(0, 2)
      .map((p) => p[0]?.toUpperCase() ?? "")
      .join("");
  }
  return email?.[0]?.toUpperCase() ?? "U";
}

function formatProvider(provider?: string): string {
  if (!provider) return "OAuth";
  if (provider.toLowerCase() === "github") return "GitHub";
  if (provider.toLowerCase() === "google") return "Google";
  return provider.charAt(0).toUpperCase() + provider.slice(1);
}

function formatJoinedDate(isoDate?: string): string | null {
  if (!isoDate) return null;
  const date = new Date(isoDate);
  if (Number.isNaN(date.getTime())) return null;
  return date.toLocaleDateString("en-US", { month: "short", year: "numeric" });
}

const UserButton = () => {
  const user = useCurrentUser();
  const [copiedId, setCopiedId] = useState(false);

  if (!user) {
    return (
      <Button asChild size="sm" variant="outline">
        <Link href="/auth/sign-in">Sign In</Link>
      </Button>
    );
  }

  const initials = getInitials(user.name, user.email);
  const providerLabel = formatProvider(user.provider);
  const joinedLabel = formatJoinedDate(user.createdAt);

  const handleCopyId = async (e: Event) => {
    e.preventDefault();
    if (!user.id) return;
    try {
      await navigator.clipboard.writeText(user.id);
      setCopiedId(true);
      setTimeout(() => setCopiedId(false), 1500);
    } catch {
      // Clipboard API may be unavailable in insecure contexts
    }
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button
          type="button"
          className={cn(
            "relative rounded-full outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
          )}
          aria-label="Open account menu"
        >
          <Avatar className="h-8 w-8 border border-border">
            <AvatarImage
              src={user.image ?? undefined}
              alt={user.name ?? "User"}
            />
            <AvatarFallback className="bg-primary text-primary-foreground text-xs font-semibold">
              {initials}
            </AvatarFallback>
          </Avatar>
        </button>
      </DropdownMenuTrigger>

      <DropdownMenuContent align="end" className="w-68 p-1.5">
        {/* Profile Header */}
        <DropdownMenuLabel className="p-2 font-normal">
          <div className="flex items-start gap-3">
            <Avatar className="h-10 w-10 border border-border shrink-0">
              <AvatarImage
                src={user.image ?? undefined}
                alt={user.name ?? "User"}
              />
              <AvatarFallback className="bg-primary text-primary-foreground text-sm font-semibold">
                {initials}
              </AvatarFallback>
            </Avatar>
            <div className="min-w-0 flex-1 space-y-1">
              <p className="text-sm font-semibold leading-none truncate">
                {user.name || "Developer"}
              </p>
              {user.email && (
                <p className="text-xs text-muted-foreground truncate">
                  {user.email}
                </p>
              )}
              <div className="flex flex-wrap items-center gap-1.5 pt-1">
                <Badge
                  variant="secondary"
                  className="text-[10px] px-1.5 py-0 h-4 gap-1 font-medium"
                >
                  <ShieldCheck className="h-3 w-3" />
                  {providerLabel}
                </Badge>
                {joinedLabel && (
                  <span className="inline-flex items-center gap-1 text-[10px] text-muted-foreground">
                    <Calendar className="h-3 w-3" />
                    Joined {joinedLabel}
                  </span>
                )}
              </div>
            </div>
          </div>
        </DropdownMenuLabel>

        <DropdownMenuSeparator />

        {/* Navigation Links */}
        <DropdownMenuGroup>
          <DropdownMenuItem asChild className="cursor-pointer">
            <Link href="/dashboard">
              <LayoutDashboard className="h-4 w-4" />
              <span>Dashboard</span>
            </Link>
          </DropdownMenuItem>
          <DropdownMenuItem asChild className="cursor-pointer">
            <Link href="/">
              <Home className="h-4 w-4" />
              <span>Home</span>
            </Link>
          </DropdownMenuItem>
          <DropdownMenuItem asChild className="cursor-pointer">
            <Link href="/docs">
              <BookOpen className="h-4 w-4" />
              <span>Documentation</span>
            </Link>
          </DropdownMenuItem>
        </DropdownMenuGroup>

        <DropdownMenuSeparator />

        {/* Account ID (copyable) */}
        <DropdownMenuItem
          className="cursor-pointer justify-between text-xs text-muted-foreground"
          onSelect={handleCopyId}
        >
          <span className="truncate font-mono">
            ID: {user.id.slice(0, 12)}…
          </span>
          {copiedId ? (
            <Check className="h-3.5 w-3.5 text-green-500 shrink-0" />
          ) : (
            <Copy className="h-3.5 w-3.5 shrink-0" />
          )}
        </DropdownMenuItem>

        <DropdownMenuSeparator />

        {/* Sign Out */}
        <DropdownMenuItem
          variant="destructive"
          className="cursor-pointer"
          onSelect={async (e) => {
            e.preventDefault();
            await signOut({ redirectTo: "/auth/sign-in" });
          }}
        >
          <LogOut className="h-4 w-4" />
          <span>Log out</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export default UserButton;
