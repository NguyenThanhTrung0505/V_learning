import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
    faDesktop,
    faClock,
    faCalendarDays,
    faSignal,
    faTag,
} from "@fortawesome/free-solid-svg-icons";
import "../styles/categoryCourses.scss";
import avatarMaker from "../assets/images/avatar2.bb9626e2.png";
import defaultCourseImg from "../assets/images/002-hourglass.548810be.png";
import { toast } from "react-toastify";
import courseApi from "../services/courseApi";

const CATEGORY_MAP = {
    BackEnd: "LẬP TRÌNH BACKEND",
    Design: "THIẾT KẾ WEB",
    DiDong: "LẬP TRÌNH DI ĐỘNG",
    FrontEnd: "LẬP TRÌNH FRONTEND",
    FullStack: "LẬP TRÌNH FULL STACK",
    TuDuy: "TƯ DUY LẬP TRÌNH",
};

const CategoryCoursesPage = () => {
    const { maDanhMuc } = useParams();
    const [courses, setCourses] = useState([]);

    const tenDanhMuc =
        CATEGORY_MAP[maDanhMuc] ||
        maDanhMuc?.toUpperCase() ||
        "DANH MỤC KHÓA HỌC";

    useEffect(() => {
        const getCourses = async () => {
            try {
                const res = await courseApi.layKhoaHocTheoDanhMuc(maDanhMuc);
                setCourses(
                    res.data.map((data) => {
                        return {
                            id: data.maKhoaHoc,
                            tag: data.tenKhoaHoc,
                            title: data.moTa,
                            img: data.hinhAnh ?? defaultCourseImg,
                            instructor: data.nguoiTao.hoTen,
                            isFavorite: true,
                        };
                    }),
                );
            } catch (error) {
                toast.error(
                    error?.response?.data?.content ||
                        "Không thể tải khóa học theo danh mục.",
                );
            }
        };
        getCourses();
    }, [maDanhMuc, tenDanhMuc]);

    const renderReferenceCard = (course) => (
        <Link
            to={`/chi-tiet/${course.id}`}
            key={course.id}
            className="course-link flex justify-center"
        >
            <div className="course-card cardGlobal cardEffect w-full max-w-72.5">
                {course.isFavorite && (
                    <div className="ribbon-favorite">
                        <span>YÊU THÍCH</span>
                    </div>
                )}

                <img
                    src={course.img}
                    alt={course.title}
                    className="cardImgGlobal object-cover bg-gray-100"
                />

                <span className="stikerCard text-xs font-semibold uppercase">
                    {course.tag}
                </span>

                <div className="cardBodyGlobal flex flex-col justify-between">
                    <h6>{course.title}</h6>

                    <div className="flex items-center justify-between text-[15px] text-[#8c8c8c] pt-3">
                        <span className="flex items-center gap-1.5">
                            <FontAwesomeIcon
                                icon={faClock}
                                className="text-[#f6ba35]"
                            />{" "}
                            8 giờ
                        </span>
                        <span className="flex items-center gap-1.5">
                            <FontAwesomeIcon
                                icon={faCalendarDays}
                                className="text-[#e57373]"
                            />{" "}
                            4 tuần
                        </span>
                        <span className="flex items-center gap-1.5">
                            <FontAwesomeIcon
                                icon={faSignal}
                                className="text-[#64b5f6]"
                            />{" "}
                            Tất cả
                        </span>
                    </div>
                </div>

                <div className="cardFooter border-t border-black/10">
                    <div className="titleMaker gap-2">
                        <div className="imgCardFooter overflow-hidden bg-gray-200">
                            <img
                                src={avatarMaker}
                                alt="Giảng viên"
                                className="h-full object-cover rounded-full"
                            />
                        </div>
                        <span className="colorCardTitle text-base">
                            Elon Musk
                        </span>
                    </div>

                    <div className="flex items-end gap-1">
                        <div className="text-right">
                            <p
                                className="line-through text-xs text-[#8c8c8c]"
                                style={{ color: "#8c8c8c" }}
                            >
                                800.000<sup>đ</sup>
                            </p>
                            <p
                                className="text-base font-bold text-[#6db09a]"
                                style={{ color: "#41b294", fontWeight: "600" }}
                            >
                                400.000<sup>đ</sup>
                            </p>
                        </div>
                        <FontAwesomeIcon
                            icon={faTag}
                            className="text-[#e53935] text-lg mb-1"
                        />
                    </div>
                </div>

                <div className="course-popover">
                    <div className="course-popover__box">
                        <div className="flex items-center gap-3 mb-5">
                            <img
                                src={avatarMaker}
                                alt="Giảng viên"
                                className="w-14 h-14 rounded-full object-cover bg-gray-200"
                            />
                            <span className="text-[#8c8c8c] text-lg">
                                {course.instructor ?? "Elon Musk"}
                            </span>
                        </div>

                        <h3 className="font-bold uppercase text-base text-[#252525] mb-4">
                            {course.title}
                        </h3>

                        <p className="text-[#8c8c8c] text-[15px] leading-relaxed line-clamp-6 mb-5">
                            {course.description ??
                                "Đã có hơn 6200 bạn đăng kí học và có việc làm thông qua chương trình đào tạo Bootcamp Lập trình Front End chuyên nghiệp. Khóa học 100% thực hành cường độ cao theo dự án thực tế và kết nối doanh nghiệp hỗ trợ tìm việc ngay sau khi học."}
                        </p>

                        <div className="flex items-center justify-between text-[#8c8c8c] mb-4">
                            <span className="flex items-center gap-2">
                                <FontAwesomeIcon
                                    icon={faClock}
                                    className="text-[#f6ba35]"
                                />{" "}
                                8 giờ
                            </span>
                            <span className="flex items-center gap-2">
                                <FontAwesomeIcon
                                    icon={faCalendarDays}
                                    className="text-[#ed85ab]"
                                />{" "}
                                4 tuần
                            </span>
                            <span className="flex items-center gap-2">
                                <FontAwesomeIcon
                                    icon={faSignal}
                                    className="text-[#41b294]"
                                />{" "}
                                Tất cả
                            </span>
                        </div>

                        <span className="course-popover__btn">
                            XEM CHI TIẾT
                        </span>
                    </div>
                </div>
            </div>
        </Link>
    );

    return (
        <div className="courses-page">
            <section className="courses-banner">
                <div className="max-w-7xl mx-auto px-6 md:px-10 py-10">
                    <h1 className="text-2xl md:text-3xl font-bold text-white uppercase tracking-wide">
                        KHÓA HỌC THEO DANH MỤC
                    </h1>
                    <p className="text-xs md:text-sm text-white/90 uppercase mt-1 tracking-wider">
                        HÃY CHỌN KHÓA HỌC MONG MUỐN !!!
                    </p>
                </div>
            </section>

            <section className="courses-section max-w-7xl mx-auto px-6 md:px-10 pt-8 pb-14">
                <div className="mb-8">
                    <div className="category-badge inline-flex items-center gap-2.5 px-4 py-2 rounded-full border border-gray-300 bg-white shadow-2xs">
                        <FontAwesomeIcon
                            icon={faDesktop}
                            className="text-[#f6ba35] text-sm"
                        />
                        <span className="text-sm font-bold text-[#252525]">
                            {tenDanhMuc}
                        </span>
                    </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {courses.map(renderReferenceCard)}
                </div>
            </section>
        </div>
    );
};

export default CategoryCoursesPage;
