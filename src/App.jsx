import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout.jsx'
import Home from './pages/Home.jsx'
import About from './pages/About.jsx'
import Menu from './pages/Menu.jsx'
import Faqs from './pages/Faqs.jsx'
import Articles from './pages/Articles.jsx'
import Contact from './pages/Contact.jsx'
import OrderMenu from './pages/OrderMenu.jsx'
import NationalDay from './pages/NationalDay.jsx'
import LunarSeventhMonth from './pages/LunarSeventhMonth.jsx'
import NotFound from './pages/NotFound.jsx'

export default function App() {
  return (
    <Routes>
      {/* Standalone campaign pages — no site chrome, single CTA each. */}
      <Route path="/national-day" element={<NationalDay />} />
      <Route path="/lunar-7th-month" element={<LunarSeventhMonth />} />
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/menu" element={<Menu />} />
        <Route path="/faqs" element={<Faqs />} />
        <Route path="/articles" element={<Articles />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/order/:slug" element={<OrderMenu />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
