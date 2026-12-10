import { useState, useMemo } from "react";
import { Link, NavLink } from "react-router-dom";
import { Modal, Form, Input, Select, Pagination } from "antd";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
    faHouse,
    faUser,
    faBriefcase,
    faGear,
    faAddressBook,
    faEnvelope,
    faKey,
    faPhone,
} from "@fortawesome/free-solid-svg-icons";
import "../styles/adminUser.scss";
import AdminHeaderUser from "../components/AdminHeaderUser";

// ==================== CHỖ ĐIỀN ĐƯỜNG DẪN ẢNH CỦA BẠN ====================
const IMAGES = {
    adminAvatar: null, // Điền đường dẫn ảnh avatar admin góc trên phải
};
// =========================================================================

const AdminUserPage = () => {
    const [form] = Form.useForm();

    // State tìm kiếm & phân trang
    const [searchTerm, setSearchTerm] = useState("");
    const [currentPage, setCurrentPage] = useState(1);
    const pageSize = 5;

    // State Modal Thêm / Sửa người dùng
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingUser, setEditingUser] = useState(null);

    // State Modal Ghi danh khóa học cho người dùng
    const [isEnrollModalOpen, setIsEnrollModalOpen] = useState(false);
    const [enrollingUser, setEnrollingUser] = useState(null);
    const [selectedCourseId, setSelectedCourseId] = useState(undefined);

    // Danh sách khóa học chưa ghi danh (dùng cho dropdown Chọn khóa học)
    const [unregisteredCourses, setUnregisteredCourses] = useState([
        { maKhoaHoc: "KH01", tenKhoaHoc: "Lập trình Front-End chuyên nghiệp" },
        {
            maKhoaHoc: "KH02",
            tenKhoaHoc: "Bootcamp FullStack NodeJS & ReactJS",
        },
        { maKhoaHoc: "KH03", tenKhoaHoc: "Tư duy lập trình và giải thuật" },
    ]);

    // Danh sách khóa học chờ xác thực của user đang chọn
    const [pendingCourses, setPendingCourses] = useState([]);

    // Danh sách khóa học đã ghi danh của user đang chọn
    const [approvedCourses, setApprovedCourses] = useState([]);

    const [users, setUsers] = useState([
        {
            taiKhoan: "KhangHien",
            maLoaiNguoiDung: "HV",
            hoTen: "khang",
            email: "KhangHien@gmail.com",
            soDt: "0921260695",
        },
        {
            taiKhoan: "a a a a a",
            maLoaiNguoiDung: "HV",
            hoTen: "Test edit",
            email: "aa1@gmail.com",
            soDt: "0912345678",
        },
        {
            taiKhoan: "Admin03",
            maLoaiNguoiDung: "HV",
            hoTen: "Oanh",
            email: "Oanhphan@gmail.com",
            soDt: "0923654987",
        },
        {
            taiKhoan: "User 123",
            maLoaiNguoiDung: "HV",
            hoTen: "Tester 4",
            email: "VOVANHUY@GMAIL.COM",
            soDt: "0987654321",
        },
        {
            taiKhoan: ".1",
            maLoaiNguoiDung: "HV",
            hoTen: "qtannnfdsafdaf",
            email: "qtan@rmit.edu.vn",
            soDt: "0379109025",
        },
    ]);

    const filteredUsers = useMemo(() => {
        const kw = searchTerm.trim().toLowerCase();
        if (!kw) return users;
        return users.filter(
            (u) =>
                u.taiKhoan.toLowerCase().includes(kw) ||
                u.hoTen.toLowerCase().includes(kw),
        );
    }, [users, searchTerm]);

    const paginatedUsers = filteredUsers.slice(
        (currentPage - 1) * pageSize,
        currentPage * pageSize,
    );

    // ==================== XỬ LÝ MODAL THÊM / SỬA ====================
    const handleOpenAddModal = () => {
        setEditingUser(null);
        form.resetFields();
        setIsModalOpen(true);
    };

    const handleOpenEditModal = (user) => {
        setEditingUser(user);
        form.setFieldsValue({
            taiKhoan: user.taiKhoan,
            hoTen: user.hoTen,
            email: user.email,
            matKhau: "", // Để trống mật khẩu khi sửa như ảnh mẫu
            soDt: user.soDt,
            maLoaiNguoiDung: user.maLoaiNguoiDung,
        });
        setIsModalOpen(true);
    };

    const handleSubmitUser = (values) => {
        if (editingUser) {
            setUsers((prev) =>
                prev.map((u) =>
                    u.taiKhoan === editingUser.taiKhoan
                        ? { ...u, ...values }
                        : u,
                ),
            );
            // Gọi API CapNhatThongTinNguoiDung tại đây
        } else {
            setUsers((prev) => [{ ...values, maNhom: "GP01" }, ...prev]);
            // Gọi API ThemNguoiDung tại đây
        }
        setIsModalOpen(false);
        form.resetFields();
    };

    const handleDeleteUser = (taiKhoan) => {
        setUsers((prev) => prev.filter((u) => u.taiKhoan !== taiKhoan));
        // Gọi API XoaNguoiDung tại đây
    };

    // ==================== XỬ LÝ MODAL GHI DANH ====================
    const handleOpenEnrollModal = (user) => {
        setEnrollingUser(user);
        setSelectedCourseId(undefined);
        // Gọi 3 API lấy danh sách khóa học (chưa ghi danh / chờ xét duyệt / đã xét duyệt) theo user.taiKhoan tại đây
        setPendingCourses([]);
        setApprovedCourses([]);
        setIsEnrollModalOpen(true);
    };

    const handleEnrollCourse = () => {
        if (!selectedCourseId) return;
        const courseObj = unregisteredCourses.find(
            (c) => c.maKhoaHoc === selectedCourseId,
        );
        if (!courseObj) return;

        // Chuyển khóa học từ dropdown vào bảng đã ghi danh (hoặc chờ xác thực)
        setApprovedCourses((prev) => [...prev, courseObj]);
        setUnregisteredCourses((prev) =>
            prev.filter((c) => c.maKhoaHoc !== selectedCourseId),
        );
        setSelectedCourseId(undefined);
        // Gọi API GhiDanhKhoaHoc({ maKhoaHoc: selectedCourseId, taiKhoan: enrollingUser.taiKhoan })
    };

    const handleApprovePending = (course) => {
        setPendingCourses((prev) =>
            prev.filter((c) => c.maKhoaHoc !== course.maKhoaHoc),
        );
        setApprovedCourses((prev) => [...prev, course]);
        // Gọi API GhiDanhKhoaHoc tại đây
    };

    const handleCancelEnrollment = (course, source) => {
        if (source === "pending") {
            setPendingCourses((prev) =>
                prev.filter((c) => c.maKhoaHoc !== course.maKhoaHoc),
            );
        } else {
            setApprovedCourses((prev) =>
                prev.filter((c) => c.maKhoaHoc !== course.maKhoaHoc),
            );
        }
        setUnregisteredCourses((prev) => [...prev, course]);
        // Gọi API HuyGhiDanh({ maKhoaHoc: course.maKhoaHoc, taiKhoan: enrollingUser.taiKhoan })
    };

    return (
        <div className="admin-layout-wrapper min-h-screen flex p-3 md:p-4">
            <div className="admin-shell w-full bg-white rounded-xl shadow-xl flex overflow-hidden">
                {/* 1. SIDEBAR TRÁI */}
                <aside className="admin-sidebar w-24 sm:w-28 shrink-0 flex flex-col items-center gap-10 py-6 text-center select-none">
                    <Link
                        to="/"
                        title="Về trang chủ"
                        className="w-11 h-11 rounded-md bg-white/85 hover:bg-white text-[#252525] flex items-center justify-center shadow-sm transition-all"
                    >
                        <FontAwesomeIcon icon={faHouse} className="text-lg" />
                    </Link>

                    <nav className="w-full flex flex-col items-center gap-8">
                        <NavLink
                            to="/admin/quan-ly-nguoi-dung"
                            className={({ isActive }) =>
                                `sidebar-nav-item flex flex-col items-center gap-2 px-2 py-2 ${
                                    isActive ? "active" : ""
                                }`
                            }
                        >
                            <FontAwesomeIcon
                                icon={faUser}
                                className="text-xl"
                            />
                            <span className="text-xs sm:text-sm font-medium leading-tight">
                                Quản lý <br /> người dùng
                            </span>
                        </NavLink>

                        <NavLink
                            to="/admin/quan-ly-khoa-hoc"
                            className={({ isActive }) =>
                                `sidebar-nav-item flex flex-col items-center gap-2 px-2 py-2 ${
                                    isActive ? "active" : ""
                                }`
                            }
                        >
                            <FontAwesomeIcon
                                icon={faBriefcase}
                                className="text-xl"
                            />
                            <span className="text-xs sm:text-sm font-medium leading-tight">
                                Quản lý <br /> khóa học
                            </span>
                        </NavLink>
                    </nav>
                </aside>

                {/* 2. KHU VỰC NỘI DUNG BÊN PHẢI */}
                <div className="flex-1 flex flex-col p-5 md:p-7 overflow-x-auto">
                    <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-6">
                        <button
                            type="button"
                            onClick={handleOpenAddModal}
                            className="btn-add-user self-start"
                        >
                            Thêm người dùng
                        </button>

                        <div className="w-full lg:max-w-lg">
                            <input
                                type="text"
                                value={searchTerm}
                                onChange={(e) => {
                                    setSearchTerm(e.target.value);
                                    setCurrentPage(1);
                                }}
                                placeholder="Nhập vào tài khoản hoặc họ tên người dùng"
                                className="admin-search-input w-full"
                            />
                        </div>

                        {/* ==================== CHỖ NHÚNG AVATAR + MENU DROPDOWN ==================== */}
                        <AdminHeaderUser avatarSrc={IMAGES.adminAvatar} />
                    </div>

                    {/* Bảng danh sách người dùng */}
                    <div className="overflow-x-auto border border-gray-200">
                        <table className="admin-table w-full border-collapse text-center">
                            <thead>
                                <tr>
                                    <th className="w-16">STT</th>
                                    <th>Tài khoản</th>
                                    <th className="w-28">Người dùng</th>
                                    <th>Họ và tên</th>
                                    <th>Email</th>
                                    <th>Số điện thoại</th>
                                    <th className="w-56">
                                        <FontAwesomeIcon icon={faGear} />
                                    </th>
                                </tr>
                            </thead>
                            <tbody>
                                {paginatedUsers.length === 0 ? (
                                    <tr>
                                        <td
                                            colSpan={7}
                                            className="py-8 text-gray-400"
                                        >
                                            Không tìm thấy người dùng phù hợp
                                        </td>
                                    </tr>
                                ) : (
                                    paginatedUsers.map((user, index) => (
                                        <tr key={user.taiKhoan}>
                                            <td>
                                                {(currentPage - 1) * pageSize +
                                                    index +
                                                    1}
                                            </td>
                                            <td>{user.taiKhoan}</td>
                                            <td>{user.maLoaiNguoiDung}</td>
                                            <td>{user.hoTen}</td>
                                            <td>{user.email}</td>
                                            <td>{user.soDt}</td>
                                            <td>
                                                <div className="flex items-center justify-center gap-1.5">
                                                    <button
                                                        type="button"
                                                        onClick={() =>
                                                            handleOpenEnrollModal(
                                                                user,
                                                            )
                                                        }
                                                        className="btn-action btn-enroll"
                                                    >
                                                        Ghi danh
                                                    </button>
                                                    <button
                                                        type="button"
                                                        onClick={() =>
                                                            handleOpenEditModal(
                                                                user,
                                                            )
                                                        }
                                                        className="btn-action btn-edit"
                                                    >
                                                        Sửa
                                                    </button>
                                                    <button
                                                        type="button"
                                                        onClick={() =>
                                                            handleDeleteUser(
                                                                user.taiKhoan,
                                                            )
                                                        }
                                                        className="btn-action btn-delete"
                                                    >
                                                        Xóa
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>

                    {/* Phân trang */}
                    <div className="admin-pagination flex justify-center mt-6">
                        <Pagination
                            current={currentPage}
                            pageSize={pageSize}
                            total={filteredUsers.length}
                            onChange={(page) => setCurrentPage(page)}
                            showSizeChanger={false}
                            itemRender={(page, type, originalElement) => {
                                if (type === "prev") {
                                    return <span>{"< Trước"}</span>;
                                }
                                if (type === "next") {
                                    return <span>{"Sau >"}</span>;
                                }
                                return originalElement;
                            }}
                        />
                    </div>
                </div>
            </div>

            {/* ==================== MODAL 1: THÔNG TIN NGƯỜI DÙNG (THÊM / SỬA) ==================== */}
            <Modal
                open={isModalOpen}
                onCancel={() => setIsModalOpen(false)}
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
                        onFinish={handleSubmitUser}
                        autoComplete="off"
                    >
                        {/* Tài khoản (Khóa khi sửa nhưng vẫn giữ nền trắng) */}
                        <Form.Item
                            name="taiKhoan"
                            rules={[
                                {
                                    required: true,
                                    message: "Vui lòng nhập tài khoản!",
                                },
                            ]}
                            className="mb-3.5"
                        >
                            <Input
                                readOnly={Boolean(editingUser)}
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
                                    message: "Vui lòng nhập họ và tên!",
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
                                    message: "Vui lòng nhập email!",
                                },
                                {
                                    type: "email",
                                    message: "Email không đúng định dạng!",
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

                        {/* Mật khẩu + dòng nhắc màu đỏ khi Sửa */}
                        <Form.Item
                            name="matKhau"
                            rules={[
                                {
                                    required: true,
                                    message: "Vui lòng nhập mật khẩu!",
                                },
                            ]}
                            help={
                                editingUser ? (
                                    <span className="text-xs text-[#dc2626]">
                                        Nhập lại mật khẩu
                                    </span>
                                ) : undefined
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
                                    message: "Vui lòng nhập số điện thoại!",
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
                                    message: "Vui lòng chọn loại người dùng!",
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
                                {editingUser ? "Cập nhật" : "Thêm người dùng"}
                            </button>
                            <button
                                type="button"
                                onClick={() => setIsModalOpen(false)}
                                className="btn-modal-danger"
                            >
                                Đóng
                            </button>
                        </div>
                    </Form>
                </div>
            </Modal>

            {/* ==================== MODAL 2: GHI DANH KHÓA HỌC ==================== */}
            <Modal
                open={isEnrollModalOpen}
                onCancel={() => setIsEnrollModalOpen(false)}
                footer={null}
                centered
                closable={false}
                width={760}
                className="admin-enroll-modal"
            >
                <div className="space-y-5">
                    {/* Hàng 1: Chọn khóa học + nút Ghi danh */}
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-gray-200">
                        <span className="text-lg font-medium text-[#252525] shrink-0">
                            Chọn khóa học
                        </span>

                        <Select
                            showSearch
                            optionFilterProp="label"
                            value={selectedCourseId}
                            onChange={(val) => setSelectedCourseId(val)}
                            placeholder="Chọn khóa học"
                            className="w-full sm:w-80 enroll-course-select"
                            options={unregisteredCourses.map((c) => ({
                                value: c.maKhoaHoc,
                                label: c.tenKhoaHoc,
                            }))}
                        />

                        <button
                            type="button"
                            onClick={handleEnrollCourse}
                            className="btn-modal-primary shrink-0 self-end sm:self-auto"
                        >
                            Ghi danh
                        </button>
                    </div>

                    {/* Hàng 2: Bảng Khóa học chờ xác thực */}
                    <div className="pb-4 border-b border-gray-200">
                        <h3 className="text-lg font-medium text-[#252525] mb-3">
                            Khóa học chờ xác thực
                        </h3>

                        <table className="enroll-table w-full border-collapse text-center">
                            <thead>
                                <tr>
                                    <th className="w-24">STT</th>
                                    <th>Tên khóa học</th>
                                    <th className="w-48">Chờ xác nhận</th>
                                </tr>
                            </thead>
                            <tbody>
                                {pendingCourses.length === 0 ? (
                                    <tr>
                                        <td
                                            colSpan={3}
                                            className="py-3 text-xs text-gray-400"
                                        >
                                            .
                                        </td>
                                    </tr>
                                ) : (
                                    pendingCourses.map((course, idx) => (
                                        <tr key={course.maKhoaHoc}>
                                            <td>{idx + 1}</td>
                                            <td>{course.tenKhoaHoc}</td>
                                            <td>
                                                <div className="flex items-center justify-center gap-2">
                                                    <button
                                                        type="button"
                                                        onClick={() =>
                                                            handleApprovePending(
                                                                course,
                                                            )
                                                        }
                                                        className="btn-action-sm btn-approve"
                                                    >
                                                        Xác thực
                                                    </button>
                                                    <button
                                                        type="button"
                                                        onClick={() =>
                                                            handleCancelEnrollment(
                                                                course,
                                                                "pending",
                                                            )
                                                        }
                                                        className="btn-action-sm btn-remove"
                                                    >
                                                        Xóa
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>

                    {/* Hàng 3: Bảng Khóa học đã ghi danh */}
                    <div>
                        <h3 className="text-lg font-medium text-[#252525] mb-3">
                            Khóa học đã ghi danh
                        </h3>

                        <table className="enroll-table w-full border-collapse text-center">
                            <thead>
                                <tr>
                                    <th className="w-24">STT</th>
                                    <th>Tên khóa học</th>
                                    <th className="w-48">Chờ xác nhận</th>
                                </tr>
                            </thead>
                            <tbody>
                                {approvedCourses.length === 0 ? (
                                    <tr>
                                        <td
                                            colSpan={3}
                                            className="py-3 text-xs text-gray-400"
                                        >
                                            .
                                        </td>
                                    </tr>
                                ) : (
                                    approvedCourses.map((course, idx) => (
                                        <tr key={course.maKhoaHoc}>
                                            <td>{idx + 1}</td>
                                            <td>{course.tenKhoaHoc}</td>
                                            <td>
                                                <button
                                                    type="button"
                                                    onClick={() =>
                                                        handleCancelEnrollment(
                                                            course,
                                                            "approved",
                                                        )
                                                    }
                                                    className="btn-action-sm btn-remove"
                                                >
                                                    Xóa
                                                </button>
                                            </td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </Modal>
        </div>
    );
};

export default AdminUserPage;
