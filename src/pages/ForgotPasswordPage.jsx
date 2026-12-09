import "../styles/login.scss";
import { Card, Input, Button } from "antd";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useFormik } from "formik";
import * as Yup from "yup";
import { toast } from "react-toastify";

const ForgotPasswordPage = () => {
    const navigate = useNavigate();
    // step 1: Nhập Email | step 2: Nhập OTP & Mật khẩu mới
    const [step, setStep] = useState(1);
    const [submittedEmail, setSubmittedEmail] = useState("");

    // ==================== BƯỚC 1: GỬI EMAIL NHẬN MÃ OTP ====================
    const emailFormik = useFormik({
        initialValues: {
            email: "",
        },
        validationSchema: Yup.object({
            email: Yup.string()
                .email("Email không đúng định dạng!")
                .required("Vui lòng nhập email đã đăng ký!"),
        }),
        onSubmit: async (values, { setSubmitting }) => {
            try {
                console.log("Gửi yêu cầu OTP tới:", values.email);
                // TODO: Gọi API gửi mã OTP về email tại đây
                // await authService.forgotPassword(values.email);

                setSubmittedEmail(values.email);
                toast.success("Mã xác nhận đã được gửi đến email của bạn!");
                setStep(2);
            } catch (error) {
                toast.error(
                    error?.response?.data?.content ||
                        "Email không tồn tại trong hệ thống!",
                );
            } finally {
                setSubmitting(false);
            }
        },
    });

    // ==================== BƯỚC 2: ĐẶT LẠI MẬT KHẨU MỚI ====================
    const resetFormik = useFormik({
        initialValues: {
            otp: "",
            matKhauMoi: "",
            xacNhanMatKhau: "",
        },
        validationSchema: Yup.object({
            otp: Yup.string()
                .matches(/^[0-9]{6}$/, "Mã OTP gồm đúng 6 chữ số!")
                .required("Vui lòng nhập mã xác nhận!"),
            matKhauMoi: Yup.string()
                .min(6, "Mật khẩu mới phải có ít nhất 6 ký tự!")
                .required("Vui lòng nhập mật khẩu mới!"),
            xacNhanMatKhau: Yup.string()
                .oneOf(
                    [Yup.ref("matKhauMoi"), null],
                    "Mật khẩu xác nhận không khớp!",
                )
                .required("Vui lòng xác nhận lại mật khẩu!"),
        }),
        onSubmit: async (values, { setSubmitting }) => {
            try {
                const payload = {
                    email: submittedEmail,
                    otp: values.otp,
                    matKhauMoi: values.matKhauMoi,
                };
                console.log("Dữ liệu đặt lại mật khẩu:", payload);
                // TODO: Gọi API xác nhận OTP và đổi mật khẩu tại đây
                // await authService.resetPassword(payload);

                toast.success(
                    "Đặt lại mật khẩu thành công! Vui lòng đăng nhập.",
                );

                setTimeout(() => {
                    navigate("/login"); // Đổi lại route trang đăng nhập của bạn nếu khác
                }, 1500);
            } catch (error) {
                toast.error(
                    error?.response?.data?.content ||
                        "Mã OTP không hợp lệ hoặc đã hết hạn!",
                );
            } finally {
                setSubmitting(false);
            }
        },
    });

    // Hàm gửi lại mã OTP
    const handleResendOtp = async () => {
        try {
            // TODO: Gọi lại API gửi OTP với submittedEmail
            toast.info(`Đã gửi lại mã xác nhận tới ${submittedEmail}`);
        } catch (error) {
            toast.error("Không thể gửi lại mã lúc này, vui lòng thử lại!");
        }
    };

    return (
        <div className="bg-login min-h-screen flex items-center justify-center p-4">
            <div className="bg-shape-pink"></div>
            <div className="bg-shape-yellow"></div>

            <Card className="login-card shadow-2xl w-full max-w-md border-none overflow-hidden z-10">
                <div className="flex flex-col justify-center items-center bg-white px-6 md:px-10 py-8">
                    {step === 1 ? (
                        /* ==================== GIAO DIỆN BƯỚC 1 ==================== */
                        <>
                            <h1 className="text-2xl md:text-3xl font-bold text-[#252525] mb-2 uppercase text-center">
                                Quên mật khẩu
                            </h1>
                            <p className="text-xs md:text-sm text-gray-500 mb-6 text-center leading-relaxed">
                                Nhập địa chỉ email đã đăng ký tài khoản, chúng
                                tôi sẽ gửi mã xác nhận để đặt lại mật khẩu.
                            </p>

                            <form
                                onSubmit={emailFormik.handleSubmit}
                                className="w-full"
                                autoComplete="off"
                            >
                                <div className="mb-5">
                                    <Input
                                        name="email"
                                        placeholder="Nhập email của bạn"
                                        className="custom-input"
                                        value={emailFormik.values.email}
                                        onChange={emailFormik.handleChange}
                                        onBlur={emailFormik.handleBlur}
                                        status={
                                            emailFormik.touched.email &&
                                            emailFormik.errors.email
                                                ? "error"
                                                : ""
                                        }
                                    />
                                    {emailFormik.touched.email &&
                                        emailFormik.errors.email && (
                                            <p className="text-red-500 text-xs mt-1">
                                                {emailFormik.errors.email}
                                            </p>
                                        )}
                                </div>

                                <div className="text-center mb-4">
                                    <Button
                                        type="primary"
                                        htmlType="submit"
                                        loading={emailFormik.isSubmitting}
                                        className="btn-auth-submit w-full"
                                    >
                                        GỬI MÃ XÁC NHẬN
                                    </Button>
                                </div>
                            </form>
                        </>
                    ) : (
                        /* ==================== GIAO DIỆN BƯỚC 2 ==================== */
                        <>
                            <h1 className="text-2xl md:text-3xl font-bold text-[#252525] mb-2 uppercase text-center">
                                Đặt lại mật khẩu
                            </h1>
                            <p className="text-xs md:text-sm text-gray-500 mb-6 text-center leading-relaxed">
                                Mã xác nhận 6 số đã được gửi tới{" "}
                                <span className="font-semibold text-[#252525]">
                                    {submittedEmail}
                                </span>
                            </p>

                            <form
                                onSubmit={resetFormik.handleSubmit}
                                className="w-full"
                                autoComplete="off"
                            >
                                {/* Mã OTP */}
                                <div className="mb-3">
                                    <Input
                                        name="otp"
                                        maxLength={6}
                                        placeholder="Nhập mã OTP (6 chữ số)"
                                        className="custom-input"
                                        value={resetFormik.values.otp}
                                        onChange={resetFormik.handleChange}
                                        onBlur={resetFormik.handleBlur}
                                        status={
                                            resetFormik.touched.otp &&
                                            resetFormik.errors.otp
                                                ? "error"
                                                : ""
                                        }
                                    />
                                    {resetFormik.touched.otp &&
                                        resetFormik.errors.otp && (
                                            <p className="text-red-500 text-xs mt-1">
                                                {resetFormik.errors.otp}
                                            </p>
                                        )}
                                </div>

                                {/* Mật khẩu mới */}
                                <div className="mb-3">
                                    <Input.Password
                                        name="matKhauMoi"
                                        placeholder="Mật khẩu mới"
                                        className="custom-input"
                                        value={resetFormik.values.matKhauMoi}
                                        onChange={resetFormik.handleChange}
                                        onBlur={resetFormik.handleBlur}
                                        status={
                                            resetFormik.touched.matKhauMoi &&
                                            resetFormik.errors.matKhauMoi
                                                ? "error"
                                                : ""
                                        }
                                    />
                                    {resetFormik.touched.matKhauMoi &&
                                        resetFormik.errors.matKhauMoi && (
                                            <p className="text-red-500 text-xs mt-1">
                                                {resetFormik.errors.matKhauMoi}
                                            </p>
                                        )}
                                </div>

                                {/* Xác nhận mật khẩu mới */}
                                <div className="mb-4">
                                    <Input.Password
                                        name="xacNhanMatKhau"
                                        placeholder="Xác nhận mật khẩu mới"
                                        className="custom-input"
                                        value={
                                            resetFormik.values.xacNhanMatKhau
                                        }
                                        onChange={resetFormik.handleChange}
                                        onBlur={resetFormik.handleBlur}
                                        status={
                                            resetFormik.touched
                                                .xacNhanMatKhau &&
                                            resetFormik.errors.xacNhanMatKhau
                                                ? "error"
                                                : ""
                                        }
                                    />
                                    {resetFormik.touched.xacNhanMatKhau &&
                                        resetFormik.errors.xacNhanMatKhau && (
                                            <p className="text-red-500 text-xs mt-1">
                                                {
                                                    resetFormik.errors
                                                        .xacNhanMatKhau
                                                }
                                            </p>
                                        )}
                                </div>

                                <div className="flex justify-between items-center text-xs mb-5">
                                    <button
                                        type="button"
                                        onClick={() => setStep(1)}
                                        className="text-gray-500 hover:text-[#252525] cursor-pointer"
                                    >
                                        ← Đổi email khác
                                    </button>
                                    <button
                                        type="button"
                                        onClick={handleResendOtp}
                                        className="text-[#41b294] font-semibold hover:underline cursor-pointer"
                                    >
                                        Gửi lại mã?
                                    </button>
                                </div>

                                <div className="text-center mb-4">
                                    <Button
                                        type="primary"
                                        htmlType="submit"
                                        loading={resetFormik.isSubmitting}
                                        className="btn-auth-submit w-full"
                                    >
                                        XÁC NHẬN ĐỔI MẬT KHẨU
                                    </Button>
                                </div>
                            </form>
                        </>
                    )}

                    {/* Nút quay lại trang Đăng nhập */}
                    <div className="text-center mt-2">
                        <span
                            onClick={() => navigate("/auth/login")}
                            className="text-xs text-[#41b294] font-semibold hover:underline cursor-pointer"
                        >
                            ← Quay lại Đăng nhập
                        </span>
                    </div>
                </div>
            </Card>
        </div>
    );
};

export default ForgotPasswordPage;
