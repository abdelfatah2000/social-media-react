import AuthComponent from "../Auth";
import AuthTabs from "../../features/auth/components/AuthTabs";

export default function AuthLayout() {
  
  return (
    <>
      <main className="min-h-screen bg-primary-light px-4 py-8 sm:py-12 lg:flex lg:items-center">
        <div className="mx-auto flex w-full max-w-6xl flex-col items-center gap-6 sm:gap-8 lg:flex-row">
          <AuthComponent />
          <AuthTabs />
        </div>
      </main>
    </>
  );
}
