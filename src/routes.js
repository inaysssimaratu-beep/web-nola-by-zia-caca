
import App from "./App.jsx";
import FeaturesPage from "./pages/FeaturesPage.jsx";
import AboutPage from "./pages/AboutPage.jsx";
import AdminLoginPage from "./pages/admin/AdminLoginPage.jsx";
import AdminDashboardPage from "./pages/admin/AdminDashboardPage.jsx";
import UserManagementPage from "./pages/admin/UserManagementPage.jsx";
import GrammarManagementPage from "./pages/admin/GrammarManagementPage.jsx";
import VocabularyManagementPage from "./pages/admin/VocabularyManagementPage.jsx";
import SpeakingManagementPage from "./pages/admin/SpeakingManagementPage.jsx";
import TryoutManagementPage from "./pages/admin/TryoutManagementPage.jsx";
import AnalyticsPage from "./pages/admin/AnalyticsPage.jsx";
import SettingsPage from "./pages/admin/SettingsPage.jsx";

export const routes = {
  "/": App,
  "/fitur": FeaturesPage,
  "/tentang": AboutPage,
  "/admin": AdminLoginPage,
  "/admin/dashboard": AdminDashboardPage,
  "/admin/users": UserManagementPage,
  "/admin/grammar": GrammarManagementPage,
  "/admin/vocabulary": VocabularyManagementPage,
  "/admin/speaking": SpeakingManagementPage,
  "/admin/tryout": TryoutManagementPage,
  "/admin/analytics": AnalyticsPage,
  "/admin/settings": SettingsPage,
};

export function resolvePath(rawPath) {
  const clean = rawPath.replace(/\/+$/, "").toLowerCase() || "/";
  return routes[clean] ? clean : "/";
}
