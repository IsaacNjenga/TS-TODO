import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App";
import { NotificationProvider } from "./contexts/NotificationContext/NotificationProvider";
import { AuthProvider } from "./contexts/AuthContext/AuthProvider";
import { SidebarProvider } from "./components/ui/sidebar";
import { UserProvider } from "./contexts/UserContext/UserProvider";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <AuthProvider>
      <UserProvider>
        <NotificationProvider>
          <SidebarProvider>
            <main className="flex-1 overflow-auto">
              <App />
            </main>
          </SidebarProvider>
        </NotificationProvider>
      </UserProvider>
    </AuthProvider>
  </StrictMode>,
);
