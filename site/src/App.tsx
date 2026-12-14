import { lazy, Suspense, useEffect } from "react";
import { matchPath, Navigate, Route, Routes, useLocation } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import ScrollToTop from "./components/ScrollToTop";
import { company, navItems, ui } from "./data/site";
import Home from "./pages/Home";
import AboutIntro from "./pages/about/AboutIntro";
import AboutVision from "./pages/about/AboutVision";
import AboutExecutives from "./pages/about/AboutExecutives";
import AboutWorkplace from "./pages/about/AboutWorkplace";
import BusinessSupply from "./pages/business/BusinessSupply";
import BusinessDelivery from "./pages/business/BusinessDelivery";
import BusinessService from "./pages/business/BusinessService";
import { productPageTitles, productsPath } from "./data/products";
import SupportInquiry from "./pages/support/SupportInquiry";
import SupportAs from "./pages/support/SupportAs";
import SupportResources from "./pages/support/SupportResources";
import SupportNotice from "./pages/support/SupportNotice";
import Careers from "./pages/Careers";

const homeTitle = `${company.name} | LS ELECTRIC 대리점`;
const pageLinks = navItems.flatMap((item) => item.children ?? [item]);
const Products = lazy(() => import("./pages/products/Products"));

export default function App() {
  const { pathname } = useLocation();

  useEffect(() => {
    const productTitle = productPageTitles[pathname.replace(/\/$/, "")];
    const page = pageLinks.find((item) => matchPath(item.path, pathname));
    const title = productTitle ?? page?.label;
    document.title = title ? `${title} | ${company.name}` : homeTitle;
  }, [pathname]);

  return (
    <div className="min-h-screen bg-paper">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-[60] focus:bg-brand focus:px-4 focus:py-2 focus:text-white"
      >
        {ui.skipToContent}
      </a>

      <ScrollToTop />
      <Header />

      <main id="main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about/intro" element={<AboutIntro />} />
          <Route path="/about/vision" element={<AboutVision />} />
          <Route path="/about/executives" element={<AboutExecutives />} />
          <Route path="/about/workplace" element={<AboutWorkplace />} />
          <Route path="/business/supply" element={<BusinessSupply />} />
          <Route path="/business/delivery" element={<BusinessDelivery />} />
          <Route path="/business/service" element={<BusinessService />} />
          <Route
            path={`${productsPath}/*`}
            element={
              <Suspense fallback={<p role="status" className="p-8 text-center text-muted">제품 정보를 불러오는 중입니다.</p>}>
                <Products />
              </Suspense>
            }
          />
          <Route path="/customers" element={<Navigate to={productsPath} replace />} />
          <Route path="/support/inquiry" element={<SupportInquiry />} />
          <Route path="/support/as" element={<SupportAs />} />
          <Route path="/support/resources" element={<SupportResources />} />
          <Route path="/support/notice" element={<SupportNotice />} />
          <Route path="/careers" element={<Careers />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>

      <Footer />
    </div>
  );
}
