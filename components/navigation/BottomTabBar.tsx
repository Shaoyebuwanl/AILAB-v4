import Link from "next/link";

type TabKey = "home" | "groups" | "progress" | "profile" | "super";

type BottomTabBarProps = {
  activeTab: TabKey;
};

const tabs: { key: TabKey; label: string; icon: string; href?: string }[] = [
  { key: "home", label: "Home", icon: "🏠", href: "/" },
  { key: "groups", label: "Groups", icon: "💬", href: "/groups" },
  { key: "progress", label: "Progress", icon: "📈", href: "/progress" },
  { key: "profile", label: "Profile", icon: "👤", href: "/profile" },
  { key: "super", label: "Super", icon: "✨", href: "/super" },
];

export default function BottomTabBar({ activeTab }: BottomTabBarProps) {
  return (
    <div className="grid grid-cols-5 gap-1 px-3 py-3">
      {tabs.map((tab) => {
        const active = tab.key === activeTab;
        const className = `flex flex-col items-center justify-center gap-1 rounded-[20px] py-2 transition ${
          active
            ? "bg-[linear-gradient(135deg,#f5f3ff_0%,#eef2ff_100%)] shadow-[var(--app-shadow-soft)]"
            : "bg-transparent"
        }`;
        const content = (
          <>
            <span className={`text-[19px] ${active ? "scale-105" : "opacity-75"}`}>
              {tab.icon}
            </span>
            <span
              className={`text-[11px] font-extrabold ${
                active ? "text-[var(--app-accent-strong)]" : "text-[var(--app-text-faint)]"
              }`}
            >
              {tab.label}
            </span>
          </>
        );

        if (tab.href) {
          return (
            <Link key={tab.key} href={tab.href} className={className}>
              {content}
            </Link>
          );
        }

        return (
          <button key={tab.key} type="button" className={className}>
            {content}
          </button>
        );
      })}
    </div>
  );
}
