"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import Image from "next/image";
import {
  LayoutDashboard,
  Package,
  Layers,
  Tag,
  ShoppingBag,
  Star,
  FileText,
  MessageSquareQuote,
  Settings,
  Sliders,
  Image as ImageIcon,
  LogOut,
  ExternalLink,
  Menu,
  X,
  Bell,
  Check,
  CheckCheck,
  RefreshCw,
} from "lucide-react";
import { useState, useEffect, useRef } from "react";
import {
  logoutAdminAction,
  getAdminNotificationsAction,
  markNotificationReadAction,
  markAllNotificationsReadAction,
  clearStorefrontCacheAction,
} from "@/app/actions/admin.actions";

function formatTimeAgo(dateString) {
  if (!dateString) return "";
  const date = new Date(dateString);
  const now = new Date();
  const diffInSec = Math.floor((now - date) / 1000);
  if (diffInSec < 60) return "Just now";
  const diffInMin = Math.floor(diffInSec / 60);
  if (diffInMin < 60) return `${diffInMin}m ago`;
  const diffInHours = Math.floor(diffInMin / 60);
  if (diffInHours < 24) return `${diffInHours}h ago`;
  const diffInDays = Math.floor(diffInHours / 24);
  return `${diffInDays}d ago`;
}

const navItems = [
  { label: "Dashboard", href: "/admin", icon: LayoutDashboard },
  { label: "Products", href: "/admin/products", icon: Package },
  { label: "Categories", href: "/admin/categories", icon: Layers },
  { label: "Brands", href: "/admin/brands", icon: Tag },
  { label: "Hero Banners", href: "/admin/hero", icon: Sliders },
  { label: "Media Library", href: "/admin/media", icon: ImageIcon },
  { label: "Orders", href: "/admin/orders", icon: ShoppingBag },
  { label: "Reviews", href: "/admin/reviews", icon: Star },
  { label: "Blog", href: "/admin/blog", icon: FileText },
  { label: "Testimonials", href: "/admin/testimonials", icon: MessageSquareQuote },
  { label: "Settings", href: "/admin/settings", icon: Settings },
];

export default function AdminShell({ children }) {
  const pathname = usePathname();
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [notifications, setNotifications] = useState({ unreadCount: 0, badges: {}, notifications: [] });
  const [notifOpen, setNotifOpen] = useState(false);
  const [cacheClearing, setCacheClearing] = useState(false);
  const notifRef = useRef(null);

  const isLoginPage = pathname === "/admin/login";

  useEffect(() => {
    if (isLoginPage) return;
    let isMounted = true;

    // Fetch initial counts once on mount
    getAdminNotificationsAction()
      .then((data) => {
        if (isMounted && data) setNotifications(data);
      })
      .catch(() => {});

    return () => {
      isMounted = false;
    };
  }, [isLoginPage]);

  // Click outside to close notifications dropdown
  useEffect(() => {
    function handleClickOutside(e) {
      if (notifRef.current && !notifRef.current.contains(e.target)) {
        setNotifOpen(false);
      }
    }
    if (notifOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [notifOpen]);

  async function handleMarkAsRead(id) {
    // Optimistic update
    setNotifications((prev) => ({
      ...prev,
      unreadCount: Math.max(0, (prev.unreadCount || 1) - 1),
      notifications: (prev.notifications || []).map((n) =>
        n.id === id ? { ...n, isRead: true } : n
      ),
    }));

    try {
      await markNotificationReadAction(id);
    } catch {
      // ignore
    }
  }

  async function handleMarkAllAsRead() {
    // Optimistic update
    setNotifications((prev) => ({
      ...prev,
      unreadCount: 0,
      notifications: (prev.notifications || []).map((n) => ({ ...n, isRead: true })),
    }));

    try {
      await markAllNotificationsReadAction();
    } catch {
      // ignore
    }
  }

  async function handleLogout() {
    await logoutAdminAction();
    router.push("/admin/login");
    router.refresh();
  }

  async function handleClearStorefrontCache() {
    setCacheClearing(true);
    try {
      await clearStorefrontCacheAction();
      router.refresh();
    } finally {
      setCacheClearing(false);
    }
  }

  function renderNotificationMenu() {
    const unreadCount = notifications.unreadCount || 0;
    const list = notifications.notifications || [];

    return (
      <div className="relative" ref={notifRef}>
        <button
          onClick={() => setNotifOpen(!notifOpen)}
          className="relative p-2 text-gray-500 hover:text-gray-900 rounded-md hover:bg-gray-100 transition-colors focus:outline-none"
          title="Notifications"
          aria-label="Toggle notifications"
          aria-expanded={notifOpen}
        >
          <Bell size={18} />
          {unreadCount > 0 && (
            <span className="absolute top-1.5 right-1.5 flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500" />
            </span>
          )}
        </button>

        {notifOpen && (
          <div className="absolute right-0 mt-2 w-80 sm:w-96 bg-white rounded-xl shadow-2xl border border-gray-200 z-50 overflow-hidden">
            {/* Header */}
            <div className="flex items-center justify-between px-4 py-3 bg-gray-50/90 border-b border-gray-100">
              <div className="flex items-center gap-2">
                <span className="font-semibold text-xs text-gray-900">Notifications</span>
                {unreadCount > 0 ? (
                  <span className="px-2 py-0.5 text-[10px] font-semibold bg-red-100 text-red-700 rounded-full">
                    {unreadCount} unread
                  </span>
                ) : (
                  <span className="px-2 py-0.5 text-[10px] text-gray-500 bg-gray-100 rounded-full">
                    All caught up
                  </span>
                )}
              </div>

              {unreadCount > 0 && (
                <button
                  onClick={handleMarkAllAsRead}
                  className="inline-flex items-center gap-1 text-[11px] font-medium text-[var(--color-gold)] hover:underline cursor-pointer"
                >
                  <CheckCheck size={13} />
                  <span>Mark all read</span>
                </button>
              )}
            </div>

            {/* List */}
            <div className="max-h-80 overflow-y-auto divide-y divide-gray-100">
              {list.length === 0 ? (
                <div className="py-8 px-4 text-center">
                  <Bell size={22} className="mx-auto text-gray-300 mb-2" />
                  <p className="text-xs text-gray-500 font-medium">No notifications</p>
                  <p className="text-[11px] text-gray-400 mt-0.5">
                    Orders and customer reviews will appear here.
                  </p>
                </div>
              ) : (
                list.map((item) => {
                  const isUnread = !item.isRead;
                  return (
                    <div
                      key={item.id}
                      onClick={() => {
                        if (isUnread) handleMarkAsRead(item.id);
                        if (item.link) {
                          router.push(item.link);
                          setNotifOpen(false);
                        }
                      }}
                      className={`group relative flex items-start gap-3 p-3.5 transition-colors cursor-pointer ${
                        isUnread ? "bg-amber-50/40 hover:bg-amber-50/70" : "hover:bg-gray-50"
                      }`}
                    >
                      {/* Icon */}
                      <div
                        className={`h-7 w-7 rounded-full flex items-center justify-center shrink-0 text-xs font-semibold mt-0.5 ${
                          item.type === "NEW_ORDER"
                            ? "bg-emerald-100 text-emerald-700"
                            : item.type === "NEW_REVIEW"
                            ? "bg-amber-100 text-amber-700"
                            : "bg-gray-100 text-gray-700"
                        }`}
                      >
                        {item.type === "NEW_ORDER" ? (
                          <ShoppingBag size={13} />
                        ) : item.type === "NEW_REVIEW" ? (
                          <Star size={13} />
                        ) : (
                          <Bell size={13} />
                        )}
                      </div>

                      {/* Text */}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between gap-1">
                          <p
                            className={`text-xs ${
                              isUnread ? "font-semibold text-gray-900" : "font-medium text-gray-700"
                            } truncate`}
                          >
                            {item.title}
                          </p>
                          <span className="text-[10px] text-gray-400 shrink-0">
                            {formatTimeAgo(item.createdAt)}
                          </span>
                        </div>
                        <p className="text-[11px] text-gray-500 line-clamp-2 mt-0.5">
                          {item.message}
                        </p>
                      </div>

                      {/* Individual mark-as-read checkmark */}
                      {isUnread && (
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            handleMarkAsRead(item.id);
                          }}
                          title="Mark as read"
                          className="opacity-0 group-hover:opacity-100 p-1 text-gray-400 hover:text-[var(--color-gold)] hover:bg-white rounded-full transition-opacity shrink-0 cursor-pointer"
                        >
                          <Check size={13} />
                        </button>
                      )}
                    </div>
                  );
                })
              )}
            </div>

            {/* Quick links footer */}
            <div className="p-2.5 bg-gray-50/80 border-t border-gray-100 grid grid-cols-2 gap-2 text-center text-[11px] font-medium text-gray-600">
              <Link
                href="/admin/orders"
                onClick={() => setNotifOpen(false)}
                className="py-1 px-2 rounded-sm hover:bg-white hover:text-gray-900 transition-colors"
              >
                All Orders ({notifications.badges?.pendingOrders || 0})
              </Link>
              <Link
                href="/admin/reviews"
                onClick={() => setNotifOpen(false)}
                className="py-1 px-2 rounded-sm hover:bg-white hover:text-gray-900 transition-colors"
              >
                Pending Reviews ({notifications.badges?.pendingReviews || 0})
              </Link>
            </div>
          </div>
        )}
      </div>
    );
  }

  // Do not render shell for login page
  if (isLoginPage) {
    return <>{children}</>;
  }

  return (
    <div className="min-h-screen bg-[#F8F9FA] flex flex-col md:flex-row text-gray-800">
      {/* Mobile Top Header */}
      <header className="md:hidden bg-white border-b border-gray-200 px-4 py-3 flex items-center justify-between sticky top-0 z-40 shadow-xs">
        <Link href="/admin" className="flex items-center gap-2.5">
          <Image
            src="/images/logoonlyicon.png"
            alt="Admin"
            width={32}
            height={32}
            className="h-8 w-8 object-contain"
          />
          <span className="font-serif font-semibold tracking-wide text-base">Store Admin</span>
        </Link>
        <div className="flex items-center gap-1.5">
          {renderNotificationMenu()}
          <button
            onClick={handleClearStorefrontCache}
            disabled={cacheClearing}
            className="p-2 text-gray-500 hover:text-gray-900 rounded-md hover:bg-gray-100 transition-colors disabled:opacity-50"
            title="Sync storefront cache"
            aria-label="Sync storefront cache"
          >
            <RefreshCw size={18} className={cacheClearing ? "animate-spin" : ""} />
          </button>
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="p-1.5 rounded-sm hover:bg-gray-100 text-gray-600"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </header>

      {/* Sidebar Backdrop for Mobile */}
      {mobileOpen && (
        <div
          className="fixed inset-0 bg-black/40 z-40 md:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed md:sticky top-0 left-0 h-screen w-64 bg-white border-r border-gray-200 flex flex-col z-50 transition-transform duration-300 ease-in-out ${
          mobileOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"
        }`}
      >
        {/* Brand */}
        <div className="p-5 border-b border-gray-100 flex items-center gap-3">
          <Link href="/admin" className="flex items-center gap-3">
            <Image
              src="/images/logoonlyicon.png"
              alt="Premium Perfume Store"
              width={36}
              height={36}
              className="h-9 w-9 object-contain"
            />
            <div>
              <h2 className="font-serif text-sm font-semibold tracking-wide text-gray-900 leading-tight">
                Premium Perfumes
              </h2>
              <span className="text-[10px] uppercase tracking-wider text-[var(--color-gold)] font-medium">
                Admin Console
              </span>
            </div>
          </Link>
        </div>

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive =
              item.href === "/admin"
                ? pathname === "/admin"
                : pathname.startsWith(item.href);

            const badgeCount =
              item.label === "Orders"
                ? notifications.badges?.pendingOrders
                : item.label === "Reviews"
                ? notifications.badges?.pendingReviews
                : 0;

            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={`flex items-center justify-between px-3.5 py-2.5 rounded-sm text-xs font-medium tracking-wide transition-all ${
                  isActive
                    ? "bg-[var(--color-charcoal)] text-white shadow-xs"
                    : "text-gray-600 hover:text-gray-900 hover:bg-gray-100"
                }`}
              >
                <div className="flex items-center gap-3">
                  <Icon
                    size={17}
                    className={isActive ? "text-[var(--color-gold-light)]" : "text-gray-500"}
                  />
                  <span>{item.label}</span>
                </div>
                {badgeCount > 0 && (
                  <span
                    className={`px-1.5 py-0.5 text-[10px] font-semibold rounded-full ${
                      isActive
                        ? "bg-[var(--color-gold)] text-white"
                        : "bg-red-100 text-red-700"
                    }`}
                  >
                    {badgeCount}
                  </span>
                )}
              </Link>
            );
          })}
        </nav>

        {/* Bottom Actions */}
        <div className="p-4 border-t border-gray-100 space-y-2">
          <Link
            href="/"
            target="_blank"
            className="flex items-center gap-2.5 px-3 py-2 text-xs font-medium text-gray-600 hover:text-[var(--color-gold)] hover:bg-gray-50 rounded-sm transition-colors"
          >
            <ExternalLink size={15} />
            <span>View Live Store</span>
          </Link>
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-2.5 px-3 py-2 text-xs font-medium text-red-600 hover:bg-red-50 rounded-sm transition-colors text-left"
          >
            <LogOut size={15} />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Desktop Topbar */}
        <header className="hidden md:flex bg-white border-b border-gray-200 h-16 px-8 items-center justify-between sticky top-0 z-30">
          <div className="flex items-center gap-2 text-xs text-gray-500">
            <span>Admin</span>
            <span>/</span>
            <span className="text-gray-900 font-medium capitalize">
              {pathname === "/admin"
                ? "Dashboard"
                : pathname.split("/")[2] || "Overview"}
            </span>
          </div>

          <div className="flex items-center gap-4">
            {renderNotificationMenu()}
            <button
              onClick={handleClearStorefrontCache}
              disabled={cacheClearing}
              className="p-2 text-gray-500 hover:text-gray-900 rounded-md hover:bg-gray-100 transition-colors disabled:opacity-50"
              title="Sync storefront cache"
              aria-label="Sync storefront cache"
            >
              <RefreshCw size={18} className={cacheClearing ? "animate-spin" : ""} />
            </button>
            <div className="h-4 w-px bg-gray-200" />
            <span className="text-xs text-gray-600 font-medium">
              admin@premiumperfumestore.com
            </span>
          </div>
        </header>

        {/* Page Body */}
        <main className="flex-1 p-5 md:p-8 overflow-x-hidden">{children}</main>
      </div>
    </div>
  );
}
