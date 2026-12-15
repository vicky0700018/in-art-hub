import { createFileRoute, Link } from "@tanstack/react-router";
import { DEMO_ADMIN } from "@/lib/data";
import { btn } from "@/components/site/ui";
export const Route = createFileRoute("/admin/login")({ head: () => ({ meta: [{ title: "Admin Login | IN ART HUB LLP" }] }), component: Page });
function Page() {
  return (<div className="flex min-h-screen items-center justify-center bg-muted p-6"><div className="max-w-md rounded-2xl bg-card p-8 text-center shadow-luxe">
    <h1 className="text-4xl">Admin Panel</h1><p className="mt-3 text-muted-foreground">The admin dashboard is not built yet.</p>
    <p className="mt-4 text-sm">Demo credentials: {DEMO_ADMIN.email}</p><Link to="/" className={`${btn.primary} mt-6`}>Back to site</Link></div></div>);
}
