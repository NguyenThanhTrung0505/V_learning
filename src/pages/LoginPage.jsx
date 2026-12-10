import "../styles/login.scss";
import { Card, Input, Button, Select } from "antd";
import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useFormik } from "formik";
import * as Yup from "yup";
import { toast } from "react-toastify";
import userApi from "../services/userApi";
import { useAuthStore } from "../stores/useAuthStore";

const LoginPage = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const [isSignUp, setIsSignUp] = useState(false);
    const login = useAuthStore((state) => state.login);

    const loginFormik = useFormik({
        initialValues: {
            taiKhoan: "",
            matKhau: "",
        },
        validationSchema: Yup.object({
            taiKhoan: Yup.string().required("Vui lòng nhập tài khoản!"),
            matKhau: Yup.string().required("Vui lòng nhập mật khẩu!"),
        }),
        onSubmit: async (values, { setSubmitting }) => {
            try {
                const res = await userApi.dangNhap(values);
                const data = res.data;
                login(data, data.accessToken);
                toast.success("Đăng nhập thành công!");

                setTimeout(() => {
                    const redirectTo = location.state?.from;
                    navigate(
                        typeof redirectTo === "string" &&
                            redirectTo.startsWith("/")
                            ? redirectTo
                            : "/",
                        { replace: true },
                    );
                }, 1500);
            } catch (error) {
                toast.error(
                    error?.response?.data?.content ||
                        "Tài khoản hoặc mật khẩu không chính xác!",
                );
            } finally {
                setSubmitting(false);
            }
        },
    });

    const registerFormik = useFormik({
        initialValues: {
            taiKhoan: "",
            hoTen: "",
            matKhau: "",
            email: "",
            soDt: "",
            maNhom: "GP01",
        },
        validationSchema: Yup.object({
            taiKhoan: Yup.string()
                .min(4, "Tài khoản phải có ít nhất 4 ký tự")
                .required("Tài khoản không được để trống"),
            hoTen: Yup.string().required("Họ tên không được để trống"),
            matKhau: Yup.string()
                .min(6, "Mật khẩu phải có ít nhất 6 ký tự")
                .required("Mật khẩu không được để trống"),
            email: Yup.string()
                .email("Email không đúng định dạng!")
                .required("Email không được để trống"),
            soDt: Yup.string()
                .matches(
                    /^[0-9]{10,11}$/,
                    "Số điện thoại phải gồm 10-11 chữ số!",
                )
                .required("Số điện thoại không được để trống"),
            maNhom: Yup.string().required("Vui lòng chọn mã nhóm"),
        }),
        onSubmit: async (values, { setSubmitting, resetForm }) => {
            try {
                await userApi.dangKy(values);
                toast.success("Đăng ký thành công! Vui lòng đăng nhập.");

                resetForm();
                setIsSignUp(false);
            } catch (error) {
                toast.error(
                    error?.response?.data?.content ||
                        "Đăng ký thất bại. Tài khoản hoặc email đã tồn tại!",
                );
            } finally {
                setSubmitting(false);
            }
        },
    });

    return (
        <div className="bg-login min-h-screen flex items-center justify-center p-4">
            <div className="bg-shape-pink"></div>
            <div className="bg-shape-yellow"></div>

            <Card
                className={`login-card shadow-2xl w-full max-w-4xl border-none overflow-hidden z-10 ${
                    isSignUp ? "right-panel-active" : ""
                }`}
            >
                <div
                    className="auth-container relative w-full"
                    style={{ minHeight: "540px" }}
                >
                    <div className="form-container sign-up-container flex flex-col justify-center items-center bg-white px-8 md:px-12 py-6">
                        <h1 className="text-2xl md:text-3xl font-bold text-[#252525] mb-5 uppercase">
                            ĐĂNG KÝ
                        </h1>

                        <form
                            onSubmit={registerFormik.handleSubmit}
                            className="w-full max-w-xs"
                            autoComplete="off"
                        >
                            <div className="mb-3">
                                <Input
                                    name="taiKhoan"
                                    placeholder="Tài khoản"
                                    className="custom-input"
                                    value={registerFormik.values.taiKhoan}
                                    onChange={registerFormik.handleChange}
                                    onBlur={registerFormik.handleBlur}
                                    status={
                                        registerFormik.touched.taiKhoan &&
                                        registerFormik.errors.taiKhoan
                                            ? "error"
                                            : ""
                                    }
                                />
                                {registerFormik.touched.taiKhoan &&
                                    registerFormik.errors.taiKhoan && (
                                        <p className="text-red-500 text-xs mt-1">
                                            {registerFormik.errors.taiKhoan}
                                        </p>
                                    )}
                            </div>

                            <div className="mb-3">
                                <Input
                                    name="hoTen"
                                    placeholder="Họ tên"
                                    className="custom-input"
                                    value={registerFormik.values.hoTen}
                                    onChange={registerFormik.handleChange}
                                    onBlur={registerFormik.handleBlur}
                                    status={
                                        registerFormik.touched.hoTen &&
                                        registerFormik.errors.hoTen
                                            ? "error"
                                            : ""
                                    }
                                />
                                {registerFormik.touched.hoTen &&
                                    registerFormik.errors.hoTen && (
                                        <p className="text-red-500 text-xs mt-1">
                                            {registerFormik.errors.hoTen}
                                        </p>
                                    )}
                            </div>

                            <div className="mb-3">
                                <Input.Password
                                    name="matKhau"
                                    placeholder="Mật khẩu"
                                    className="custom-input"
                                    value={registerFormik.values.matKhau}
                                    onChange={registerFormik.handleChange}
                                    onBlur={registerFormik.handleBlur}
                                    status={
                                        registerFormik.touched.matKhau &&
                                        registerFormik.errors.matKhau
                                            ? "error"
                                            : ""
                                    }
                                />
                                {registerFormik.touched.matKhau &&
                                    registerFormik.errors.matKhau && (
                                        <p className="text-red-500 text-xs mt-1">
                                            {registerFormik.errors.matKhau}
                                        </p>
                                    )}
                            </div>

                            <div className="mb-3">
                                <Input
                                    name="email"
                                    placeholder="Email"
                                    className="custom-input"
                                    value={registerFormik.values.email}
                                    onChange={registerFormik.handleChange}
                                    onBlur={registerFormik.handleBlur}
                                    status={
                                        registerFormik.touched.email &&
                                        registerFormik.errors.email
                                            ? "error"
                                            : ""
                                    }
                                />
                                {registerFormik.touched.email &&
                                    registerFormik.errors.email && (
                                        <p className="text-red-500 text-xs mt-1">
                                            {registerFormik.errors.email}
                                        </p>
                                    )}
                            </div>

                            <div className="mb-3">
                                <Input
                                    name="soDt"
                                    placeholder="Số điện thoại"
                                    className="custom-input"
                                    value={registerFormik.values.soDt}
                                    onChange={registerFormik.handleChange}
                                    onBlur={registerFormik.handleBlur}
                                    status={
                                        registerFormik.touched.soDt &&
                                        registerFormik.errors.soDt
                                            ? "error"
                                            : ""
                                    }
                                />
                                {registerFormik.touched.soDt &&
                                    registerFormik.errors.soDt && (
                                        <p className="text-red-500 text-xs mt-1">
                                            {registerFormik.errors.soDt}
                                        </p>
                                    )}
                            </div>

                            <div className="mb-4">
                                <Select
                                    className="custom-select w-full"
                                    value={registerFormik.values.maNhom}
                                    onChange={(value) =>
                                        registerFormik.setFieldValue(
                                            "maNhom",
                                            value,
                                        )
                                    }
                                    onBlur={() =>
                                        registerFormik.setFieldTouched(
                                            "maNhom",
                                            true,
                                        )
                                    }
                                    options={[
                                        { value: "GP01", label: "GP01" },
                                        { value: "GP02", label: "GP02" },
                                        { value: "GP03", label: "GP03" },
                                        { value: "GP04", label: "GP04" },
                                        { value: "GP05", label: "GP05" },
                                    ]}
                                />
                            </div>

                            <div className="mb-0 text-center">
                                <Button
                                    type="primary"
                                    htmlType="submit"
                                    loading={registerFormik.isSubmitting}
                                    className="btn-auth-submit"
                                >
                                    ĐĂNG KÝ
                                </Button>
                            </div>
                        </form>

                        <p className="md:hidden text-xs mt-4 text-gray-600">
                            Đã có tài khoản?{" "}
                            <span
                                onClick={() => setIsSignUp(false)}
                                className="text-[#41b294] font-semibold cursor-pointer"
                            >
                                Đăng nhập
                            </span>
                        </p>
                    </div>

                    <div className="form-container sign-in-container flex flex-col justify-center items-center bg-white px-8 md:px-12 py-8">
                        <h1 className="text-3xl font-bold text-[#252525] mb-2">
                            Đăng nhập
                        </h1>
                        <p className="text-sm text-[#252525] mb-6 text-center">
                            hoặc sử dụng tài khoản đã đăng ký của bạn
                        </p>

                        <form
                            onSubmit={loginFormik.handleSubmit}
                            className="w-full max-w-xs"
                            autoComplete="off"
                        >
                            <div className="mb-4">
                                <Input
                                    name="taiKhoan"
                                    placeholder="Tài khoản"
                                    className="custom-input"
                                    value={loginFormik.values.taiKhoan}
                                    onChange={loginFormik.handleChange}
                                    onBlur={loginFormik.handleBlur}
                                    status={
                                        loginFormik.touched.taiKhoan &&
                                        loginFormik.errors.taiKhoan
                                            ? "error"
                                            : ""
                                    }
                                />
                                {loginFormik.touched.taiKhoan &&
                                    loginFormik.errors.taiKhoan && (
                                        <p className="text-red-500 text-xs mt-1">
                                            {loginFormik.errors.taiKhoan}
                                        </p>
                                    )}
                            </div>

                            <div className="mb-3">
                                <Input.Password
                                    name="matKhau"
                                    placeholder="Mật khẩu"
                                    className="custom-input"
                                    value={loginFormik.values.matKhau}
                                    onChange={loginFormik.handleChange}
                                    onBlur={loginFormik.handleBlur}
                                    status={
                                        loginFormik.touched.matKhau &&
                                        loginFormik.errors.matKhau
                                            ? "error"
                                            : ""
                                    }
                                />
                                {loginFormik.touched.matKhau &&
                                    loginFormik.errors.matKhau && (
                                        <p className="text-red-500 text-xs mt-1">
                                            {loginFormik.errors.matKhau}
                                        </p>
                                    )}
                            </div>

                            <div className="text-center mb-5">
                                <span
                                    onClick={() =>
                                        navigate("/auth/forgot-password")
                                    }
                                    className="text-xs text-[#41b294] hover:underline cursor-pointer"
                                >
                                    Quên mật khẩu?
                                </span>
                            </div>

                            <div className="mb-0 text-center">
                                <Button
                                    type="primary"
                                    htmlType="submit"
                                    loading={loginFormik.isSubmitting}
                                    className="btn-auth-submit"
                                >
                                    ĐĂNG NHẬP
                                </Button>
                            </div>
                        </form>

                        <p className="md:hidden text-xs mt-4 text-gray-600">
                            Chưa có tài khoản?{" "}
                            <span
                                onClick={() => setIsSignUp(true)}
                                className="text-[#41b294] font-semibold cursor-pointer"
                            >
                                Đăng ký ngay
                            </span>
                        </p>
                    </div>

                    <div className="overlay-container hidden md:block">
                        <div className="overlay">
                            <div className="circle-decor circle-1"></div>
                            <div className="circle-decor circle-2"></div>
                            <div className="circle-decor circle-3"></div>
                            <div className="circle-decor circle-4"></div>
                            <div className="overlay-panel overlay-left">
                                <h2 className="text-3xl font-bold mb-3 text-white">
                                    Chào mừng bạn đã trở lại!
                                </h2>
                                <p className="text-xs md:text-sm mb-7 text-white/90 max-w-xs leading-relaxed">
                                    Vui lòng đăng nhập để kết nối với tài khoản
                                    của bạn
                                </p>
                                <button
                                    type="button"
                                    onClick={() => setIsSignUp(false)}
                                    className="btn-overlay-outline"
                                >
                                    ĐĂNG NHẬP
                                </button>
                            </div>

                            <div className="overlay-panel overlay-right">
                                <h2 className="text-3xl font-bold mb-3 text-white">
                                    Xin chào!
                                </h2>
                                <p className="text-xs md:text-sm mb-7 text-white/90 max-w-xs leading-relaxed">
                                    Vui lòng nhấn đăng ký để thiết lập thông tin
                                    tài khoản của bạn!
                                </p>
                                <button
                                    type="button"
                                    onClick={() => setIsSignUp(true)}
                                    className="btn-overlay-outline"
                                >
                                    ĐĂNG KÝ
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </Card>
        </div>
    );
};

export default LoginPage;
