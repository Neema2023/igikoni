import BrowseSidebar from "@/components/BrowseSidebar";

export default function BrowseLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-8 lg:grid lg:grid-cols-[16rem_minmax(0,1fr)] lg:gap-10">
      <BrowseSidebar />
      <div className="min-w-0">{children}</div>
    </div>
  );
}
