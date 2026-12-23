import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { PageShell } from "@/components/layout/PageShell";
import { getAppBasePath } from "@/utils/assetUrl";
import { AboutPage } from "@/pages/AboutPage";
import { CaseStudyDetailPage } from "@/pages/CaseStudyDetailPage";
import { ContactPage } from "@/pages/ContactPage";
import { FaqPage } from "@/pages/FaqPage";
import { HomePage } from "@/pages/HomePage";
import { LegalPage } from "@/pages/LegalPage";
import { NotFoundPage } from "@/pages/NotFoundPage";
import { ServiceDetailPage } from "@/pages/ServiceDetailPage";
import { ServicesPage } from "@/pages/ServicesPage";
import { SitemapPage } from "@/pages/SitemapPage";
import { TestimonialsPage } from "@/pages/TestimonialsPage";
import { WorkPage } from "@/pages/WorkPage";

export function App() {
  const basename = getAppBasePath().replace(/\/+$/, "") || "/";

  return (
    <BrowserRouter basename={basename}>
      <PageShell>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/services/:slug" element={<ServiceDetailPage />} />
          <Route path="/work" element={<WorkPage />} />
          <Route path="/work/:slug" element={<CaseStudyDetailPage />} />
          <Route path="/portfolio" element={<Navigate to="/work" replace />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/testimonials" element={<TestimonialsPage />} />
          <Route path="/faq" element={<FaqPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/privacy" element={<LegalPage kind="privacy" />} />
          <Route path="/terms" element={<LegalPage kind="terms" />} />
          <Route path="/sitemap" element={<SitemapPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </PageShell>
    </BrowserRouter>
  );
}
