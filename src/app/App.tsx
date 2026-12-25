import { AppRouter } from "./router";
import { ToastProvider } from "@heroui/react";
function App() {
  return (
    <>
      <ToastProvider placement="bottom end"/>
      <AppRouter />
    </>
  );
}

export default App;
