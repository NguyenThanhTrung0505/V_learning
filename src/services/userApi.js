import api from "./api";

const userApi = {
    layDanhSachLoaiNguoiDung: () => {
        return api.get("/QuanLyNguoiDung/LayDanhSachLoaiNguoiDung");
    },

    dangNhap: (data) => {
        return api.post("/QuanLyNguoiDung/DangNhap", data);
    },

    dangKy: (data) => {
        return api.post("/QuanLyNguoiDung/DangKy", data);
    },

    thongTinNguoiDung: () => {
        return api.post("/QuanLyNguoiDung/ThongTinNguoiDung");
    },

    layDanhSachNguoiDung: (tuKhoa = "", maNhom = "GP01") => {
        return api.get("/QuanLyNguoiDung/LayDanhSachNguoiDung", {
            params: {
                ...(tuKhoa && { tuKhoa }),
                MaNhom: maNhom,
            },
        });
    },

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

    timKiemNguoiDung: (tuKhoa = "", maNhom = "GP01") => {
        return api.get("/QuanLyNguoiDung/TimKiemNguoiDung", {
            params: {
                ...(tuKhoa && { tuKhoa }),
                MaNhom: maNhom,
            },
        });
    },

    thongTinTaiKhoan: () => {
        return api.post("/QuanLyNguoiDung/ThongTinTaiKhoan");
    },

    themNguoiDung: (data) => {
        return api.post("/QuanLyNguoiDung/ThemNguoiDung", data);
    },

    capNhatThongTinNguoiDung: (data) => {
        return api.put("/QuanLyNguoiDung/CapNhatThongTinNguoiDung", data);
    },

    xoaNguoiDung: (taiKhoan) => {
        return api.delete("/QuanLyNguoiDung/XoaNguoiDung", {
            params: {
                TaiKhoan: taiKhoan,
            },
        });
    },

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

    layDanhSachKhoaHocChoXetDuyet: (data) => {
        return api.post("/QuanLyNguoiDung/LayDanhSachKhoaHocChoXetDuyet", data);
    },

    layDanhSachKhoaHocDaXetDuyet: (data) => {
        return api.post("/QuanLyNguoiDung/LayDanhSachKhoaHocDaXetDuyet", data);
    },

    layDanhSachNguoiDungChuaGhiDanh: (data) => {
        return api.post(
            "/QuanLyNguoiDung/LayDanhSachNguoiDungChuaGhiDanh",
            data,
        );
    },

    layDanhSachHocVienChoXetDuyet: (data) => {
        return api.post("/QuanLyNguoiDung/LayDanhSachHocVienChoXetDuyet", data);
    },

    layDanhSachHocVienKhoaHoc: (data) => {
        return api.post("/QuanLyNguoiDung/LayDanhSachHocVienKhoaHoc", data);
    },
};

export default userApi;
