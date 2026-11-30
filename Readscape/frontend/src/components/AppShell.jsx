import { Outlet } from "react-router-dom";
import Navbar from "./Navbar";
import ReadscapeChatbot from "./ReadscapeChatbot";

function AppShell() {
  return (
    <div className="app-shell">
      <Navbar />

      <main>
  <Outlet />
</main>

<ReadscapeChatbot />
    </div>
  );
}

export default AppShell;