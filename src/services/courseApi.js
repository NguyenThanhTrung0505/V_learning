import api from "./api";

const courseApi = {
    // 1. Lấy danh sách khóa học
    layDanhSachKhoaHoc: (tenKhoaHoc = "", maNhom = "GP01") => {
        return api.get("/QuanLyKhoaHoc/LayDanhSachKhoaHoc", {
            params: {
                ...(tenKhoaHoc && { tenKhoaHoc }),
                MaNhom: maNhom,
            },
        });
    },

    // 2. Lấy danh mục khóa học
    layDanhMucKhoaHoc: (tenDanhMuc = "") => {
        return api.get("/QuanLyKhoaHoc/LayDanhMucKhoaHoc", {
            params: {
                ...(tenDanhMuc && { tenDanhMuc }),
            },
        });
    },

    // 3. Lấy khóa học theo danh mục
    layKhoaHocTheoDanhMuc: (maDanhMuc, maNhom = "GP01") => {
        return api.get("/QuanLyKhoaHoc/LayKhoaHocTheoDanhMuc", {
            params: {
                maDanhMuc,
                MaNhom: maNhom,
            },
        });
    },

    // 4. Lấy danh sách khóa học phân trang
    layDanhSachKhoaHocPhanTrang: (
        tenKhoaHoc = "",
        page = 1,
        pageSize = 10,
        maNhom = "GP01",
    ) => {
        return api.get("/QuanLyKhoaHoc/LayDanhSachKhoaHoc_PhanTrang", {
            params: {
                ...(tenKhoaHoc && { tenKhoaHoc }),
                page,
                pageSize,
                MaNhom: maNhom,
            },
        });
    },

    // 5. Lấy thông tin chi tiết khóa học
    layThongTinKhoaHoc: (maKhoaHoc) => {
        return api.get("/QuanLyKhoaHoc/LayThongTinKhoaHoc", {
            params: { maKhoaHoc },
        });
    },

    // 6. Lấy thông tin học viên khóa học
    layThongTinHocVienKhoaHoc: (maKhoaHoc) => {
        return api.get("/QuanLyKhoaHoc/LayThongTinHocVienKhoaHoc", {
            params: { maKhoaHoc },
        });
    },

    // 7. Thêm khóa học (JSON)
    themKhoaHoc: (data) => {
        // data: { maKhoaHoc, biDanh, tenKhoaHoc, moTa, luotXem, danhGia, hinhAnh, maNhom, ngayTao, maDanhMucKhoaHoc, taiKhoanNguoiTao }
        return api.post("/QuanLyKhoaHoc/ThemKhoaHoc", data);
    },

    // 8. Cập nhật khóa học (JSON)
    capNhatKhoaHoc: (data) => {
        return api.put("/QuanLyKhoaHoc/CapNhatKhoaHoc", data);
    },

    // 9. Xóa khóa học
    xoaKhoaHoc: (maKhoaHoc) => {
        return api.delete("/QuanLyKhoaHoc/XoaKhoaHoc", {
            params: { MaKhoaHoc: maKhoaHoc },
        });
    },

    // 10. Ghi danh khóa học (Admin duyệt)
    ghiDanhKhoaHoc: (data) => {
        // data: { maKhoaHoc, taiKhoan }
        return api.post("/QuanLyKhoaHoc/GhiDanhKhoaHoc", data);
    },

    // 11. Đăng ký khóa học (Học viên tự đăng ký)
    dangKyKhoaHoc: (data) => {
        // data: { maKhoaHoc, taiKhoan }
        return api.post("/QuanLyKhoaHoc/DangKyKhoaHoc", data);
    },

    // 12. Hủy ghi danh
    huyGhiDanh: (data) => {
        // data: { maKhoaHoc, taiKhoan }
        return api.post("/QuanLyKhoaHoc/HuyGhiDanh", data);
    },

    // 13. Upload hình ảnh khóa học
    uploadHinhAnhKhoaHoc: (formData) => {
        return api.post("/QuanLyKhoaHoc/UploadHinhAnhKhoaHoc", formData, {
            headers: { "Content-Type": "multipart/form-data" },
        });
    },

    // 14. Demo (Convert)
    demo: (data) => {
        return api.put("/QuanLyKhoaHoc/demo", data);
    },

    // 15. Cập nhật khóa học kèm upload hình
    capNhatKhoaHocUpload: (formData) => {
        return api.post("/QuanLyKhoaHoc/CapNhatKhoaHocUpload", formData, {
            headers: { "Content-Type": "multipart/form-data" },
        });
    },

    // 16. Thêm khóa học kèm upload hình
    themKhoaHocUploadHinh: (formData) => {
        return api.post("/QuanLyKhoaHoc/ThemKhoaHocUploadHinh", formData, {
            headers: { "Content-Type": "multipart/form-data" },
        });
    },

    // 17. Upload hình ảnh (POST /api/QuanLyKhoaHoc)
    uploadHinhAnh: (formData, tenKhoaHoc, maNhom = "GP01") => {
        return api.post("/QuanLyKhoaHoc", formData, {
            params: { tenKhoaHoc, maNhom },
            headers: { "Content-Type": "multipart/form-data" },
        });
    },
};

export default courseApi;
