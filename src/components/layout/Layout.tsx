import { Outlet } from "react-router-dom";
import Header from "./Header";

export default function Layout() {
  return (
    <div>
      <Header />
      <main style={{ maxWidth: 960, margin: "0 auto", padding: 24 }}>
        <Outlet />
      </main>
    </div>
  );
}