export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="fixed inset-0 flex items-center justify-center bg-[color:var(--page-background)] text-[color:var(--foreground)]">
      <div className="w-full max-w-screen-sm px-4 sm:px-6">
        {children}
      </div>
    </div>
  )
}