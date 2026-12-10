import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Dropdown, Modal, Form, Input, Select } from "antd";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
    faUser,
    faAddressBook,
    faEnvelope,
    faKey,
    faPhone,
    faBriefcase,
    faCaretDown,
} from "@fortawesome/free-solid-svg-icons";

const AdminHeaderUser = ({ avatarSrc = null, onUpdated }) => {
    const navigate = useNavigate();
    const [form] = Form.useForm();
    const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);

    // Đọc thông tin admin hiện tại từ localStorage
    const [currentAdmin, setCurrentAdmin] = useState(() => {
        const saved = JSON.parse(localStorage.getItem("USER_LOGIN") || "null");
        return {
            taiKhoan: saved?.taiKhoan || "gv_cat_01",
            hoTen: saved?.hoTen || "Giáo Vụ Test",
            email: saved?.email || "gvcat01@gmail.com",
            soDt: saved?.soDt || saved?.soDT || "",
            maLoaiNguoiDung: saved?.maLoaiNguoiDung || "GV",
            maNhom: saved?.maNhom || "GP01",
            avatar: saved?.avatar || avatarSrc,
        };
    });

    // Mở Modal và đổ sẵn thông tin của Admin hiện tại vào Form
    const handleOpenUpdateSelf = () => {
        form.setFieldsValue({
            taiKhoan: currentAdmin.taiKhoan,
            hoTen: currentAdmin.hoTen,
            email: currentAdmin.email,
            matKhau: "",
            soDt: currentAdmin.soDt,
            maLoaiNguoiDung: currentAdmin.maLoaiNguoiDung,
        });
        setIsProfileModalOpen(true);
    };

    // Lưu cập nhật thông tin Admin
    const handleUpdateSelf = (values) => {
        const updatedAdmin = {
            ...currentAdmin,
            ...values,
            soDT: values.soDt,
        };
        setCurrentAdmin(updatedAdmin);
        localStorage.setItem("USER_LOGIN", JSON.stringify(updatedAdmin));
        setIsProfileModalOpen(false);
        if (onUpdated) onUpdated(updatedAdmin);
        // Gọi API CapNhatThongTinNguoiDung tại đây
    };

    // Đăng xuất
    const handleLogout = () => {
        localStorage.removeItem("USER_LOGIN");
        localStorage.removeItem("ACCESS_TOKEN");
        navigate("/auth/login");
    };

    const dropdownItems = [
        {
            key: "update-info",
            label: (
                <span className="block py-0.5 text-sm text-[#252525]">
                    Cập nhật thông tin
                </span>
            ),
            onClick: handleOpenUpdateSelf,
        },
        {
            key: "logout",
            label: (
                <span className="block py-0.5 text-sm text-[#252525]">
                    Đăng xuất
                </span>
            ),
            onClick: handleLogout,
        },
    ];

    return (
        <>
            {/* Cụm Chào + Avatar + Mũi tên Dropdown */}
            <Dropdown
                menu={{ items: dropdownItems }}
                trigger={["click"]}
                placement="bottomRight"
            >
                <div className="flex items-center gap-2.5 cursor-pointer self-end lg:self-auto select-none">
                    <span className="text-sm font-semibold text-[#252525]">
                        Chào {currentAdmin.taiKhoan},
                    </span>
                    <div className="w-10 h-10 rounded-full overflow-hidden bg-gray-200 border border-gray-300">
                        <img
                            src={currentAdmin.avatar || null}
                            alt="Admin Avatar"
                            className="w-full h-full object-cover"
                        />
                    </div>
                    <FontAwesomeIcon
                        icon={faCaretDown}
                        className="text-xs text-[#252525]"
                    />
                </div>
            </Dropdown>

            {/* Modal THÔNG TIN NGƯỜI DÙNG */}
            <Modal
                open={isProfileModalOpen}
                onCancel={() => setIsProfileModalOpen(false)}
                footer={null}
                centered
                closable={false}
                width={480}
                className="admin-user-modal"
            >
                <div className="py-2 px-2">
                    <h2 className="text-2xl font-medium text-[#252525] text-center uppercase mb-6">
                        THÔNG TIN NGƯỜI DÙNG
                    </h2>

                    <Form
                        form={form}
                        layout="vertical"
                        onFinish={handleUpdateSelf}
                        autoComplete="off"
                    >
                        {/* Tài khoản (khóa sửa) */}
                        <Form.Item name="taiKhoan" className="mb-3.5">
                            <Input
                                readOnly
                                addonBefore={
                                    <FontAwesomeIcon
                                        icon={faUser}
                                        className="text-[#495057] w-4"
                                    />
                                }
                                placeholder="Tài khoản"
                                className="modal-addon-input"
                            />
                        </Form.Item>

                        {/* Họ và tên */}
                        <Form.Item
                            name="hoTen"
                            rules={[
                                {
                                    required: true,
                                    message: "Họ và tên không được để trống",
                                },
                            ]}
                            className="mb-3.5"
                        >
                            <Input
                                addonBefore={
                                    <FontAwesomeIcon
                                        icon={faAddressBook}
                                        className="text-[#495057] w-4"
                                    />
                                }
                                placeholder="Họ và tên"
                                className="modal-addon-input"
                            />
                        </Form.Item>

                        {/* Email */}
                        <Form.Item
                            name="email"
                            rules={[
                                {
                                    required: true,
                                    message: "Email không được để trống",
                                },
                                {
                                    type: "email",
                                    message: "Email không đúng định dạng",
                                },
                            ]}
                            className="mb-3.5"
                        >
                            <Input
                                addonBefore={
                                    <FontAwesomeIcon
                                        icon={faEnvelope}
                                        className="text-[#495057] w-4"
                                    />
                                }
                                placeholder="Email"
                                className="modal-addon-input"
                            />
                        </Form.Item>

                        {/* Mật khẩu + dòng nhắc màu đỏ */}
                        <Form.Item
                            name="matKhau"
                            rules={[
                                {
                                    required: true,
                                    message: "Nhập lại mật khẩu",
                                },
                            ]}
                            help={
                                <span className="text-xs text-[#dc2626]">
                                    Nhập lại mật khẩu
                                </span>
                            }
                            className="mb-3.5"
                        >
                            <Input.Password
                                addonBefore={
                                    <FontAwesomeIcon
                                        icon={faKey}
                                        className="text-[#495057] w-4"
                                    />
                                }
                                placeholder="Mật khẩu"
                                className="modal-addon-input"
                            />
                        </Form.Item>

                        {/* Số điện thoại */}
                        <Form.Item
                            name="soDt"
                            rules={[
                                {
                                    required: true,
                                    message:
                                        "Số điện thoại không được để trống",
                                },
                            ]}
                            className="mb-3.5"
                        >
                            <Input
                                addonBefore={
                                    <FontAwesomeIcon
                                        icon={faPhone}
                                        className="text-[#495057] w-4"
                                    />
                                }
                                placeholder="Số điện thoại"
                                className="modal-addon-input"
                            />
                        </Form.Item>

                        {/* Loại người dùng */}
                        <Form.Item
                            name="maLoaiNguoiDung"
                            rules={[
                                {
                                    required: true,
                                    message: "Vui lòng chọn loại người dùng",
                                },
                            ]}
                            className="mb-6"
                        >
                            <div className="modal-select-group flex items-stretch">
                                <span className="select-addon flex items-center justify-center">
                                    <FontAwesomeIcon
                                        icon={faBriefcase}
                                        className="text-[#495057] w-4"
                                    />
                                </span>
                                <Select
                                    placeholder="Loại người dùng"
                                    className="flex-1 modal-custom-select"
                                    options={[
                                        { value: "GV", label: "Giáo vụ" },
                                        { value: "HV", label: "Học viên" },
                                    ]}
                                />
                            </div>
                        </Form.Item>

                        {/* Hàng nút dưới cùng */}
                        <div className="flex items-center justify-end gap-2.5 pt-1">
                            <button type="submit" className="btn-modal-primary">
                                Cập nhật
                            </button>
                            <button
                                type="button"
                                onClick={() => setIsProfileModalOpen(false)}
                                className="btn-modal-danger"
                            >
                                Đóng
                            </button>
                        </div>
                    </Form>
                </div>
            </Modal>
        </>
    );
};

export default AdminHeaderUser;
