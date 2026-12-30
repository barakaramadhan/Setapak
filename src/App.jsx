import { AnimatePresence } from "framer-motion";
import { lazy, Suspense, useCallback, useState } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import SplashScreen from "./components/shared/SplashScreen";
import SmoothScroll from "./components/layouts/SmoothScroll";
import GuestLayout from "./components/layouts/GuestLayout";
import AuthLayout from "./components/layouts/AuthLayout";
import RequireAuth from "./components/layouts/RequireAuth";
import OfflineGate from "./components/layouts/OfflineGate";
import AboutLayout from "./components/layouts/AboutLayout";
const LandingPage = lazy(() => import("./pages/guest/LandingPage"));
import UserLayout from "./components/layouts/UserLayout";
const DashboardUser = lazy(() => import("./pages/user/DashboardUser"));
const AiChat = lazy(() => import("./pages/user/sections/AiChat"));
const YourPlan = lazy(() => import("./pages/user/sections/YourPlan"));
const SignIn = lazy(() => import("./pages/auth/SignIn"));
const SignUp = lazy(() => import("./pages/auth/SignUp"));
const ResetPassword = lazy(() => import("./pages/auth/ResetPassword"));
const TripPage = lazy(() => import("./pages/user/TripPage"));
const Settings = lazy(() => import("./pages/user/sections/Settings"));

const About = lazy(() => import("./pages/guest/About"));

const START_PAGE = "";

// Splash hanya sekali per sesi, di beranda, dan tidak menghalangi mode offline
function perluSplash() {
  if (window.location.pathname !== "/" || !navigator.onLine) return false;
  try {
    return !sessionStorage.getItem("setapak-splash");
  } catch {
    return false;
  }
}

function App() {
  const [showSplash, setShowSplash] = useState(perluSplash);
  const hideSplash = useCallback(() => {
    try {
      sessionStorage.setItem("setapak-splash", "1");
    } catch {
      /* penyimpanan diblokir: splash boleh muncul lagi */
    }
    setShowSplash(false);
  }, []);

  return (
    <>
      <AnimatePresence>{showSplash && <SplashScreen onFinish={hideSplash} />}</AnimatePresence>
      {!showSplash && <Halaman />}
    </>
  );
}

function Halaman() {
  return (
    <BrowserRouter>
      <OfflineGate />
      <SmoothScroll>
        <Suspense
          fallback={
            <div className="flex min-h-screen items-center justify-center font-jakarta text-sm text-grey-light/60">
              Memuat…
            </div>
          }
        >
          <Routes>
            {START_PAGE && <Route path="/" element={<Navigate to={START_PAGE} replace />} />}

            <Route element={<GuestLayout />}>
              {!START_PAGE && <Route path="/" element={<LandingPage />} />}
            </Route>

            <Route element={<AboutLayout />}>
              <Route path="/about" element={<About />} />
            </Route>

            <Route element={<AuthLayout />}>
              <Route path="/sign-in" element={<SignIn />} />
              <Route path="/sign-up" element={<SignUp />} />
              <Route path="/login" element={<SignIn />} />
              <Route path="/signup" element={<SignUp />} />
            </Route>

            <Route path="/reset-password" element={<ResetPassword />} />

            <Route
              element={
                <RequireAuth>
                  <UserLayout />
                </RequireAuth>
              }
            >
              <Route path="/dashboard" element={<DashboardUser />} />
              <Route path="/chats" element={<AiChat />} />
              <Route path="/plan" element={<Navigate to="/trip" replace />} />
              <Route path="/trip" element={<YourPlan />} />
              <Route path="/trip/:id" element={<TripPage />} />
              <Route path="/settings" element={<Settings />} />
            </Route>

            <Route path="*" element={<Navigate to={START_PAGE || "/"} replace />} />
          </Routes>
        </Suspense>
      </SmoothScroll>
    </BrowserRouter>
  );
}

export default App;
