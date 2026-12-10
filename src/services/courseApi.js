import api from "./api";

const courseApi = {
    layDanhSachKhoaHoc: (tenKhoaHoc = "", maNhom = "GP01") => {
        return api.get("/QuanLyKhoaHoc/LayDanhSachKhoaHoc", {
            params: {
                ...(tenKhoaHoc && { tenKhoaHoc }),
                MaNhom: maNhom,
            },
        });
    },

    layDanhMucKhoaHoc: (tenDanhMuc = "") => {
        return api.get("/QuanLyKhoaHoc/LayDanhMucKhoaHoc", {
            params: {
                ...(tenDanhMuc && { tenDanhMuc }),
            },
        });
    },

    layKhoaHocTheoDanhMuc: (maDanhMuc, maNhom = "GP01") => {
        return api.get("/QuanLyKhoaHoc/LayKhoaHocTheoDanhMuc", {
            params: {
                maDanhMuc,
                MaNhom: maNhom,
            },
        });
    },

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

    layThongTinKhoaHoc: (maKhoaHoc) => {
        return api.get("/QuanLyKhoaHoc/LayThongTinKhoaHoc", {
            params: { maKhoaHoc },
        });
    },

    layThongTinHocVienKhoaHoc: (maKhoaHoc) => {
        return api.get("/QuanLyKhoaHoc/LayThongTinHocVienKhoaHoc", {
            params: { maKhoaHoc },
        });
    },

    themKhoaHoc: (data) => {
        return api.post("/QuanLyKhoaHoc/ThemKhoaHoc", data);
    },

    capNhatKhoaHoc: (data) => {
        return api.put("/QuanLyKhoaHoc/CapNhatKhoaHoc", data);
    },

    xoaKhoaHoc: (maKhoaHoc) => {
        return api.delete("/QuanLyKhoaHoc/XoaKhoaHoc", {
            params: { MaKhoaHoc: maKhoaHoc },
        });
    },

    ghiDanhKhoaHoc: (data) => {
        return api.post("/QuanLyKhoaHoc/GhiDanhKhoaHoc", data);
    },

    dangKyKhoaHoc: (data) => {
        return api.post("/QuanLyKhoaHoc/DangKyKhoaHoc", data);
    },

    huyGhiDanh: (data) => {
        return api.post("/QuanLyKhoaHoc/HuyGhiDanh", data);
    },

    uploadHinhAnhKhoaHoc: (formData) => {
        return api.post("/QuanLyKhoaHoc/UploadHinhAnhKhoaHoc", formData, {
            headers: { "Content-Type": "multipart/form-data" },
        });
    },

    demo: (data) => {
        return api.put("/QuanLyKhoaHoc/demo", data);
    },

    capNhatKhoaHocUpload: (formData) => {
        return api.post("/QuanLyKhoaHoc/CapNhatKhoaHocUpload", formData, {
            headers: { "Content-Type": "multipart/form-data" },
        });
    },

    themKhoaHocUploadHinh: (formData) => {
        return api.post("/QuanLyKhoaHoc/ThemKhoaHocUploadHinh", formData, {
            headers: { "Content-Type": "multipart/form-data" },
        });
    },

    uploadHinhAnh: (formData, tenKhoaHoc, maNhom = "GP01") => {
        return api.post("/QuanLyKhoaHoc", formData, {
            params: { tenKhoaHoc, maNhom },
            headers: { "Content-Type": "multipart/form-data" },
        });
    },
};

export default courseApi;
