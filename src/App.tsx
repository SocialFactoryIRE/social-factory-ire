import { lazy, Suspense } from "react";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import ScrollToTop from "@/components/ScrollToTop";
import PageLayout from "@/components/PageLayout";
import Index from "./pages/Index";
const About = lazy(() => import("./pages/About"));
const Programming = lazy(() => import("./pages/Programming"));
const Science = lazy(() => import("./pages/Science"));
const Join = lazy(() => import("./pages/Join"));
const Register = lazy(() => import("./pages/Register"));
const Login = lazy(() => import("./pages/Login"));
const AuthCallback = lazy(() => import("./pages/AuthCallback"));
const ForgotPassword = lazy(() => import("./pages/ForgotPassword"));
const ResetPassword = lazy(() => import("./pages/ResetPassword"));
const Onboarding = lazy(() => import("./pages/Onboarding"));
const TownHall = lazy(() => import("./pages/TownHall"));
const Noticeboard = lazy(() => import("./pages/Noticeboard"));
const LocalNoticeboard = lazy(() => import("./pages/LocalNoticeboard"));
const Contact = lazy(() => import("./pages/Contact"));
const Governance = lazy(() => import("./pages/Governance"));
const SocialLab = lazy(() => import("./pages/SocialLab"));
const PersonalityTest = lazy(() => import("./pages/PersonalityTest"));
const PersonalityResult = lazy(() => import("./pages/PersonalityResult"));
const CultureTest = lazy(() => import("./pages/CultureTest"));
const CultureResult = lazy(() => import("./pages/CultureResult"));
const Democracy = lazy(() => import("./pages/Democracy"));
const ProposalDetail = lazy(() => import("./pages/ProposalDetail"));
const Research = lazy(() => import("./pages/Research"));
const Profile = lazy(() => import("./pages/Profile"));
const SuggestedConnects = lazy(() => import("./pages/SuggestedConnects"));
const NebFestival = lazy(() => import("./pages/NebFestival"));
const CheckEmail = lazy(() => import("./pages/CheckEmail"));
const OAuthConsent = lazy(() => import("./pages/OAuthConsent"));
const NotFound = lazy(() => import("./pages/NotFound"));
const BackTheBuilding = lazy(() => import("./pages/BackTheBuilding"));
import Chatbot from "@/components/Chatbot";

// Admin imports
import AdminGuard from "@/components/admin/AdminGuard";
import AdminLayout from "@/components/admin/AdminLayout";
const AdminLogin = lazy(() => import("@/pages/admin/AdminLogin"));
const AdminDashboard = lazy(() => import("@/pages/admin/AdminDashboard"));
const AdminLeads = lazy(() => import("@/pages/admin/AdminLeads"));
const AdminPages = lazy(() => import("@/pages/admin/AdminPages"));
const AdminBlog = lazy(() => import("@/pages/admin/AdminBlog"));
const AdminMedia = lazy(() => import("@/pages/admin/AdminMedia"));
const AdminUsers = lazy(() => import("@/pages/admin/AdminUsers"));
const AdminSettings = lazy(() => import("@/pages/admin/AdminSettings"));
import { HelmetProvider } from "react-helmet-async";

const queryClient = new QueryClient();

const App = () => (
  <HelmetProvider>
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <ScrollToTop />
        <Suspense fallback={<div className="min-h-screen bg-cream" />}>
        <Routes>
          {/* Admin routes - no navbar/footer/background */}
          <Route path="/.lovable/oauth/consent" element={<OAuthConsent />} />
          <Route path="/admin/login" element={<AdminLogin />} />
          <Route
            path="/admin"
            element={
              <AdminGuard>
                <AdminLayout />
              </AdminGuard>
            }
          >
            <Route index element={<AdminDashboard />} />
            <Route path="leads" element={<AdminLeads />} />
            <Route path="pages" element={<AdminPages />} />
            <Route path="blog" element={<AdminBlog />} />
            <Route path="media" element={<AdminMedia />} />
            <Route path="users" element={<AdminGuard requiredRole="admin"><AdminUsers /></AdminGuard>} />
            <Route path="settings" element={<AdminGuard requiredRole="admin"><AdminSettings /></AdminGuard>} />
          </Route>

          {/* Public routes - with PageLayout */}
          <Route path="/*" element={
            <PageLayout>
              <Routes>
                <Route path="/" element={<Index />} />
                <Route path="/about" element={<About />} />
                <Route path="/programming" element={<Programming />} />
                <Route path="/science" element={<Science />} />
                <Route path="/join" element={<Join />} />
                <Route path="/register" element={<Register />} />
                <Route path="/login" element={<Login />} />
                <Route path="/auth/callback" element={<AuthCallback />} />
                <Route path="/check-email" element={<CheckEmail />} />
                <Route path="/forgot-password" element={<ForgotPassword />} />
                <Route path="/reset-password" element={<ResetPassword />} />
                <Route path="/onboarding" element={<Onboarding />} />
                <Route path="/town-hall" element={<TownHall />} />
                <Route path="/noticeboard" element={<Noticeboard />} />
                <Route path="/local/noticeboard" element={<LocalNoticeboard />} />
                <Route path="/social-lab" element={<SocialLab />} />
                <Route path="/social-lab/test" element={<PersonalityTest />} />
                <Route path="/social-lab/result" element={<PersonalityResult />} />
                <Route path="/culture-test" element={<CultureTest />} />
                <Route path="/culture-result" element={<CultureResult />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/governance" element={<Governance />} />
                <Route path="/democracy" element={<Democracy />} />
                <Route path="/democracy/proposals/:id" element={<ProposalDetail />} />
                <Route path="/research" element={<Research />} />
                <Route path="/profile" element={<Profile />} />
                <Route path="/suggested-connects" element={<SuggestedConnects />} />
                <Route path="/neb-festival-questions" element={<NebFestival />} />
                <Route path="/back-the-building" element={<BackTheBuilding />} />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </PageLayout>
          } />
        </Routes>
        </Suspense>
        <Chatbot />
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
  </HelmetProvider>
);

export default App;
