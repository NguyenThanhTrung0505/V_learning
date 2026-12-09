import { Route, Routes } from "react-router-dom";
import AuthLayout from "./components/Layouts/AuthLayout";
import MainLayout from "./components/Layouts/MainLayout";
import LoginPage from "./pages/LoginPage";

function App() {
    return (
        <Routes>
            <Route path="/auth" element={<AuthLayout />}>
                <Route path="login" element={<LoginPage />} />
            </Route>
            <Route path="/" element={<MainLayout />}></Route>
        </Routes>
    );
}

export default App;
