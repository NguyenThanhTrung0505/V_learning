import { useState } from "react";
import { Modal, Form, Input, Button } from "antd";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
    faUserClock,
    faLayerGroup,
    faSwatchbook,
    faSignal,
    faGraduationCap,
    faBook,
    faMagnifyingGlass,
    faClock,
    faCalendarDays,
    faStar,
} from "@fortawesome/free-solid-svg-icons";
import "../styles/profile.scss";

// ==================== CHỖ ĐIỀN ĐƯỜNG DẪN ẢNH CỦA BẠN ====================
const IMAGES = {
    userAvatar: "", // Avatar học viên Robert Nguyễn
    defaultCourse: "", // Ảnh thumbnail khóa học trong tab "Khóa học"
    instructorAvatar: "", // Avatar giảng viên trong danh sách khóa học đã ghi danh
    modalBgUnicorn:
        "https://demo2.cybersoft.edu.vn/static/media/hornor.a74f5377.gif",
};
// =========================================================================

const ProfilePage = () => {
    const [activeTab, setActiveTab] = useState("info"); // "info" | "courses"
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [searchCourse, setSearchCourse] = useState("");
    const [form] = Form.useForm();

    // State thông tin cá nhân (khởi tạo từ localStorage hoặc dữ liệu mẫu)
    const [userInfo, setUserInfo] = useState(() => {
        const saved = JSON.parse(localStorage.getItem("USER_LOGIN") || "null");
        return {
            taiKhoan: saved?.taiKhoan || "cat",
            hoTen: saved?.hoTen || "cat",
            email: saved?.email || "cat@gmail.com",
            soDT: saved?.soDT || "0999999888",
            maNhom: saved?.maNhom || "GP01",
            maLoaiNguoiDung: saved?.maLoaiNguoiDung || "HV",
            tenLoaiNguoiDung:
                saved?.maLoaiNguoiDung === "GV" ? "Giáo vụ" : "Học viên",
        };
    });

    // Dữ liệu mẫu danh sách khóa học đã ghi danh (thay bằng mảng chiTietKhoaHocGhiDanh từ API)
    const [enrolledCourses, setEnrolledCourses] = useState([
        {
            maKhoaHoc: "KH01",
            tenKhoaHoc: "Lập trình Front-End chuyên nghiệp",
            moTa: "ES6 là một chuẩn Javascript mới được đưa ra vào năm 2015 với nhiều quy tắc và cách sử dụng khác nhau...",
            hinhAnh: IMAGES.defaultCourse,
            giangVien: "Nguyễn Nam",
        },
        {
            maKhoaHoc: "KH02",
            tenKhoaHoc: "Bootcamp FullStack NodeJS & ReactJS",
            moTa: "Khóa học thực hành xây dựng dự án thực tế từ cơ bản đến nâng cao giúp bạn tự tin ứng tuyển...",
            hinhAnh: IMAGES.defaultCourse,
            giangVien: "Nguyễn Nam",
        },
    ]);

    const skills = [
        { name: "HTML", percent: 100, color: "#f4a261" },
        { name: "CSS", percent: 75, color: "#ed85ab" },
        { name: "JS", percent: 50, color: "#f6ba35" },
        { name: "REACT", percent: 80, color: "#264653" },
    ];

    const statsCards = [
        { icon: faUserClock, label: "Giờ học", value: "80" },
        { icon: faLayerGroup, label: "Điểm tổng", value: "80" },
        { icon: faSwatchbook, label: "Buổi học", value: "40" },
        { icon: faSignal, label: "Cấp độ", value: "Trung cấp" },
        { icon: faGraduationCap, label: "Học lực", value: "Khá" },
        { icon: faBook, label: "Bài tập", value: "100" },
    ];

    const openUpdateModal = () => {
        form.setFieldsValue({
            hoTen: userInfo.hoTen,
            matKhau: "",
            email: userInfo.email,
            soDT: userInfo.soDT,
        });
        setIsModalOpen(true);
    };

    const handleUpdateProfile = (values) => {
        const updated = {
            ...userInfo,
            hoTen: values.hoTen,
            email: values.email,
            soDT: values.soDT,
        };
        setUserInfo(updated);
        localStorage.setItem("USER_LOGIN", JSON.stringify(updated));
        setIsModalOpen(false);
        // Gọi API CapNhatThongTinNguoiDung tại đây
    };

    const handleCancelCourse = (maKhoaHoc) => {
        setEnrolledCourses((prev) =>
            prev.filter((item) => item.maKhoaHoc !== maKhoaHoc),
        );
        // Gọi API HuyGhiDanh tại đây
    };

    const filteredCourses = enrolledCourses.filter((c) =>
        c.tenKhoaHoc.toLowerCase().includes(searchCourse.toLowerCase()),
    );

    return (
        <div className="profile-page">
            {/* ==================== 1. BANNER TIÊU ĐỀ ==================== */}
            <section className="profile-banner">
                <div className="max-w-7xl mx-auto px-6 md:px-10 py-10">
                    <h1 className="text-2xl md:text-3xl font-bold text-white uppercase tracking-wide">
                        THÔNG TIN CÁ NHÂN
                    </h1>
                    <p className="text-xs md:text-sm text-white/90 uppercase mt-1 tracking-wider">
                        THÔNG TIN HỌC VIÊN
                    </p>
                </div>
            </section>

            {/* ==================== 2. NỘI DUNG CHÍNH (2 CỘT) ==================== */}
            <section className="max-w-7xl mx-auto px-6 md:px-10 py-10 pb-16">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                    {/* CỘT TRÁI (3/12): THẺ HỒ SƠ HỌC VIÊN */}
                    <div className="lg:col-span-3 flex flex-col items-center text-center pt-4">
                        <div className="w-36 h-36 rounded-full overflow-hidden bg-gray-200 mb-4 shadow-sm">
                            <img
                                src={IMAGES.userAvatar}
                                alt="Avatar học viên"
                                className="w-full h-full object-cover"
                            />
                        </div>

                        <h2 className="text-base font-bold text-[#252525]">
                            Robert Nguyễn
                        </h2>
                        <p className="text-xs text-[#8c8c8c] mt-1 mb-4">
                            Lập trình viên Front-end
                        </p>

                        <span className="badge-profile">Hồ sơ cá nhân</span>
                    </div>

                    {/* CỘT PHẢI (9/12): TABS THÔNG TIN CÁ NHÂN & KHÓA HỌC */}
                    <div className="lg:col-span-9">
                        {/* Thanh chuyển Tab */}
                        <div className="flex items-center border-b border-gray-200 mb-6">
                            <button
                                type="button"
                                onClick={() => setActiveTab("info")}
                                className={`profile-tab-btn ${
                                    activeTab === "info" ? "active" : ""
                                }`}
                            >
                                Thông tin cá nhân
                            </button>
                            <button
                                type="button"
                                onClick={() => setActiveTab("courses")}
                                className={`profile-tab-btn ${
                                    activeTab === "courses" ? "active" : ""
                                }`}
                            >
                                Khóa học
                            </button>
                        </div>

                        {/* ================= TAB 1: THÔNG TIN CÁ NHÂN ================= */}
                        {activeTab === "info" && (
                            <div>
                                {/* Thông tin tài khoản 2 cột + nút CẬP NHẬT */}
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pb-8 border-b border-gray-200 text-sm">
                                    <div className="space-y-4">
                                        <p>
                                            <strong className="text-[#252525]">
                                                Email:{" "}
                                            </strong>
                                            <span className="text-[#252525]">
                                                {userInfo.email}
                                            </span>
                                        </p>
                                        <p>
                                            <strong className="text-[#252525]">
                                                Họ và tên:{" "}
                                            </strong>
                                            <span className="text-[#252525]">
                                                {userInfo.hoTen}
                                            </span>
                                        </p>
                                        <p>
                                            <strong className="text-[#252525]">
                                                Số điện thoại:{" "}
                                            </strong>
                                            <span className="text-[#252525]">
                                                {userInfo.soDT}
                                            </span>
                                        </p>
                                    </div>

                                    <div className="space-y-4">
                                        <p>
                                            <strong className="text-[#252525]">
                                                Tài khoản:{" "}
                                            </strong>
                                            <span className="text-[#252525]">
                                                {userInfo.taiKhoan}
                                            </span>
                                        </p>
                                        <p>
                                            <strong className="text-[#252525]">
                                                Nhóm:{" "}
                                            </strong>
                                            <span className="text-[#252525]">
                                                {userInfo.maNhom}
                                            </span>
                                        </p>
                                        <p>
                                            <strong className="text-[#252525]">
                                                Đối tượng:{" "}
                                            </strong>
                                            <span className="text-[#252525]">
                                                {userInfo.tenLoaiNguoiDung}
                                            </span>
                                        </p>
                                        <div>
                                            <button
                                                type="button"
                                                onClick={openUpdateModal}
                                                className="btnGlobal btn-update-profile"
                                            >
                                                CẬP NHẬT
                                            </button>
                                        </div>
                                    </div>
                                </div>

                                {/* Phần dưới: KĨ NĂNG CỦA TÔI (trái) + 6 THẺ THỐNG KÊ (phải) */}
                                <div className="pt-8">
                                    <h3 className="text-lg font-bold text-[#252525] uppercase mb-6">
                                        KĨ NĂNG CỦA TÔI
                                    </h3>

                                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                                        {/* 4 thanh tiến độ kỹ năng */}
                                        <div className="lg:col-span-7 space-y-5">
                                            {skills.map((skill) => (
                                                <div
                                                    key={skill.name}
                                                    className="flex items-center gap-3"
                                                >
                                                    <span
                                                        style={{
                                                            backgroundColor:
                                                                skill.color,
                                                        }}
                                                        className="skill-badge shrink-0"
                                                    >
                                                        {skill.name}
                                                    </span>

                                                    <div className="flex-1 h-4 bg-gray-100 rounded-sm overflow-hidden">
                                                        <div
                                                            style={{
                                                                width: `${skill.percent}%`,
                                                                backgroundColor:
                                                                    skill.color,
                                                            }}
                                                            className="h-full skill-progress-striped transition-all duration-500"
                                                        ></div>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>

                                        {/* 6 ô thống kê màu xanh ngọc bo tròn */}
                                        <div className="lg:col-span-5 grid grid-cols-2 gap-3.5">
                                            {statsCards.map((stat, idx) => (
                                                <div
                                                    key={idx}
                                                    className="stat-pill flex items-center justify-center gap-3 px-4 py-3 text-white"
                                                >
                                                    <FontAwesomeIcon
                                                        icon={stat.icon}
                                                        className="text-lg shrink-0"
                                                    />
                                                    <div className="text-xs leading-tight">
                                                        <p className="font-semibold">
                                                            {stat.label}
                                                        </p>
                                                        <p className="font-bold mt-0.5">
                                                            {stat.value}
                                                        </p>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* ================= TAB 2: KHÓA HỌC CỦA TÔI ================= */}
                        {activeTab === "courses" && (
                            <div>
                                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                                    <h3 className="text-base font-bold text-[#252525] uppercase">
                                        KHÓA HỌC CỦA TÔI
                                    </h3>

                                    <div className="relative w-full sm:w-64">
                                        <input
                                            type="text"
                                            value={searchCourse}
                                            onChange={(e) =>
                                                setSearchCourse(e.target.value)
                                            }
                                            placeholder="Tìm kiếm..."
                                            className="w-full h-9 pl-3 pr-9 bg-gray-100 rounded text-sm outline-none focus:ring-1 focus:ring-[#41b294]"
                                        />
                                        <FontAwesomeIcon
                                            icon={faMagnifyingGlass}
                                            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 text-xs"
                                        />
                                    </div>
                                </div>

                                {filteredCourses.length === 0 ? (
                                    <p className="text-sm text-[#8c8c8c] py-8 text-center">
                                        Bạn chưa đăng ký khóa học nào.
                                    </p>
                                ) : (
                                    <div className="space-y-6">
                                        {filteredCourses.map((course) => (
                                            <div
                                                key={course.maKhoaHoc}
                                                className="flex flex-col md:flex-row items-start md:items-center justify-between gap-5 pb-6 border-b border-gray-100"
                                            >
                                                <div className="flex flex-col sm:flex-row items-start gap-5 flex-1">
                                                    <div className="w-full sm:w-60 h-36 bg-gray-100 overflow-hidden shrink-0">
                                                        <img
                                                            src={course.hinhAnh}
                                                            alt={
                                                                course.tenKhoaHoc
                                                            }
                                                            className="w-full h-full object-cover"
                                                        />
                                                    </div>

                                                    <div className="flex-1">
                                                        <h4 className="text-base font-bold text-[#252525] mb-1.5">
                                                            {course.tenKhoaHoc}
                                                        </h4>
                                                        <p className="text-sm text-[#8c8c8c] leading-relaxed mb-2.5">
                                                            {course.moTa}
                                                        </p>

                                                        <div className="flex flex-wrap items-center gap-4 text-xs text-[#252525] mb-2">
                                                            <span className="flex items-center gap-1.5">
                                                                <FontAwesomeIcon
                                                                    icon={
                                                                        faClock
                                                                    }
                                                                    className="text-[#f6ba35]"
                                                                />
                                                                8 giờ
                                                            </span>
                                                            <span className="flex items-center gap-1.5">
                                                                <FontAwesomeIcon
                                                                    icon={
                                                                        faCalendarDays
                                                                    }
                                                                    className="text-[#ed85ab]"
                                                                />
                                                                23 giờ
                                                            </span>
                                                            <span className="flex items-center gap-1.5">
                                                                <FontAwesomeIcon
                                                                    icon={
                                                                        faSignal
                                                                    }
                                                                    className="text-[#41b294]"
                                                                />
                                                                All level
                                                            </span>
                                                        </div>

                                                        <div className="flex items-center gap-0.5 text-xs text-[#f6ba35] mb-2">
                                                            <FontAwesomeIcon
                                                                icon={faStar}
                                                            />
                                                            <FontAwesomeIcon
                                                                icon={faStar}
                                                            />
                                                            <FontAwesomeIcon
                                                                icon={faStar}
                                                            />
                                                            <FontAwesomeIcon
                                                                icon={faStar}
                                                            />
                                                            <FontAwesomeIcon
                                                                icon={faStar}
                                                            />
                                                        </div>

                                                        <div className="flex items-center gap-2">
                                                            <img
                                                                src={
                                                                    IMAGES.instructorAvatar
                                                                }
                                                                alt={
                                                                    course.giangVien
                                                                }
                                                                className="w-7 h-7 rounded-full object-cover bg-gray-200"
                                                            />
                                                            <span className="text-xs font-medium text-[#252525]">
                                                                {
                                                                    course.giangVien
                                                                }
                                                            </span>
                                                        </div>
                                                    </div>
                                                </div>

                                                <button
                                                    type="button"
                                                    onClick={() =>
                                                        handleCancelCourse(
                                                            course.maKhoaHoc,
                                                        )
                                                    }
                                                    className="btnGlobal btn-cancel-course shrink-0 self-end md:self-center"
                                                >
                                                    HỦY KHÓA HỌC
                                                </button>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>
                        )}
                    </div>
                </div>
            </section>

            {/* ==================== MODAL CẬP NHẬT THÔNG TIN ==================== */}
            <Modal
                title="Chỉnh sửa thông tin cá nhân"
                open={isModalOpen}
                onCancel={() => setIsModalOpen(false)}
                footer={null}
                centered
                width={540}
                className="custom-profile-modal"
                style={{ "--modal-bg": `url(${IMAGES.modalBgUnicorn})` }}
            >
                <Form
                    form={form}
                    layout="vertical"
                    onFinish={handleUpdateProfile}
                    className="pt-2"
                >
                    <Form.Item
                        label="Họ và tên"
                        name="hoTen"
                        rules={[
                            {
                                required: true,
                                message: "Vui lòng nhập họ và tên!",
                            },
                        ]}
                    >
                        <Input placeholder="Họ tên" className="modal-input" />
                    </Form.Item>

                    <Form.Item
                        label="Mật khẩu"
                        name="matKhau"
                        rules={[
                            {
                                required: true,
                                message: "Vui lòng nhập mật khẩu!",
                            },
                        ]}
                    >
                        <Input.Password
                            placeholder="Mật khẩu"
                            className="modal-input"
                        />
                    </Form.Item>

                    <Form.Item
                        label="Email"
                        name="email"
                        rules={[
                            { required: true, message: "Vui lòng nhập email!" },
                            {
                                type: "email",
                                message: "Email không hợp lệ!",
                            },
                        ]}
                    >
                        <Input placeholder="Email" className="modal-input" />
                    </Form.Item>

                    <Form.Item
                        label="Số điện thoại"
                        name="soDT"
                        rules={[
                            {
                                required: true,
                                message: "Vui lòng nhập số điện thoại!",
                            },
                        ]}
                    >
                        <Input
                            placeholder="Số điện thoại"
                            className="modal-input"
                        />
                    </Form.Item>

                    <div className="flex justify-end gap-3 pt-4">
                        <button
                            type="button"
                            onClick={() => form.submit()}
                            className="btn-modal-submit"
                        >
                            Hoàn thành
                        </button>
                        <button
                            type="button"
                            onClick={() => setIsModalOpen(false)}
                            className="btn-modal-close"
                        >
                            Đóng
                        </button>
                    </div>
                </Form>
            </Modal>
        </div>
    );
};

export default ProfilePage;
