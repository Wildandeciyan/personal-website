import LoginForm from "@/components/admin/LoginForm";

export default function LoginPage() {
  return (
    <main className="min-h-screen flex items-center justify-center p-gutter-md">
      <div className="w-full max-w-sm p-gutter-xl card flex flex-col gap-gutter-lg">
        <div className="flex flex-col gap-gutter-xs">
          <span className="font-label text-label-md text-cyan-accent">ADMIN</span>
          <h1 className="font-headline text-headline-md text-on-surface">Sign in</h1>
        </div>
        <LoginForm />
      </div>
    </main>
  );
}
