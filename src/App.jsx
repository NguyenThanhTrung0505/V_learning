import { Route, Routes } from "react-router-dom";
import AuthLayout from "./components/Layouts/AuthLayout";
import MainLayout from "./components/Layouts/MainLayout";
import LoginPage from "./pages/LoginPage";
import HomePage from "./pages/HomePage";
import NotFoundPage from "./pages/NotFoundPage";
import CoursesPage from "./pages/CoursesPage";
import CategoryCoursesPage from "./pages/CategoryCoursesPage";
import CourseDetailPage from "./pages/CourseDetailPage";
import BlogPage from "./pages/BlogPage";
import EventPage from "./pages/EventPage";
import AboutPage from "./pages/AboutPage";
import ForgotPasswordPage from "./pages/ForgotPasswordPage";
import SearchPage from "./pages/SearchPage";
import ProfilePage from "./pages/ProfilePage";
import AdminUserPage from "./pages/AdminUserPage";
import AdminCoursePage from "./pages/AdminCoursePage";
import { RequireAdmin, RequireAuth } from "./components/RouteGuards";

function App() {
    return (
        <Routes>
            <Route path="/auth" element={<AuthLayout />}>
                <Route path="login" element={<LoginPage />} />
                <Route
                    path="forgot-password"
                    element={<ForgotPasswordPage />}
                />
            </Route>
            <Route path="/" element={<MainLayout />}>
                <Route index element={<HomePage />} />
                <Route path="khoa-hoc" element={<CoursesPage />} />
                <Route
                    path="/danh-muc/:maDanhMuc"
                    element={<CategoryCoursesPage />}
                />
                <Route
                    path="/chi-tiet/:maKhoaHoc"
                    element={<CourseDetailPage />}
                />
                <Route path="/blog" element={<BlogPage />} />
                <Route path="/su-kien" element={<EventPage />} />
                <Route path="/thong-tin" element={<AboutPage />} />
                <Route path="/tim-kiem" element={<SearchPage />} />
                <Route path="/tim-kiem/:keyword" element={<SearchPage />} />
                <Route
                    path="/thong-tin-ca-nhan"
                    element={
                        <RequireAuth>
                            <ProfilePage />
                        </RequireAuth>
                    }
                />
            </Route>
            <Route
                path="/admin/quan-ly-nguoi-dung"
                element={
                    <RequireAdmin>
                        <AdminUserPage />
                    </RequireAdmin>
                }
            />
            <Route
                path="/admin/quan-ly-khoa-hoc"
                element={
                    <RequireAdmin>
                        <AdminCoursePage />
                    </RequireAdmin>
                }
            />
            <Route path="*" element={<NotFoundPage />} />
        </Routes>
    );
}

export default App;
