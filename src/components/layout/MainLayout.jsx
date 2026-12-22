import { Outlet } from "react-router-dom";

import AnnouncementBar from "./AnnouncementBar";
import Header from "./Header";
import Footer from "./Footer";
import "./MainLayout.css";

function MainLayout() {
  return (
    <div className="app-layout">
      <AnnouncementBar />

      <Header />

      <main className="main-content">
        <Outlet />
      </main>

      <Footer />
    </div>
  );
}

export default MainLayout;
