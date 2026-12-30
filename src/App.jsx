import { lazy, Suspense } from "react"
import { Navigate, Route, Routes } from "react-router-dom"
import { Footer } from "@/components/layout/Footer"
import { Navbar } from "@/components/layout/Navbar"
import { ScrollToTop } from "@/components/shared/ScrollToTop"

const HomePage = lazy(() => import("@/pages/HomePage").then((module) => ({ default: module.HomePage })))
const AboutPage = lazy(() => import("@/pages/AboutPage").then((module) => ({ default: module.AboutPage })))
const ContactPage = lazy(() => import("@/pages/ContactPage").then((module) => ({ default: module.ContactPage })))

export default function App() {
  return (
    <div className="flex min-h-screen flex-col">
      <ScrollToTop />
      <Navbar />
      <main id="main-content" className="flex-1">
        <Suspense
          fallback={(
            <div role="status" className="mx-auto flex min-h-[40vh] max-w-[1440px] items-center px-5 text-sm text-foreground/60 sm:px-8 lg:px-12">
              Loading page…
            </div>
          )}
        >
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Suspense>
      </main>
      <Footer />
    </div>
  )
}

