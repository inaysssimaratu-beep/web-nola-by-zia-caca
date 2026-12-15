
import App from "./App.jsx";
import FeaturesPage from "./pages/FeaturesPage.jsx";
import AboutPage from "./pages/AboutPage.jsx";
import AdminLoginPage from "./pages/admin/AdminLoginPage.jsx";
import AdminDashboardPage from "./pages/admin/AdminDashboardPage.jsx";
import UserManagementPage from "./pages/admin/UserManagementPage.jsx";
import GrammarManagementPage from "./pages/admin/GrammarManagementPage.jsx";
import VocabularyManagementPage from "./pages/admin/VocabularyManagementPage.jsx";

export const routes = {
  "/": App,
  "/fitur": FeaturesPage,
  "/tentang": AboutPage,
  "/admin": AdminLoginPage,
  "/admin/dashboard": AdminDashboardPage,
  "/admin/users": UserManagementPage,
  "/admin/grammar": GrammarManagementPage,
  "/admin/vocabulary": VocabularyManagementPage,
};

export function resolvePath(rawPath) {
  const clean = rawPath.replace(/\/+$/, "").toLowerCase() || "/";
  return routes[clean] ? clean : "/";
}
