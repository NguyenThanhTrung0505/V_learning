import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Pagination } from "antd";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
    faLaptop,
    faCamera,
    faBriefcase,
    faBook,
    faCirclePlay,
    faDiceD6,
    faBookmark,
    faStar,
    faClock,
    faCalendarDays,
    faSignal,
} from "@fortawesome/free-solid-svg-icons";
import "../styles/courses.scss";
import avatarMaker from "../assets/images/avatar2.bb9626e2.png";
import { toast } from "react-toastify";
import courseApi from "../services/courseApi";

const CoursesPage = () => {
    const defaultCourse =
        "https://ectimes.wordpress.com/wp-content/uploads/2019/03/cac-ngon-ngu-lap-trinh-pho-bien-2.jpg";
    const [currentPage, setCurrentPage] = useState(1);
    const [totalCount, setTotalCount] = useState(0);
    const pageSize = 12;
    const [coursesList, setCoursesList] = useState([]);

    const courseStats = [
        {
            id: 1,
            title: "CHƯƠNG TRÌNH HỌC",
            count: 300,
            icon: faLaptop,
            bgColor: "#264653",
        },
        {
            id: 2,
            title: "NHÀ SÁNG TẠO",
            count: 10000,
            icon: faCamera,
            bgColor: "#2a9d8f",
        },
        {
            id: 3,
            title: "NHÀ THIẾT KẾ",
            count: 400,
            icon: faBriefcase,
            bgColor: "#e9c46a",
        },
        {
            id: 4,
            title: "BÀI GIẢNG",
            count: 3000,
            icon: faBook,
            bgColor: "#f4a261",
        },
        {
            id: 5,
            title: "VIDEO",
            count: 40000,
            icon: faCirclePlay,
            bgColor: "#ee8959",
        },
        {
            id: 6,
            title: "LĨNH VỰC",
            count: 200,
            icon: faDiceD6,
            bgColor: "#e76f51",
        },
    ];

    useEffect(() => {
        const getCourse = async () => {
            try {
                const res = await courseApi.layDanhSachKhoaHocPhanTrang(
                    "",
                    currentPage,
                    pageSize,
                );
                setTotalCount(res.data.totalCount);
                setCoursesList(
                    res.data.items.map((data) => {
                        return {
                            id: data.maKhoaHoc,
                            tag: data.tenKhoaHoc ?? "Khóa học",
                            title: data.moTa,
                            img: data.hinhAnh ?? defaultCourse,
                            instructor: data.nguoiTao.hoTen,
                            isFavorite: false,
                        };
                    }),
                );
            } catch (error) {
                toast.error(
                    error?.response?.data?.content ||
                        "Không thể tải danh sách khóa học.",
                );
            }
        };
        getCourse();
    }, [currentPage]);

    const handlePageChange = (page) => {
        setCurrentPage(page);
        window.scrollTo({ top: 320, behavior: "smooth" });
    };
    const renderCourseCard = (course) => (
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

                <span className="stikerCard text-xs font-semibold">
                    {course.tag}
                </span>
                <div className="popular-body">
                    <h6>{course.title}</h6>

                    <div className="popular-instructor">
                        <div className="popular-avatar">
                            <img src={avatarMaker} alt="Giảng viên" />
                        </div>
                        <span className="colorCardTitle">
                            {course.instructor ?? "Elon Musk"}
                        </span>
                    </div>
                </div>

                <div className="popular-footer">
                    <div>
                        <p className="price-old">
                            800.000<sup>đ</sup>
                        </p>
                        <p className="price-new">
                            400.000<sup>đ</sup>
                        </p>
                    </div>

                    <div className="popular-rating">
                        <FontAwesomeIcon
                            icon={faStar}
                            className="textStar"
                            style={{ color: "#f6ba35" }}
                        />
                        <span className="rating-score">4.9</span>
                        <span className="rating-count">(7840)</span>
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
                        KHÓA HỌC
                    </h1>
                    <p className="text-xs md:text-sm text-white/90 uppercase mt-1 tracking-wider">
                        BẮT ĐẦU HÀNH TRÌNH NÀO!!!
                    </p>
                </div>
            </section>

            <section className="max-w-7xl mx-auto px-6 md:px-10 pt-10 pb-6">
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6">
                    {courseStats.map((stat) => (
                        <div
                            key={stat.id}
                            style={{ backgroundColor: stat.bgColor }}
                            className="stat-box py-6 px-3 flex flex-col items-center justify-center text-white text-center"
                        >
                            <span className="text-xs font-bold uppercase tracking-wide mb-3">
                                {stat.title}
                            </span>
                            <FontAwesomeIcon
                                icon={stat.icon}
                                className="text-2xl mb-3"
                            />
                            <span className="text-lg font-bold">
                                {stat.count}
                            </span>
                        </div>
                    ))}
                </div>
            </section>

            <section className="courses-section max-w-7xl mx-auto px-6 md:px-10 py-6">
                <h2
                    className="flex items-center gap-2 text-base font-bold text-[#252525] mb-6"
                    style={{ marginBottom: "1rem" }}
                >
                    <FontAwesomeIcon
                        icon={faBookmark}
                        className="text-[#ed85ab]"
                    />
                    <span>Danh sách khóa học</span>
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-y-8 gap-x-6">
                    {coursesList.map(renderCourseCard)}
                </div>

                <div className="courses-pagination flex justify-center mt-12 mb-6">
                    <Pagination
                        current={currentPage}
                        pageSize={pageSize}
                        total={totalCount}
                        onChange={handlePageChange}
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
            </section>
        </div>
    );
};

export default CoursesPage;
