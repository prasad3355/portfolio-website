import { lazy, Suspense, useEffect } from 'react'
import { AnimatePresence, motion, MotionConfig } from 'framer-motion'
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom'
import { Layout } from '@/components/layout/Layout'
import { HomePage } from '@/pages/HomePage'
import { NotFoundPage } from '@/pages/NotFoundPage'
import { MOTION_EASE } from '@/components/ui/motion'

const TradeLenseCaseStudyPage = lazy(() =>
  import('@/pages/TradeLenseCaseStudyPage').then((m) => ({
    default: m.TradeLenseCaseStudyPage,
  })),
)

const InsightsPage = lazy(() =>
  import('@/pages/InsightsPage').then((m) => ({
    default: m.InsightsPage,
  })),
)

function RouteFallback() {
  return (
    <div
      role="status"
      aria-live="polite"
      className="container-shell flex min-h-[45vh] items-center justify-center py-16"
    >
      <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.18em] text-text-muted">
        <span className="h-2 w-2 rounded-full bg-accent" aria-hidden="true" />
        <span>Loading...</span>
      </div>
    </div>
  )
}

function ScrollManager() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (hash) {
      const target = document.querySelector(hash)
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' })
        return
      }
    }
    window.scrollTo({ top: 0, behavior: 'auto' })
  }, [pathname, hash])

  return null
}

function AnimatedRoutes() {
  const location = useLocation()

  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.div
        key={location.pathname}
        initial={{ opacity: 0.92, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -4 }}
        transition={{ duration: 0.22, ease: MOTION_EASE }}
      >
        <Routes location={location}>
          <Route path="/" element={<HomePage />} />
          <Route
            path="/projects/tradelense"
            element={
              <Suspense fallback={<RouteFallback />}>
                <TradeLenseCaseStudyPage />
              </Suspense>
            }
          />
          <Route
            path="/insights"
            element={
              <Suspense fallback={<RouteFallback />}>
                <InsightsPage />
              </Suspense>
            }
          />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </motion.div>
    </AnimatePresence>
  )
}

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <ScrollManager />
        <Routes>
          <Route element={<Layout />}>
            <Route path="*" element={<AnimatedRoutes />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </MotionConfig>
  )
}

export default App
