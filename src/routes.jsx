import Layout from './components/layout/Layout.jsx'
import Home from './pages/Home.jsx'
import NotFound from './pages/NotFound.jsx'
import Styleguide from './pages/Styleguide.jsx'
import PracticeAreas from './pages/PracticeAreas.jsx'
import PracticeArea from './pages/PracticeArea.jsx'
import practiceAreas from './content/practice-areas.json'
import Attorneys from './pages/Attorneys.jsx'
import Attorney from './pages/Attorney.jsx'
import attorneys from './content/attorneys.json'
import About from './pages/About.jsx'
import Faq from './pages/Faq.jsx'
import Contact from './pages/Contact.jsx'
import ThankYou from './pages/ThankYou.jsx'
import LegalPage from './pages/LegalPage.jsx'
import privacy from './content/privacy.json'
import disclaimer from './content/disclaimer.json'

// Every route here is prerendered to its own static HTML file at build time.
// Dynamic routes (practice areas, attorneys) will add getStaticPaths() built from src/content.
export const routes = [
  {
    path: '/',
    element: <Layout />,
    children: [
      { index: true, element: <Home /> },
      { path: 'practice-areas', element: <PracticeAreas /> },
      {
        path: 'practice-areas/:slug',
        element: <PracticeArea />,
        getStaticPaths: () => practiceAreas.items.map((a) => `practice-areas/${a.slug}`),
      },
      { path: 'attorneys', element: <Attorneys /> },
      {
        path: 'attorneys/:slug',
        element: <Attorney />,
        getStaticPaths: () => attorneys.items.map((a) => `attorneys/${a.slug}`),
      },
      { path: 'about', element: <About /> },
      { path: 'faq', element: <Faq /> },
      { path: 'contact', element: <Contact /> },
      { path: 'contact/thank-you', element: <ThankYou /> },
      { path: 'privacy-policy', element: <LegalPage content={privacy} path="/privacy-policy" /> },
      { path: 'disclaimer', element: <LegalPage content={disclaimer} path="/disclaimer" /> },
      { path: 'styleguide', element: <Styleguide /> },
      { path: '404', element: <NotFound /> },
      { path: '*', element: <NotFound /> },
    ],
  },
]
