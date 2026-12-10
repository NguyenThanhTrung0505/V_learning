import api from "./api"; // Điều chỉnh đường dẫn import tới file axios instance của bạn

const userApi = {
    // 1. Lấy danh sách loại người dùng (HV: Học viên, GV: Giáo vụ)
    layDanhSachLoaiNguoiDung: () => {
        return api.get("/QuanLyNguoiDung/LayDanhSachLoaiNguoiDung");
    },

    // 2. Đăng nhập
    dangNhap: (data) => {
        // data: { taiKhoan, matKhau }
        return api.post("/QuanLyNguoiDung/DangNhap", data);
    },

    // 3. Đăng ký
    dangKy: (data) => {
        // data: { taiKhoan, matKhau, hoTen, soDT, maNhom, email }
        return api.post("/QuanLyNguoiDung/DangKy", data);
    },

    // 4. Lấy thông tin người dùng (theo token hiện tại)
    thongTinNguoiDung: () => {
        return api.post("/QuanLyNguoiDung/ThongTinNguoiDung");
    },

    // 5. Lấy danh sách người dùng
    layDanhSachNguoiDung: (tuKhoa = "", maNhom = "GP01") => {
        return api.get("/QuanLyNguoiDung/LayDanhSachNguoiDung", {
            params: {
                ...(tuKhoa && { tuKhoa }),
                MaNhom: maNhom,
            },
        });
    },

    // 6. Lấy danh sách người dùng phân trang
    layDanhSachNguoiDungPhanTrang: (
        tuKhoa = "",
        page = 1,
        pageSize = 10,
        maNhom = "GP01",
    ) => {
        return api.get("/QuanLyNguoiDung/LayDanhSachNguoiDung_PhanTrang", {
            params: {
                ...(tuKhoa && { tuKhoa }),
                page,
                pageSize,
                MaNhom: maNhom,
            },
        });
    },

    // 7. Tìm kiếm người dùng
    timKiemNguoiDung: (tuKhoa = "", maNhom = "GP01") => {
        return api.get("/QuanLyNguoiDung/TimKiemNguoiDung", {
            params: {
                ...(tuKhoa && { tuKhoa }),
                MaNhom: maNhom,
            },
        });
    },

    // 8. Lấy thông tin tài khoản (kèm danh sách khóa học đã ghi danh)
    thongTinTaiKhoan: () => {
        return api.post("/QuanLyNguoiDung/ThongTinTaiKhoan");
    },

    // 9. Thêm người dùng (Admin)
    themNguoiDung: (data) => {
        // data: { taiKhoan, matKhau, hoTen, soDT, maLoaiNguoiDung, maNhom, email }
        return api.post("/QuanLyNguoiDung/ThemNguoiDung", data);
    },

    // 10. Cập nhật thông tin người dùng
    capNhatThongTinNguoiDung: (data) => {
        // data: { taiKhoan, matKhau, hoTen, soDT, maLoaiNguoiDung, maNhom, email }
        return api.put("/QuanLyNguoiDung/CapNhatThongTinNguoiDung", data);
    },

    // 11. Xóa người dùng
    xoaNguoiDung: (taiKhoan) => {
        return api.delete("/QuanLyNguoiDung/XoaNguoiDung", {
            params: {
                TaiKhoan: taiKhoan,
            },
        });
    },

    // 12. Lấy danh sách khóa học chưa ghi danh của 1 tài khoản
    layDanhSachKhoaHocChuaGhiDanh: (taiKhoan) => {
        return api.post(
            "/QuanLyNguoiDung/LayDanhSachKhoaHocChuaGhiDanh",
            null,
            {
                params: {
                    TaiKhoan: taiKhoan,
                },
            },
        );
    },

    // 13. Lấy danh sách khóa học chờ xét duyệt của 1 tài khoản
    layDanhSachKhoaHocChoXetDuyet: (data) => {
        // data: { taiKhoan }
        return api.post("/QuanLyNguoiDung/LayDanhSachKhoaHocChoXetDuyet", data);
    },

    // 14. Lấy danh sách khóa học đã xét duyệt của 1 tài khoản
    layDanhSachKhoaHocDaXetDuyet: (data) => {
        // data: { taiKhoan }
        return api.post("/QuanLyNguoiDung/LayDanhSachKhoaHocDaXetDuyet", data);
    },

    // 15. Lấy danh sách người dùng chưa ghi danh vào 1 khóa học
    layDanhSachNguoiDungChuaGhiDanh: (data) => {
        // data: { maKhoaHoc }
        return api.post(
            "/QuanLyNguoiDung/LayDanhSachNguoiDungChuaGhiDanh",
            data,
        );
    },

    // 16. Lấy danh sách học viên chờ xét duyệt của 1 khóa học
    layDanhSachHocVienChoXetDuyet: (data) => {
        // data: { maKhoaHoc }
        return api.post("/QuanLyNguoiDung/LayDanhSachHocVienChoXetDuyet", data);
    },

    // 17. Lấy danh sách học viên đã tham gia khóa học
    layDanhSachHocVienKhoaHoc: (data) => {
        // data: { maKhoaHoc }
        return api.post("/QuanLyNguoiDung/LayDanhSachHocVienKhoaHoc", data);
    },
};

export default userApi;
