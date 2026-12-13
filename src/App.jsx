import { Routes, Route, Navigate } from 'react-router-dom'
import Layout from './components/Layout.jsx'
import Home from './pages/Home.jsx'
import CompanyProfile from './pages/CompanyProfile.jsx'
import Catalogue from './pages/Catalogue.jsx'
import Media from './pages/Media.jsx'
import Distributor from './pages/Distributor.jsx'
import NotFound from './pages/NotFound.jsx'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="company-profile" element={<CompanyProfile />} />
        <Route path="catalogue" element={<Catalogue />} />
        <Route path="media" element={<Media />} />
        <Route path="distributor" element={<Distributor />} />
        {/* Old WordPress URLs, kept so existing links still work. */}
        <Route path="distributer" element={<Navigate to="/distributor" replace />} />
        <Route path="home" element={<Navigate to="/" replace />} />
        <Route path="video" element={<Navigate to="/media#videos" replace />} />
        <Route path="images" element={<Navigate to="/media#gallery" replace />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
