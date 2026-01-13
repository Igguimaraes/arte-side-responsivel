import { Outlet } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";
const MainLayout = () => {
  return (
    <>
      <Header />
      <div className="layout">
        <main className="layout__content">
          <Outlet />
        </main>
        <Footer />
      </div>
    </>
  );
};

export default MainLayout;
