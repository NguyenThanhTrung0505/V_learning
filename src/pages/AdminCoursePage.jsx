import { useCallback, useEffect, useMemo, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Modal, Form, Input, Select, Pagination } from "antd";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
    faHouse,
    faUser,
    faBriefcase,
    faGear,
    faCalendarDays,
    faEye,
    faLayerGroup,
} from "@fortawesome/free-solid-svg-icons";
import "../styles/adminUser.scss";
import "../styles/adminCourse.scss";
import AdminHeaderUser from "../components/AdminHeaderUser";
import { useAuthStore } from "../stores/useAuthStore";
import courseApi from "../services/courseApi";
import userApi from "../services/userApi";
import { toast } from "react-toastify";

const IMAGES = {
    adminAvatar: null, // Avatar admin góc trên phải
    defaultCourseImg: null, // Ảnh thumbnail khóa học mặc định trong bảng
    reactPlaceholder: null, // Ảnh logo React mặc định ở khung Mô tả khóa học khi Thêm mới
};

const AdminCoursePage = () => {
    const authUser = useAuthStore((state) => state.user);
    const [form] = Form.useForm();

    // State tìm kiếm & phân trang danh sách khóa học
    const [searchTerm, setSearchTerm] = useState("");
    const [currentPage, setCurrentPage] = useState(1);
    const pageSize = 5;

    // State Modal Thêm / Cập nhật khóa học
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingCourse, setEditingCourse] = useState(null);
    const [previewImage, setPreviewImage] = useState(null);
    const [selectedFileName, setSelectedFileName] = useState(
        "Không có tệp nào được chọn",
    );
    const [selectedFile, setSelectedFile] = useState(null);

    // State Modal Ghi danh học viên cho khóa học
    const [isEnrollModalOpen, setIsEnrollModalOpen] = useState(false);
    const [enrollingCourse, setEnrollingCourse] = useState(null);
    const [selectedUserAccount, setSelectedUserAccount] = useState(undefined);
    const [searchPendingStudent, setSearchPendingStudent] = useState("");
    const [searchApprovedStudent, setSearchApprovedStudent] = useState("");

    // Danh sách học viên chưa ghi danh vào khóa học này (cho dropdown Chọn người dùng)
    const [unregisteredUsers, setUnregisteredUsers] = useState([]);
    const [pendingStudents, setPendingStudents] = useState([]);
    const [approvedStudents, setApprovedStudents] = useState([]);

    const adminName = authUser?.taiKhoan || "Admin";

    const [courses, setCourses] = useState([]);

    const fetchCourses = useCallback(async (keyword = "") => {
        const res = await courseApi.layDanhSachKhoaHoc(keyword);
        return Array.isArray(res.data) ? res.data : res.data?.content || [];
    }, []);

    const refreshCourses = useCallback(async (keyword = "") => {
        try {
            setCourses(await fetchCourses(keyword));
        } catch (error) {
            toast.error(
                error?.response?.data?.content ||
                    "Không thể tải danh sách khóa học",
            );
        }
    }, [fetchCourses]);

    useEffect(() => {
        let isCurrent = true;
        fetchCourses(searchTerm)
            .then((nextCourses) => {
                if (isCurrent) setCourses(nextCourses);
            })
            .catch((error) => {
                if (isCurrent) {
                    toast.error(
                        error?.response?.data?.content ||
                            "Không thể tải danh sách khóa học",
                    );
                }
            });
        return () => {
            isCurrent = false;
        };
    }, [fetchCourses, searchTerm]);

    const categoryOptions = [
        { value: "BackEnd", label: "Lập trình Backend-BackEnd" },
        { value: "Design", label: "Thiết kế Web-Design" },
        { value: "DiDong", label: "Lập trình di động-DiDong" },
        { value: "FrontEnd", label: "Lập trình Front end-FrontEnd" },
        { value: "FullStack", label: "Lập trình Full Stack-FullStack" },
        { value: "TuDuy", label: "Tư duy lập trình-TuDuy" },
    ];

    const creatorOptions = [
        { value: "admin", label: "admin" },
        { value: "ducnguyen", label: "Đức Nguyễn" },
        { value: adminName, label: adminName },
    ];

    const groupOptions = [
        { value: "GP01", label: "GP01" },
        { value: "GP02", label: "GP02" },
        { value: "GP03", label: "GP03" },
        { value: "GP04", label: "GP04" },
        { value: "GP05", label: "GP05" },
    ];

    // Lọc danh sách khóa học theo từ khóa tìm kiếm
    const filteredCourses = useMemo(() => {
        const kw = searchTerm.trim().toLowerCase();
        if (!kw) return courses;
        return courses.filter(
            (c) =>
                c.tenKhoaHoc.toLowerCase().includes(kw) ||
                c.maKhoaHoc.toLowerCase().includes(kw),
        );
    }, [courses, searchTerm]);

    const paginatedCourses = filteredCourses.slice(
        (currentPage - 1) * pageSize,
        currentPage * pageSize,
    );

    // ==================== XỬ LÝ MODAL THÊM / SỬA KHÓA HỌC ====================
    const handleOpenAddModal = () => {
        setEditingCourse(null);
        form.resetFields();
        setPreviewImage(IMAGES.reactPlaceholder);
        setSelectedFileName("Không có tệp nào được chọn");
        setSelectedFile(null);
        setIsModalOpen(true);
    };

    const handleOpenEditModal = (course) => {
        setEditingCourse(course);
        form.setFieldsValue({
            maKhoaHoc: course.maKhoaHoc,
            tenKhoaHoc: course.tenKhoaHoc,
            maDanhMucKhoaHoc: course.maDanhMucKhoaHoc,
            ngayTao: course.ngayTao,
            danhGia: course.danhGia,
            luotXem: course.luotXem,
            taiKhoanNguoiTao: course.nguoiTao?.taiKhoan,
            maNhom: course.maNhom,
            moTa: course.moTa,
        });
        setPreviewImage(course.hinhAnh || IMAGES.reactPlaceholder);
        setSelectedFileName("Không có tệp nào được chọn");
        setSelectedFile(null);
        setIsModalOpen(true);
    };

    // Xử lý khi chọn tệp ảnh từ máy
    const handleFileChange = (e) => {
        const file = e.target.files?.[0];
        if (!file) return;
        setSelectedFile(file);
        setSelectedFileName(file.name);
        const reader = new FileReader();
        reader.onload = (event) => {
            setPreviewImage(event.target?.result || null);
        };
        reader.readAsDataURL(file);
    };

    const handleSubmitCourse = async (values) => {
        const payload = {
            ...values,
            maNhom: values.maNhom || "GP01",
            taiKhoanNguoiTao:
                values.taiKhoanNguoiTao || authUser?.taiKhoan || adminName,
            luotXem: Number(values.luotXem || 0),
            danhGia: Number(values.danhGia || 0),
        };

        try {
            if (editingCourse) {
                if (selectedFile) {
                    const formData = new FormData();
                    Object.entries({ ...payload, hinhAnh: undefined }).forEach(
                        ([key, value]) => {
                            if (value !== undefined)
                                formData.append(key, value);
                        },
                    );
                    formData.append("file", selectedFile);
                    await courseApi.capNhatKhoaHocUpload(formData);
                } else {
                    await courseApi.capNhatKhoaHoc({
                        ...payload,
                        hinhAnh: editingCourse.hinhAnh || "",
                    });
                }
                toast.success("Cập nhật khóa học thành công");
            } else {
                if (selectedFile) {
                    const formData = new FormData();
                    Object.entries(payload).forEach(([key, value]) => {
                        if (value !== undefined) formData.append(key, value);
                    });
                    formData.append("file", selectedFile);
                    await courseApi.themKhoaHocUploadHinh(formData);
                } else {
                    await courseApi.themKhoaHoc({
                        ...payload,
                        hinhAnh: "",
                    });
                }
                toast.success("Thêm khóa học thành công");
            }
            setIsModalOpen(false);
            setSelectedFile(null);
            form.resetFields();
            await refreshCourses(searchTerm);
        } catch (error) {
            toast.error(
                error?.response?.data?.content || "Thao tác khóa học thất bại",
            );
        }
    };

    const handleDeleteCourse = async (course) => {
        try {
            await courseApi.xoaKhoaHoc(course.maKhoaHoc);
            toast.success("Xóa khóa học thành công");
            await refreshCourses(searchTerm);
        } catch (error) {
            toast.error(
                error?.response?.data?.content || "Xóa khóa học thất bại",
            );
        }
    };

    // ==================== XỬ LÝ MODAL GHI DANH HỌC VIÊN ====================
    const handleOpenEnrollModal = async (course) => {
        setEnrollingCourse(course);
        setSelectedUserAccount(undefined);
        setSearchPendingStudent("");
        setSearchApprovedStudent("");
        setPendingStudents([]);
        setApprovedStudents([]);
        setIsEnrollModalOpen(true);
        try {
            const [unregistered, pending, approved] = await Promise.all([
                userApi.layDanhSachNguoiDungChuaGhiDanh({
                    maKhoaHoc: course.maKhoaHoc,
                }),
                userApi.layDanhSachHocVienChoXetDuyet({
                    maKhoaHoc: course.maKhoaHoc,
                }),
                userApi.layDanhSachHocVienKhoaHoc({
                    maKhoaHoc: course.maKhoaHoc,
                }),
            ]);
            setUnregisteredUsers(
                Array.isArray(unregistered.data)
                    ? unregistered.data
                    : unregistered.data?.content || [],
            );
            setPendingStudents(
                Array.isArray(pending.data)
                    ? pending.data
                    : pending.data?.content || [],
            );
            setApprovedStudents(
                Array.isArray(approved.data)
                    ? approved.data
                    : approved.data?.content || [],
            );
        } catch (error) {
            toast.error(
                error?.response?.data?.content ||
                    "Không thể tải danh sách học viên",
            );
        }
    };

    const handleEnrollStudent = async () => {
        if (!selectedUserAccount) return;
        try {
            await courseApi.ghiDanhKhoaHoc({
                maKhoaHoc: enrollingCourse.maKhoaHoc,
                taiKhoan: selectedUserAccount,
            });
            toast.success("Ghi danh học viên thành công");
            setSelectedUserAccount(undefined);
            await handleOpenEnrollModal(enrollingCourse);
        } catch (error) {
            toast.error(
                error?.response?.data?.content || "Ghi danh học viên thất bại",
            );
        }
    };

    const handleApproveStudent = async (student) => {
        try {
            await courseApi.ghiDanhKhoaHoc({
                maKhoaHoc: enrollingCourse.maKhoaHoc,
                taiKhoan: student.taiKhoan,
            });
            toast.success("Xác thực học viên thành công");
            await handleOpenEnrollModal(enrollingCourse);
        } catch (error) {
            toast.error(
                error?.response?.data?.content || "Xác thực học viên thất bại",
            );
        }
    };

    const handleRemoveStudent = async (student) => {
        try {
            await courseApi.huyGhiDanh({
                maKhoaHoc: enrollingCourse.maKhoaHoc,
                taiKhoan: student.taiKhoan,
            });
            toast.success("Hủy ghi danh học viên thành công");
            await handleOpenEnrollModal(enrollingCourse);
        } catch (error) {
            toast.error(
                error?.response?.data?.content ||
                    "Hủy ghi danh học viên thất bại",
            );
        }
    };

    const filteredPendingStudents = pendingStudents.filter(
        (s) =>
            s.hoTen
                .toLowerCase()
                .includes(searchPendingStudent.toLowerCase()) ||
            s.soDt.includes(searchPendingStudent),
    );

    const filteredApprovedStudents = approvedStudents.filter(
        (s) =>
            s.hoTen
                .toLowerCase()
                .includes(searchApprovedStudent.toLowerCase()) ||
            s.soDt.includes(searchApprovedStudent),
    );

    return (
        <div className="admin-layout-wrapper min-h-screen flex p-3 md:p-4">
            <div className="admin-shell w-full bg-white rounded-xl shadow-xl flex overflow-hidden">
                {/* 1. SIDEBAR TRÁI */}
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
                    {/* Thanh công cụ trên cùng */}
                    <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-6">
                        <button
                            type="button"
                            onClick={handleOpenAddModal}
                            className="btn-add-user self-start"
                        >
                            Thêm khóa học
                        </button>

                        <div className="w-full lg:max-w-lg">
                            <input
                                type="text"
                                value={searchTerm}
                                onChange={(e) => {
                                    setSearchTerm(e.target.value);
                                    setCurrentPage(1);
                                }}
                                placeholder="Nhập vào khóa học cần tìm"
                                className="admin-search-input w-full"
                            />
                        </div>

                        <AdminHeaderUser avatarSrc={IMAGES.adminAvatar} />
                    </div>

                    {/* Bảng danh sách khóa học */}
                    <div className="overflow-x-auto border border-gray-200">
                        <table className="admin-table admin-course-table w-full border-collapse text-center">
                            <thead>
                                <tr>
                                    <th className="w-16">STT</th>
                                    <th className="w-36">Mã khóa học</th>
                                    <th>Tên khóa học</th>
                                    <th className="w-56">Hình ảnh</th>
                                    <th className="w-28">Lượt xem</th>
                                    <th className="w-36">Người tạo</th>
                                    <th className="w-56">
                                        <FontAwesomeIcon icon={faGear} />
                                    </th>
                                </tr>
                            </thead>
                            <tbody>
                                {paginatedCourses.length === 0 ? (
                                    <tr>
                                        <td
                                            colSpan={7}
                                            className="py-8 text-gray-400"
                                        >
                                            Không tìm thấy khóa học phù hợp
                                        </td>
                                    </tr>
                                ) : (
                                    paginatedCourses.map((course, index) => (
                                        <tr
                                            key={`${course.maKhoaHoc}-${index}`}
                                        >
                                            <td>
                                                {(currentPage - 1) * pageSize +
                                                    index +
                                                    1}
                                            </td>
                                            <td>{course.maKhoaHoc}</td>
                                            <td>{course.tenKhoaHoc}</td>
                                            <td className="p-0!">
                                                <div className="w-full h-24 bg-gray-100 overflow-hidden flex items-center justify-center">
                                                    <img
                                                        src={course.hinhAnh}
                                                        alt={course.tenKhoaHoc}
                                                        className="w-full h-full object-cover"
                                                    />
                                                </div>
                                            </td>
                                            <td>{course.luotXem}</td>
                                            <td>{course.nguoiTao?.hoTen}</td>
                                            <td>
                                                <div className="flex items-center justify-center gap-1.5">
                                                    <button
                                                        type="button"
                                                        onClick={() =>
                                                            handleOpenEnrollModal(
                                                                course,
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
                                                                course,
                                                            )
                                                        }
                                                        className="btn-action btn-edit"
                                                    >
                                                        Sửa
                                                    </button>
                                                    <button
                                                        type="button"
                                                        onClick={() =>
                                                            handleDeleteCourse(
                                                                course,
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
                            total={filteredCourses.length}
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

            {/* ==================== MODAL 1: THÊM KHÓA HỌC / CẬP NHẬT ==================== */}
            <Modal
                open={isModalOpen}
                onCancel={() => setIsModalOpen(false)}
                footer={null}
                centered
                closable={false}
                width={820}
                className="admin-course-modal"
            >
                <div className="py-1 px-1">
                    <h2 className="text-2xl font-medium text-[#252525] text-center uppercase mb-6">
                        {editingCourse ? "CẬP NHẬT" : "THÊM KHÓA HỌC"}
                    </h2>

                    <Form
                        form={form}
                        layout="vertical"
                        onFinish={handleSubmitCourse}
                        autoComplete="off"
                    >
                        {/* Lưới 2 cột các trường thông tin khóa học */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-1">
                            {/* Cột 1: Mã khóa học */}
                            <Form.Item
                                name="maKhoaHoc"
                                rules={[
                                    {
                                        required: true,
                                        message:
                                            "Mã khóa học không được để trống",
                                    },
                                ]}
                                className="mb-3.5"
                            >
                                <Input
                                    addonBefore={
                                        <FontAwesomeIcon
                                            icon={faUser}
                                            className="text-[#495057] w-4"
                                        />
                                    }
                                    placeholder="Mã khóa học"
                                    className="modal-addon-input"
                                />
                            </Form.Item>

                            {/* Cột 2: Tên khóa học */}
                            <Form.Item
                                name="tenKhoaHoc"
                                rules={[
                                    {
                                        required: true,
                                        message:
                                            "Tên khóa học không được để trống",
                                    },
                                ]}
                                className="mb-3.5"
                            >
                                <Input
                                    addonBefore={
                                        <FontAwesomeIcon
                                            icon={faBriefcase}
                                            className="text-[#495057] w-4"
                                        />
                                    }
                                    placeholder="Tên khóa học"
                                    className="modal-addon-input"
                                />
                            </Form.Item>

                            {/* Cột 1: Danh mục khóa học */}
                            {/* <Form.Item
                                name="maDanhMucKhoaHoc"
                                rules={[
                                    {
                                        required: true,
                                        message: "Vui lòng chọn danh mục!",
                                    },
                                ]}
                                className="mb-3.5"
                            >
                                <div className="modal-select-group flex items-stretch">
                                    <span className="select-addon flex items-center justify-center">
                                        <FontAwesomeIcon
                                            icon={faBriefcase}
                                            className="text-[#495057] w-4"
                                        />
                                    </span>
                                    <Select
                                        placeholder="Danh mục khóa học"
                                        className="flex-1 modal-custom-select"
                                        options={categoryOptions}
                                    />
                                </div>
                            </Form.Item> */}
                            <div className="mb-3.5">
                                <div className="modal-select-group flex items-start">
                                    <span className="select-addon flex items-center justify-center h-8">
                                        <FontAwesomeIcon
                                            icon={faBriefcase}
                                            className="text-[#495057] w-4"
                                        />
                                    </span>
                                    <Form.Item
                                        name="maDanhMucKhoaHoc"
                                        rules={[
                                            {
                                                required: true,
                                                message:
                                                    "Vui lòng chọn danh mục!",
                                            },
                                        ]}
                                        className="flex-1 mb-0"
                                    >
                                        <Select
                                            placeholder="Danh mục khóa học"
                                            className="w-full modal-custom-select"
                                            options={categoryOptions}
                                        />
                                    </Form.Item>
                                </div>
                            </div>

                            {/* Cột 2: Ngày tạo */}
                            <Form.Item
                                name="ngayTao"
                                rules={[
                                    {
                                        required: true,
                                        message: "Vui lòng nhập ngày tạo!",
                                    },
                                ]}
                                className="mb-3.5"
                            >
                                <Input
                                    addonBefore={
                                        <FontAwesomeIcon
                                            icon={faCalendarDays}
                                            className="text-[#495057] w-4"
                                        />
                                    }
                                    placeholder="Ngày tạo"
                                    className="modal-addon-input"
                                />
                            </Form.Item>

                            {/* Cột 1: Đánh giá */}
                            <Form.Item name="danhGia" className="mb-3.5">
                                <Input
                                    type="number"
                                    addonBefore={
                                        <FontAwesomeIcon
                                            icon={faUser}
                                            className="text-[#495057] w-4"
                                        />
                                    }
                                    placeholder="Đánh giá"
                                    className="modal-addon-input"
                                />
                            </Form.Item>

                            {/* Cột 2: Lượt xem */}
                            <Form.Item name="luotXem" className="mb-3.5">
                                <Input
                                    type="number"
                                    addonBefore={
                                        <FontAwesomeIcon
                                            icon={faEye}
                                            className="text-[#495057] w-4"
                                        />
                                    }
                                    placeholder="Lượt xem"
                                    className="modal-addon-input"
                                />
                            </Form.Item>

                            {/* Cột 1: Người tạo */}
                            <Form.Item
                                name="taiKhoanNguoiTao"
                                className="mb-3.5"
                            >
                                <div className="modal-select-group flex items-stretch">
                                    <span className="select-addon flex items-center justify-center">
                                        <FontAwesomeIcon
                                            icon={faBriefcase}
                                            className="text-[#495057] w-4"
                                        />
                                    </span>
                                    <Select
                                        placeholder="Người tạo"
                                        className="flex-1 modal-custom-select"
                                        options={creatorOptions}
                                    />
                                </div>
                            </Form.Item>

                            {/* Cột 2: Chọn tệp hình ảnh */}
                            <div className="mb-3.5 flex items-center h-10">
                                <label className="custom-file-upload flex items-center gap-2 cursor-pointer text-sm text-[#252525]">
                                    <span className="file-btn">Chọn tệp</span>
                                    <span className="truncate max-w-52.5">
                                        {selectedFileName}
                                    </span>
                                    <input
                                        type="file"
                                        accept="image/*"
                                        onChange={handleFileChange}
                                        className="hidden"
                                    />
                                </label>
                            </div>

                            {/* Cột 1: Mã nhóm */}
                            <Form.Item name="maNhom" className="mb-4">
                                <div className="modal-select-group flex items-stretch">
                                    <span className="select-addon flex items-center justify-center">
                                        <FontAwesomeIcon
                                            icon={faLayerGroup}
                                            className="text-[#495057] w-4"
                                        />
                                    </span>
                                    <Select
                                        placeholder="Mã nhóm"
                                        className="flex-1 modal-custom-select"
                                        options={groupOptions}
                                    />
                                </div>
                            </Form.Item>
                        </div>

                        {/* Khung Mô tả khóa học phía dưới */}
                        <div className="course-desc-box border border-gray-200 rounded-sm overflow-hidden mb-5">
                            <div className="bg-[#f3f4f6] px-4 py-2.5 text-base font-medium text-[#252525] border-b border-gray-200">
                                Mô tả khóa học
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-12">
                                {/* Cột trái: Ảnh preview khóa học */}
                                <div className="md:col-span-4 border-b md:border-b-0 md:border-r border-gray-200 p-4 flex items-center justify-center min-h-40 bg-white">
                                    <img
                                        src={previewImage}
                                        alt="Preview khóa học"
                                        className="max-h-36 w-auto object-contain"
                                    />
                                </div>

                                {/* Cột phải: Textarea nhập mô tả */}
                                <div className="md:col-span-8">
                                    <Form.Item name="moTa" className="mb-0">
                                        <Input.TextArea
                                            rows={6}
                                            placeholder="Nhập mô tả"
                                            className="course-desc-textarea"
                                        />
                                    </Form.Item>
                                </div>
                            </div>
                        </div>

                        {/* Hàng nút dưới cùng */}
                        <div className="flex items-center justify-end gap-2.5">
                            <button type="submit" className="btn-modal-primary">
                                {editingCourse ? "CẬP NHẬT" : "Thêm khóa học"}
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

            {/* ==================== MODAL 2: GHI DANH HỌC VIÊN ==================== */}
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
                    {/* Hàng 1: Chọn người dùng + nút Ghi danh */}
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-gray-200">
                        <span className="text-lg font-medium text-[#252525] shrink-0">
                            Chọn người dùng
                        </span>

                        <Select
                            showSearch
                            optionFilterProp="label"
                            value={selectedUserAccount}
                            onChange={(val) => setSelectedUserAccount(val)}
                            placeholder="Tên người dùng"
                            className="w-full sm:w-80 enroll-course-select"
                            options={unregisteredUsers.map((u) => ({
                                value: u.taiKhoan,
                                label: `${u.hoTen} (${u.taiKhoan})`,
                            }))}
                        />

                        <button
                            type="button"
                            onClick={handleEnrollStudent}
                            className="btn-modal-primary shrink-0 self-end sm:self-auto"
                        >
                            Ghi danh
                        </button>
                    </div>

                    {/* Hàng 2: Học viên chờ xác thực */}
                    <div className="pb-4 border-b border-gray-200">
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-3">
                            <h3 className="text-lg font-medium text-[#252525]">
                                Học viên chờ xác thực
                            </h3>
                            <input
                                type="text"
                                value={searchPendingStudent}
                                onChange={(e) =>
                                    setSearchPendingStudent(e.target.value)
                                }
                                placeholder="Nhập tên học viên hoặc số điện thoại"
                                className="enroll-student-search"
                            />
                        </div>

                        <table className="enroll-table w-full border-collapse text-center">
                            <thead>
                                <tr>
                                    <th className="w-20">STT</th>
                                    <th>Tài khoản</th>
                                    <th>Học viên</th>
                                    <th className="w-44">Chờ xác nhận</th>
                                </tr>
                            </thead>
                            <tbody>
                                {filteredPendingStudents.length === 0 ? (
                                    <tr>
                                        <td
                                            colSpan={4}
                                            className="py-3 text-xs text-gray-400"
                                        >
                                            .
                                        </td>
                                    </tr>
                                ) : (
                                    filteredPendingStudents.map(
                                        (student, idx) => (
                                            <tr key={student.taiKhoan}>
                                                <td>{idx + 1}</td>
                                                <td>{student.taiKhoan}</td>
                                                <td>{student.hoTen}</td>
                                                <td>
                                                    <div className="flex items-center justify-center gap-2">
                                                        <button
                                                            type="button"
                                                            onClick={() =>
                                                                handleApproveStudent(
                                                                    student,
                                                                )
                                                            }
                                                            className="btn-action-sm btn-approve"
                                                        >
                                                            Xác thực
                                                        </button>
                                                        <button
                                                            type="button"
                                                            onClick={() =>
                                                                handleRemoveStudent(
                                                                    student,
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
                                        ),
                                    )
                                )}
                            </tbody>
                        </table>
                    </div>

                    {/* Hàng 3: Học viên đã tham gia khóa học */}
                    <div>
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-3">
                            <h3 className="text-lg font-medium text-[#252525]">
                                Học viên đã tham gia khóa học
                            </h3>
                            <input
                                type="text"
                                value={searchApprovedStudent}
                                onChange={(e) =>
                                    setSearchApprovedStudent(e.target.value)
                                }
                                placeholder="Nhập tên học viên hoặc số điện thoại"
                                className="enroll-student-search"
                            />
                        </div>

                        <table className="enroll-table w-full border-collapse text-center">
                            <thead>
                                <tr>
                                    <th className="w-20">STT</th>
                                    <th>Tài khoản</th>
                                    <th>Học viên</th>
                                    <th className="w-44">Chờ xác nhận</th>
                                </tr>
                            </thead>
                            <tbody>
                                {filteredApprovedStudents.length === 0 ? (
                                    <tr>
                                        <td
                                            colSpan={4}
                                            className="py-3 text-xs text-gray-400"
                                        >
                                            .
                                        </td>
                                    </tr>
                                ) : (
                                    filteredApprovedStudents.map(
                                        (student, idx) => (
                                            <tr key={student.taiKhoan}>
                                                <td>{idx + 1}</td>
                                                <td>{student.taiKhoan}</td>
                                                <td>{student.hoTen}</td>
                                                <td>
                                                    <button
                                                        type="button"
                                                        onClick={() =>
                                                            handleRemoveStudent(
                                                                student,
                                                                "approved",
                                                            )
                                                        }
                                                        className="btn-action-sm btn-remove"
                                                    >
                                                        Xóa
                                                    </button>
                                                </td>
                                            </tr>
                                        ),
                                    )
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </Modal>
        </div>
    );
};

export default AdminCoursePage;
