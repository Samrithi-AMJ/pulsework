import React from "react";
import { Routes, Route, Navigate, useNavigate, useLocation } from "react-router-dom";
import {
  GlobalStyle,
  Shell,
  Topbar,
  Brand,
  Layout,
  Sidebar,
  Nav,
  NavItem,
  Main,
} from "./styles";
import {
  LayoutDashboard,
  ListTodo,
  Users as UsersIcon,
  BarChart3,
  Settings as SettingsIcon,
} from "lucide-react";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Tasks from "./pages/Tasks";
import CreateTask from "./pages/CreateTask";
import Users from "./pages/Users";
import Analytics from "./pages/Analytics";
import SettingsPage from "./pages/Settings";
import api, { clearStoredUser, getStoredUser, getApiError } from "./services/api";

function LayoutShell({ children }) {
  const nav = useNavigate();
  const location = useLocation();
  const user = getStoredUser();
  const links = [
    ["/dashboard", "Dashboard", LayoutDashboard],
    ["/tasks", "Tasks", ListTodo],
    ...(user?.role === "admin" ? [["/users", "Users", UsersIcon]] : []),
    ["/analytics", "Analytics", BarChart3],
    ["/settings", "Settings", SettingsIcon],
  ];

  async function logout() {
    let logoutError;
    try {
      await api.post("/auth/logout");
    } catch (error) {
      logoutError = getApiError(error);
    } finally {
      clearStoredUser();
      nav("/login", {
        replace: true,
        state: logoutError
          ? { notice: `Signed out locally; server logout failed: ${logoutError}` }
          : {},
      });
    }
  }

  return (
    <Shell>
      <Topbar>
        <Brand>
          Pulse<span>Works</span>
        </Brand>
        <div>
          Student Workspace
          <button onClick={logout} style={{ marginLeft: 12 }}>
            Logout
          </button>
        </div>
      </Topbar>
      <Layout>
        <Sidebar>
          <Nav>
            {links.map(([path, label, Icon]) => (
              <NavItem
                key={path}
                className={location.pathname === path ? "active" : ""}
                onClick={() => nav(path)}
              >
                <Icon size={18} />
                <span className="label">{label}</span>
              </NavItem>
            ))}
          </Nav>
        </Sidebar>
        <Main>{children}</Main>
      </Layout>
    </Shell>
  );
}

function WorkspacePage({ children }) {
  if (!getStoredUser()) {
    return <Navigate to="/login" replace />;
  }
  return <LayoutShell>{children}</LayoutShell>;
}

function AdminPage({ children }) {
  if (getStoredUser()?.role !== "admin") {
    return <Navigate to="/dashboard" replace />;
  }
  return <WorkspacePage>{children}</WorkspacePage>;
}

export default function App() {
  return (
    <>
      <GlobalStyle />
      <Routes>
        <Route
          path="/login"
          element={getStoredUser() ? <Navigate to="/dashboard" replace /> : <Login />}
        />
        <Route path="/" element={<Navigate to="/dashboard" replace />} />
        <Route path="/dashboard" element={<WorkspacePage><Dashboard /></WorkspacePage>} />
        <Route path="/tasks" element={<WorkspacePage><Tasks /></WorkspacePage>} />
        <Route path="/tasks/create" element={<AdminPage><CreateTask /></AdminPage>} />
        <Route path="/users" element={<AdminPage><Users /></AdminPage>} />
        <Route path="/analytics" element={<WorkspacePage><Analytics /></WorkspacePage>} />
        <Route path="/settings" element={<WorkspacePage><SettingsPage /></WorkspacePage>} />
      </Routes>
    </>
  );
}
