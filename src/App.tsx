/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import Services from './pages/Services';
import About from './pages/About';
import Resources from './pages/Resources';
import Contact from './pages/Contact';
import BecomePartner from './pages/BecomePartner';
import UniversityDetail from './pages/UniversityDetail';
import SeoGuidePage from './pages/SeoGuidePage';
import ScrollToTop from './components/ScrollToTop';

export function AppRoutes() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route
            path="study-in-china-scholarships-csc"
            element={<SeoGuidePage slug="/study-in-china-scholarships-csc" />}
          />
          <Route
            path="chinese-language-program-hangzhou"
            element={<SeoGuidePage slug="/chinese-language-program-hangzhou" />}
          />
          <Route
            path="study-in-china-from-india"
            element={<SeoGuidePage slug="/study-in-china-from-india" />}
          />
          <Route
            path="study-in-china-from-pakistan"
            element={<SeoGuidePage slug="/study-in-china-from-pakistan" />}
          />
          <Route
            path="study-in-china-from-bangladesh"
            element={<SeoGuidePage slug="/study-in-china-from-bangladesh" />}
          />
          <Route
            path="study-in-china-from-nepal"
            element={<SeoGuidePage slug="/study-in-china-from-nepal" />}
          />
          <Route
            path="study-in-china-from-africa"
            element={<SeoGuidePage slug="/study-in-china-from-africa" />}
          />
          <Route
            path="study-in-china-from-usa"
            element={<SeoGuidePage slug="/study-in-china-from-usa" />}
          />
          <Route
            path="english-taught-universities-china"
            element={<SeoGuidePage slug="/english-taught-universities-china" />}
          />
          <Route
            path="x1-student-visa-china"
            element={<SeoGuidePage slug="/x1-student-visa-china" />}
          />
          <Route path="faq" element={<SeoGuidePage slug="/faq" />} />
          <Route path="services" element={<Services />} />
          <Route path="about" element={<About />} />
          <Route path="resources" element={<Resources />} />
          <Route path="contact" element={<Contact />} />
          <Route path="become-a-partner" element={<BecomePartner />} />
          <Route path="partners" element={<BecomePartner />} />
          <Route path="university/:name" element={<UniversityDetail />} />
          <Route path="*" element={<Home />} />
        </Route>
      </Routes>
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  );
}
