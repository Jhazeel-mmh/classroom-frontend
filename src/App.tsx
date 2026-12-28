import {
  Authenticated,
  Refine,
} from "@refinedev/core";
import { DevtoolsPanel, DevtoolsProvider } from "@refinedev/devtools";
import { RefineKbar, RefineKbarProvider } from "@refinedev/kbar";

import { BrowserRouter, Route, Routes, Outlet } from "react-router";
import routerProvider, {
  CatchAllNavigate,
  NavigateToResource,
  UnsavedChangesNotifier,
  DocumentTitleHandler,
} from "@refinedev/react-router";
import { dataProvider } from "./providers/data";
import { authProvider } from "./providers/auth";
import { useRole } from "./hooks/use-role";
import { SignInForm } from "./components/refine-ui/form/sign-in-form";
import { SignUpForm } from "./components/refine-ui/form/sign-up-form";
import { ErrorComponent } from "./components/refine-ui/layout/error-component";
import { Layout } from "./components/refine-ui/layout/layout";

import { useNotificationProvider } from "./components/refine-ui/notification/use-notification-provider";
import { Toaster } from "./components/refine-ui/notification/toaster";
import { ThemeProvider } from "./components/refine-ui/theme/theme-provider";
import "./App.css";
import { Dashboard } from "./pages/Dashboard";
import { BookOpenCheck, Building2, GraduationCap, Home, School, Users } from "lucide-react";
import { SubjectsList } from "./pages/subjects/List";
import { SubjectsCreate } from "./pages/subjects/Create";
import { DepartmentsList } from "./pages/departments/List";
import { DepartmentsCreate } from "./pages/departments/Create";
import { FacultyList } from "./pages/faculty/List";
import ClassesShow from "./pages/classes/show";
import ClassesList from "./pages/classes/list";
import ClassesCreate from "./pages/classes/create";

function App() {
  const role = useRole();
  const notificationProvider = useNotificationProvider();
  const isStaff = role === "admin" || role === "teacher";

  return (
    <BrowserRouter>
      <RefineKbarProvider>
        <ThemeProvider>
          <DevtoolsProvider>
            <Refine
              dataProvider={dataProvider}
              authProvider={authProvider}
              notificationProvider={notificationProvider}
              routerProvider={routerProvider}
              options={{
                syncWithLocation: true,
                warnWhenUnsavedChanges: true,
                projectId: "nQpCKV-fiPUKw-Ze4eCF",
                title: { text: "Classroom", icon: <School /> },
              }}

              resources={[
                {
                  name: 'dashboard',
                  list: '/', meta: { label: 'Home', icon: <Home /> }
                },
                {
                  name: "departments",
                  list: '/departments',
                  create: '/departments/create',
                  meta: { label: "Departments", icon: <Building2 /> }
                },
                {
                  name: "subjects",
                  list: '/subjects',
                  create: '/subjects/create',
                  meta: { label: "Subjects", icon: <BookOpenCheck /> }
                },
                {
                  name: "classes",
                  list: '/classes',
                  create: '/classes/create',
                  show: '/classes/show/:id',
                  meta: { label: "Classes", icon: <GraduationCap /> }
                },
                // Only staff can see other people's names and emails.
                ...(isStaff ? [{ name: "users", list: '/people', meta: { label: "People", icon: <Users /> } }] : []),
              ]}
            >
              <Routes>
                <Route element={
                  <Authenticated key="app" fallback={<CatchAllNavigate to="/login" />}>
                    <Layout>
                      <Outlet />
                    </Layout>
                  </Authenticated>
                }>
                  <Route path="/" element={<Dashboard />} />
                  <Route path="departments">
                    <Route index element={<DepartmentsList />} />
                    <Route path="create" element={<DepartmentsCreate />} />
                  </Route>

                  <Route path="subjects">
                    <Route index element={<SubjectsList />} />
                    <Route path="create" element={<SubjectsCreate />} />
                  </Route>

                  <Route path="classes">
                    <Route index element={<ClassesList />} />
                    <Route path="create" element={<ClassesCreate />} />
                    <Route path="show/:id" element={<ClassesShow />} />
                  </Route>

                  <Route path="people" element={<FacultyList />} />
                  <Route path="*" element={<ErrorComponent />} />
                </Route>

                {/* The form stays mounted while the session is checked, or a failed sign in clears it. */}
                <Route element={
                  <Authenticated key="auth" fallback={<Outlet />} loading={<Outlet />}>
                    <NavigateToResource resource="dashboard" />
                  </Authenticated>
                }>
                  <Route path="/login" element={<SignInForm />} />
                  <Route path="/register" element={<SignUpForm />} />
                </Route>
              </Routes>

              <Toaster />
              <RefineKbar />
              <UnsavedChangesNotifier />
              <DocumentTitleHandler />
            </Refine>
            <DevtoolsPanel />
          </DevtoolsProvider>
        </ThemeProvider>
      </RefineKbarProvider>
    </BrowserRouter >
  );
}

export default App;
