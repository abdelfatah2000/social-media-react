import { AuthProvider } from "../features/auth/context/AuthContext";
import { AppRouter } from "./router";
import { ToastProvider } from "@heroui/react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      retry: 1,
      staleTime: 10 * 60 * 1000, // 10 min
      gcTime: 15 * 60 * 1000, // garbage collector 15 min (remove data from cache)
      refetchOnReconnect: true,
    },
  },
});
function App() {
  return (
    <>
      <QueryClientProvider client={queryClient}>
        <ReactQueryDevtools initialIsOpen={false} />
        <AuthProvider>
          <ToastProvider placement="bottom end" />
          <AppRouter />
        </AuthProvider>
      </QueryClientProvider>
    </>
  );
}

export default App;
