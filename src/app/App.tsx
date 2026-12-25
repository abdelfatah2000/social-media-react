import { AuthProvider } from "../features/auth/context/AuthContext";
import { AppRouter } from "./router";
import { ToastProvider } from "@heroui/react";
function App() {
  return (
    <>
      <AuthProvider>
        <ToastProvider placement="bottom end" />
        <AppRouter />
      </AuthProvider>
    </>
  );
}

export default App;
