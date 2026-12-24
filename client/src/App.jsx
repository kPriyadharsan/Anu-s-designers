import { Suspense, lazy } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { MotionConfig } from 'motion/react';
import { Layout } from './components/layout/Layout.jsx';
import { RouteFallback } from './components/common/RouteFallback.jsx';

const HomePage = lazy(() => import('./pages/HomePage.jsx'));
const CraftPage = lazy(() => import('./pages/CraftPage.jsx'));
const ServicesPage = lazy(() => import('./pages/ServicesPage.jsx'));
const GalleryPage = lazy(() => import('./pages/GalleryPage.jsx'));
const EnquirePage = lazy(() => import('./pages/EnquirePage.jsx'));
const NotFoundPage = lazy(() => import('./pages/NotFoundPage.jsx'));

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <Layout>
          <Suspense fallback={<RouteFallback />}>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/craft" element={<CraftPage />} />
              <Route path="/services" element={<ServicesPage />} />
              <Route path="/gallery" element={<GalleryPage />} />
              <Route path="/enquire" element={<EnquirePage />} />
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </Suspense>
        </Layout>
      </BrowserRouter>
    </MotionConfig>
  );
}

export default App;
