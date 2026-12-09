import "../styles/login.scss";
import { Card, Form, Input, Button, Select } from "antd";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
const LoginPage = () => {
    const navigate = useNavigate();
    const [isSignUp, setIsSignUp] = useState(false);

    const onFinishLogin = (values) => {
        console.log("Dữ liệu Đăng nhập:", values);
        // Gọi API đăng nhập tại đây
    };

    const onFinishRegister = (values) => {
        console.log("Dữ liệu Đăng ký:", values);
        // Gọi API đăng ký tại đây
    };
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

                        <Form
                            name="register_form"
                            onFinish={onFinishRegister}
                            layout="vertical"
                            className="w-full max-w-xs"
                            initialValues={{ maNhom: "GP01" }}
                            autoComplete="off"
                        >
                            <Form.Item
                                name="taiKhoan"
                                rules={[
                                    {
                                        required: true,
                                        message:
                                            "Tài khoản không được để trống",
                                    },
                                ]}
                                className="mb-3"
                            >
                                <Input
                                    placeholder="Tài khoản"
                                    className="custom-input"
                                />
                            </Form.Item>

                            <Form.Item
                                name="hoTen"
                                rules={[
                                    {
                                        required: true,
                                        message: "Họ tên không được để trống",
                                    },
                                ]}
                                className="mb-3"
                            >
                                <Input
                                    placeholder="Họ tên"
                                    className="custom-input"
                                />
                            </Form.Item>

                            <Form.Item
                                name="matKhau"
                                rules={[
                                    {
                                        required: true,
                                        message: "Mật khẩu không được để trống",
                                    },
                                ]}
                                className="mb-3"
                            >
                                <Input.Password
                                    placeholder="Mật khẩu"
                                    className="custom-input"
                                />
                            </Form.Item>

                            <Form.Item
                                name="email"
                                rules={[
                                    {
                                        required: true,
                                        message: "Email không được để trống",
                                    },
                                    {
                                        type: "email",
                                        message: "Email không đúng định dạng!",
                                    },
                                ]}
                                className="mb-3"
                            >
                                <Input
                                    placeholder="Email"
                                    className="custom-input"
                                />
                            </Form.Item>

                            <Form.Item
                                name="soDt"
                                rules={[
                                    {
                                        required: true,
                                        message:
                                            "Số điện thoại không được để trống",
                                    },
                                    {
                                        pattern: /^[0-9]+$/,
                                        message:
                                            "Số điện thoại chỉ chứa chữ số!",
                                    },
                                ]}
                                className="mb-3"
                            >
                                <Input
                                    placeholder="Số điện thoại"
                                    className="custom-input"
                                />
                            </Form.Item>

                            <Form.Item name="maNhom" className="mb-4">
                                <Select
                                    className="custom-select w-full"
                                    options={[
                                        { value: "GP01", label: "GP01" },
                                        { value: "GP02", label: "GP02" },
                                        { value: "GP03", label: "GP03" },
                                        { value: "GP04", label: "GP04" },
                                        { value: "GP05", label: "GP05" },
                                    ]}
                                />
                            </Form.Item>

                            <Form.Item className="mb-0 text-center">
                                <Button
                                    type="primary"
                                    htmlType="submit"
                                    className="btn-auth-submit"
                                >
                                    ĐĂNG KÝ
                                </Button>
                            </Form.Item>
                        </Form>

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

                        <Form
                            name="login_form"
                            onFinish={onFinishLogin}
                            layout="vertical"
                            className="w-full max-w-xs"
                            autoComplete="off"
                        >
                            <Form.Item
                                name="taiKhoan"
                                rules={[
                                    {
                                        required: true,
                                        message: "Vui lòng nhập tài khoản!",
                                    },
                                ]}
                                className="mb-4"
                            >
                                <Input
                                    placeholder="Tài khoản"
                                    className="custom-input"
                                />
                            </Form.Item>

                            <Form.Item
                                name="matKhau"
                                rules={[
                                    {
                                        required: true,
                                        message: "Vui lòng nhập mật khẩu!",
                                    },
                                ]}
                                className="mb-3"
                            >
                                <Input.Password
                                    placeholder="Mật khẩu"
                                    className="custom-input"
                                />
                            </Form.Item>

                            <div className="text-center mb-5">
                                <a
                                    href="#forgot"
                                    onClick={(e) => e.preventDefault()}
                                    className="text-xs text-[#41b294] hover:underline"
                                >
                                    Quên mật khẩu?
                                </a>
                            </div>

                            <Form.Item className="mb-0 text-center">
                                <Button
                                    type="primary"
                                    htmlType="submit"
                                    className="btn-auth-submit"
                                >
                                    ĐĂNG NHẬP
                                </Button>
                            </Form.Item>
                        </Form>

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
