import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";

import { Link } from "react-router-dom";
import * as CountUpModule from "react-countup";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
    faCheck,
    faClock,
    faCalendarDays,
    faSignal,
    faStar,
    faQuoteLeft,
    faPaperPlane,
    faTag,
} from "@fortawesome/free-solid-svg-icons";
import "../styles/home.scss";
import sliderMain from "../assets/images/slider2.f170197b.png";
import sliderSub1 from "../assets/images/paper_plane.93dfdbf5.png";
import astronaut from "../assets/images/astronaut.3c90d598.png";
import defaultCourse from "../assets/images/002-hourglass.548810be.png";
import avatarMaker from "../assets/images/avatar2.bb9626e2.png";
import counterStudents from "../assets/images/003-students.e1a7c67b.png";
import counterCourses from "../assets/images/001-timetable.0e009173.png";
import counterHours from "../assets/images/002-hourglass.548810be.png";
import counterTeachers from "../assets/images/004-teacher.5bbd6eec.png";
import instructor1 from "../assets/images/instrutor5.2e4bd1e6.jpg";
import instructor2 from "../assets/images/instrutor6.64041dca.jpg";
import instructor3 from "../assets/images/instrutor7.edd00a03.jpg";
import instructor4 from "../assets/images/instrutor8.aec2f526.jpg";
import instructor5 from "../assets/images/instrutor9.504ea6c5.jpg";
import instructor6 from "../assets/images/instrutor10.89946c43.jpg";
import instructor7 from "../assets/images/instrutor11.0387fe65.jpg";
import studentReview from "../assets/images/avatarReview.2f5a1f3c.png";
import { useRef, useState } from "react";
const HomePage = () => {
    const CountUp =
        CountUpModule.default?.default ??
        CountUpModule.default ??
        CountUpModule;
    // Dữ liệu mẫu cho 3 nhóm khóa học (bạn có thể thay bằng state gọi API)
    const popularCourses = [
        {
            id: 1,
            tag: "LẬP TRÌNH WEB",
            title: "Lập trình hiện đang là xu hướng trên toàn thế giới...",
            img: defaultCourse,
            isFavorite: false,
        },
        {
            id: 2,
            tag: "LẬP TRÌNH WEB",
            title: "Khóa học lập trình web từ cơ bản đến nâng cao...",
            img: defaultCourse,
            isFavorite: false,
        },
        {
            id: 3,
            tag: "LẬP TRÌNH WEB",
            title: "Xây dựng ứng dụng thực tế với React và API...",
            img: defaultCourse,
            isFavorite: false,
        },
        {
            id: 4,
            tag: "LẬP TRÌNH WEB",
            title: "Lập trình hiện đang là xu hướng trên toàn thế giới...",
            img: defaultCourse,
            isFavorite: false,
        },
    ];

    const referenceCourses = [
        {
            id: 5,
            tag: "LẬP TRÌNH WEB",
            title: "Lập trình hiện đang là xu hướng trên toàn thế giới...",
            img: defaultCourse,
            isFavorite: true,
        },
        {
            id: 6,
            tag: "LẬP TRÌNH WEB",
            title: "Lập trình hiện đang là xu hướng trên toàn thế giới...",
            img: defaultCourse,
            isFavorite: true,
        },
        {
            id: 7,
            tag: "LẬP TRÌNH WEB",
            title: "Lập trình hiện đang là xu hướng trên toàn thế giới...",
            img: defaultCourse,
            isFavorite: true,
        },
        {
            id: 8,
            tag: "LẬP TRÌNH WEB",
            title: "Lập trình hiện đang là xu hướng trên toàn thế giới...",
            img: defaultCourse,
            isFavorite: true,
        },
    ];

    const reactCourses = [
        {
            id: 9,
            tag: "LẬP TRÌNH WEB",
            title: "Lập trình hiện đang là xu hướng trên toàn thế giới...",
            img: defaultCourse,
            isFavorite: true,
        },
        {
            id: 10,
            tag: "LẬP TRÌNH WEB",
            title: "Lập trình hiện đang là xu hướng trên toàn thế giới...",
            img: defaultCourse,
            isFavorite: true,
        },
        {
            id: 11,
            tag: "LẬP TRÌNH WEB",
            title: "Lập trình hiện đang là xu hướng trên toàn thế giới...",
            img: defaultCourse,
            isFavorite: true,
        },
        {
            id: 12,
            tag: "LẬP TRÌNH WEB",
            title: "Lập trình hiện đang là xu hướng trên toàn thế giới...",
            img: defaultCourse,
            isFavorite: true,
        },
    ];

    const instructors = [
        {
            id: 1,
            name: "Big DadMoon",
            role: "Chuyên gia lĩnh vực lập trình",
            img: instructor1,
        },
        {
            id: 2,
            name: "IcarDi MenBor",
            role: "Chuyên gia ngôn ngữ Vue Js",
            img: instructor2,
        },
        {
            id: 3,
            name: "Bladin Slrjoa",
            role: "Chuyên gia hệ thống máy tính",
            img: instructor3,
        },
        {
            id: 4,
            name: "Chris Andersan",
            role: "Chuyên gia lĩnh vực Full Skill",
            img: instructor4,
        },
        {
            id: 5,
            name: "VueLo Gadi",
            role: "Chuyên gia lĩnh vực Phân tích",
            img: instructor5,
        },
        {
            id: 6,
            name: "Hoàng Nam",
            role: "Chuyên gia lĩnh vực PHP",
            img: instructor6,
        },
        {
            id: 7,
            name: "Hoàng Nam",
            role: "Chuyên gia lĩnh vực PHP",
            img: instructor7,
        },
    ];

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
                                style={{ color: "##8c8c8c" }}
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

                {/* Popup hover: dán lại khối .course-popover cũ vào đây */}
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

                {/* Tiêu đề + giảng viên */}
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

                {/* Giá (trái) + rating (phải) */}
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

                {/* ===== Popup khi hover ===== */}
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
        <div className="home-page overflow-hidden">
            <section
                className="hero-section max-w-full mx-auto px-6 md:px-10 py-6 md:py-16"
                style={{ paddingTop: "0rem" }}
            >
                <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-10">
                    <div
                        className="lg:col-span-5 relative z-10"
                        style={{ paddingLeft: "8rem", paddingBottom: "10rem" }}
                    >
                        <div className="triangle-decor mb-6"></div>

                        <div className="relative inline-block">
                            <FontAwesomeIcon
                                icon={faPaperPlane}
                                className="paper-plane-icon hidden sm:block"
                            />
                            <h1 className="text-3xl sm:text-4xl xl:text-[42px] font-bold text-[#252525] leading-tight">
                                Chào mừng <br />
                                đến với môi trường <br />
                                <span className="text-[#41b294] text-4xl sm:text-5xl font-extrabold">
                                    V
                                    <span className="text-3xl sm:text-4xl">
                                        learning
                                    </span>
                                </span>
                            </h1>
                        </div>

                        <div className="mt-6">
                            <Link
                                to="/khoa-hoc"
                                className="btnGlobal inline-block font-semibold px-5 py-2.5"
                            >
                                BẮT ĐẦU NÀO
                            </Link>
                        </div>
                    </div>

                    <div className="lg:col-span-7 relative flex justify-end">
                        <div className="dots-pattern-grid"></div>
                        <img
                            src={sliderMain}
                            alt="Vlearning Banner"
                            className="w-full max-w-200 h-auto object-contain relative z-10"
                        />
                    </div>
                </div>
            </section>
            <section
                className="info-course-section max-w-full mx-auto md:px-10"
                style={{ padding: "4rem 3rem" }}
            >
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
                    <div className="info-box box-green lg:row-span-2 relative overflow-hidden flex flex-col justify-between">
                        <div>
                            <h3 className="info-title">KHÓA HỌC</h3>
                            <p className="text-sm leading-relaxed mb-4 text-white/95">
                                <strong>Học qua dự án thực tế</strong>, học đi
                                đôi với hành, không lý thuyết lan man, phân tích
                                cội nguồn của vấn đề, xây dựng từ các ví dụ nhỏ
                                đến thực thi một dự án lớn ngoài thực tế để học
                                viên học xong làm được ngay
                            </p>
                            <ul className="space-y-2.5 text-sm pr-16">
                                <li className="flex items-start gap-2">
                                    <FontAwesomeIcon
                                        icon={faCheck}
                                        className="mt-1 shrink-0"
                                    />
                                    <span>
                                        Hơn 1000 bài tập và dự án thực tế
                                    </span>
                                </li>
                                <li className="flex items-start gap-2">
                                    <FontAwesomeIcon
                                        icon={faCheck}
                                        className="mt-1 shrink-0"
                                    />
                                    <span>Công nghệ cập nhật mới nhất</span>
                                </li>
                                <li className="flex items-start gap-2">
                                    <FontAwesomeIcon
                                        icon={faCheck}
                                        className="mt-1 shrink-0"
                                    />
                                    <span>
                                        Hình ảnh, ví dụ, bài giảng sinh động
                                        trực quan
                                    </span>
                                </li>
                                <li className="flex items-start gap-2">
                                    <FontAwesomeIcon
                                        icon={faCheck}
                                        className="mt-1 shrink-0"
                                    />
                                    <span>
                                        Tư duy phân tích, giải quyết vấn đề
                                        trong dự án
                                    </span>
                                </li>
                                <li className="flex items-start gap-2">
                                    <FontAwesomeIcon
                                        icon={faCheck}
                                        className="mt-1 shrink-0"
                                    />
                                    <span>
                                        Học tập kinh nghiệm, qui trình làm dự
                                        án, các qui chuẩn trong dự án
                                    </span>
                                </li>
                                <li className="flex items-start gap-2">
                                    <FontAwesomeIcon
                                        icon={faCheck}
                                        className="mt-1 shrink-0"
                                    />
                                    <span>
                                        Cơ hội thực tập tại các công ty lớn như
                                        FPT, Microsoft
                                    </span>
                                </li>
                            </ul>
                        </div>
                        <img
                            src={astronaut}
                            alt="Astronaut"
                            className="w-28 h-28 object-contain absolute bottom-3 right-3 pointer-events-none"
                        />
                    </div>
                    <div className="info-box box-yellow">
                        <h3 className="info-title">LỘ TRÌNH PHÙ HỢP</h3>
                        <ul className="space-y-2.5 text-sm">
                            <li className="flex items-start gap-2">
                                <FontAwesomeIcon
                                    icon={faCheck}
                                    className="mt-1 shrink-0"
                                />
                                <span>
                                    Lộ trình bài bản từ zero tới chuyên nghiệp,
                                    nâng cao
                                </span>
                            </li>
                            <li className="flex items-start gap-2">
                                <FontAwesomeIcon
                                    icon={faCheck}
                                    className="mt-1 shrink-0"
                                />
                                <span>
                                    Học, luyện tập code, kỹ thuật phân tích,
                                    soft skill
                                </span>
                            </li>
                            <li className="flex items-start gap-2">
                                <FontAwesomeIcon
                                    icon={faCheck}
                                    className="mt-1 shrink-0"
                                />
                                <span>
                                    Huấn luyện để phát triển năng lực và niềm
                                    đam mê lập trình
                                </span>
                            </li>
                        </ul>
                    </div>

                    <div className="info-box box-slate">
                        <h3 className="info-title">HỆ THỐNG HỌC TẬP</h3>
                        <ul className="space-y-2.5 text-sm">
                            <li className="flex items-start gap-2">
                                <FontAwesomeIcon
                                    icon={faCheck}
                                    className="mt-1 shrink-0"
                                />
                                <span>
                                    Tự động chấm điểm trắc nghiệm và đưa câu hỏi
                                    tùy theo mức độ học viên
                                </span>
                            </li>
                            <li className="flex items-start gap-2">
                                <FontAwesomeIcon
                                    icon={faCheck}
                                    className="mt-1 shrink-0"
                                />
                                <span>
                                    Thống kê lượt xem video, làm bài, điểm số
                                    theo từng học viên
                                </span>
                            </li>
                            <li className="flex items-start gap-2">
                                <FontAwesomeIcon
                                    icon={faCheck}
                                    className="mt-1 shrink-0"
                                />
                                <span>
                                    Thống kê tương tác vui, so sánh các học viên
                                    với nhau
                                </span>
                            </li>
                        </ul>
                    </div>

                    <div className="info-box box-yellow">
                        <h3 className="info-title">GIẢNG VIÊN</h3>
                        <ul className="space-y-2.5 text-sm">
                            <li className="flex items-start gap-2">
                                <FontAwesomeIcon
                                    icon={faCheck}
                                    className="mt-1 shrink-0"
                                />
                                <span>
                                    Tương tác cùng các mentor giảng viên ở trên
                                    lớp
                                </span>
                            </li>
                            <li className="flex items-start gap-2">
                                <FontAwesomeIcon
                                    icon={faCheck}
                                    className="mt-1 shrink-0"
                                />
                                <span>
                                    Giảng viên chuyên nghiệp, có kinh nghiệm dày
                                    dặn
                                </span>
                            </li>
                            <li className="flex items-start gap-2">
                                <FontAwesomeIcon
                                    icon={faCheck}
                                    className="mt-1 shrink-0"
                                />
                                <span>Tận tâm giúp đỡ học viên</span>
                            </li>
                        </ul>
                    </div>

                    <div className="info-box box-mint">
                        <h3 className="info-title">CHỨNG NHẬN</h3>
                        <ul className="space-y-2.5 text-sm">
                            <li className="flex items-start gap-2">
                                <FontAwesomeIcon
                                    icon={faCheck}
                                    className="mt-1 shrink-0"
                                />
                                <span>
                                    Chấm bài và có thể vấn đáp trực tuyến để
                                    review
                                </span>
                            </li>
                            <li className="flex items-start gap-2">
                                <FontAwesomeIcon
                                    icon={faCheck}
                                    className="mt-1 shrink-0"
                                />
                                <span>
                                    Hệ thống của chúng tôi cũng tạo ra cho bạn
                                    một CV trực tuyến độc đáo
                                </span>
                            </li>
                            <li className="flex items-start gap-2">
                                <FontAwesomeIcon
                                    icon={faCheck}
                                    className="mt-1 shrink-0"
                                />
                                <span>
                                    Kết nối CV của bạn đến với các đối tác của V
                                    learning
                                </span>
                            </li>
                        </ul>
                    </div>
                </div>
            </section>

            <section
                className="courses-section max-w-full mx-auto px-6 md:px-10 py-10 space-y-12"
                style={{ marginBottom: "3rem" }}
            >
                <div>
                    <h2
                        className="section-heading text-[#f6ba35] mb-6"
                        style={{ marginLeft: "3rem", marginBottom: "2rem" }}
                    >
                        Khóa học phổ biến
                    </h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {popularCourses.map(renderCourseCard)}
                    </div>
                </div>

                <div>
                    <h2
                        className="section-heading text-[#252525] mb-6"
                        style={{
                            marginLeft: "3rem",
                            marginBottom: "2rem",
                            marginTop: "2rem",
                        }}
                    >
                        Khóa học tham khảo
                    </h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {referenceCourses.map(renderReferenceCard)}
                    </div>
                </div>

                <div>
                    <h2
                        className="section-heading text-[#252525] mb-6"
                        style={{
                            marginLeft: "3rem",
                            marginBottom: "2rem",
                            marginTop: "2rem",
                        }}
                    >
                        Khóa học Front End Reactjs
                    </h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {reactCourses.map(renderReferenceCard)}
                    </div>
                </div>
            </section>

            <section
                className="counter-section bg-[#f0f8ff] py-12 my-6"
                style={{ padding: "3rem 0", marginBottom: "3rem" }}
            >
                <div className="max-w-full mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
                    <div className="flex flex-col items-center gap-2">
                        <img
                            src={counterStudents}
                            alt="Học viên"
                            className="w-16 h-16 object-contain mb-3"
                        />
                        <div className="text-3xl md:text-4xl font-extrabold text-[#41b294]">
                            <CountUp
                                end={9000}
                                duration={2.5}
                                enableScrollSpy
                                scrollSpyOnce
                            />
                        </div>
                        <p className="text-sm font-semibold text-[#252525] mt-1">
                            Học viên
                        </p>
                    </div>

                    <div className="flex flex-col items-center gap-2">
                        <img
                            src={counterCourses}
                            alt="Khóa học"
                            className="w-16 h-16 object-contain mb-3"
                        />
                        <div className="text-3xl md:text-4xl font-extrabold text-[#41b294]">
                            <CountUp
                                end={1000}
                                duration={2.5}
                                enableScrollSpy
                                scrollSpyOnce
                            />
                        </div>
                        <p className="text-sm font-semibold text-[#252525] mt-1">
                            Khóa học
                        </p>
                    </div>

                    <div className="flex flex-col items-center gap-2">
                        <img
                            src={counterHours}
                            alt="Giờ học"
                            className="w-16 h-16 object-contain mb-3"
                        />
                        <div className="text-3xl md:text-4xl font-extrabold text-[#41b294]">
                            <CountUp
                                end={33200}
                                duration={2.5}
                                enableScrollSpy
                                scrollSpyOnce
                            />
                        </div>
                        <p className="text-sm font-semibold text-[#252525] mt-1">
                            Giờ học
                        </p>
                    </div>

                    <div className="flex flex-col items-center gap-2">
                        <img
                            src={counterTeachers}
                            alt="Giảng viên"
                            className="w-16 h-16 object-contain mb-3"
                        />
                        <div className="text-3xl md:text-4xl font-extrabold text-[#41b294]">
                            <CountUp
                                end={400}
                                duration={2.5}
                                enableScrollSpy
                                scrollSpyOnce
                            />
                        </div>
                        <p className="text-sm font-semibold text-[#252525] mt-1">
                            Giảng viên
                        </p>
                    </div>
                </div>
            </section>

            <section
                className="instructors-section max-w-full mx-auto px-6 md:px-10 py-10"
                style={{ padding: "0 3rem" }}
            >
                <h2
                    className="section-heading text-[#252525] mb-8"
                    style={{ marginBottom: "2rem" }}
                >
                    Giảng viên hàng đầu
                </h2>

                <Swiper
                    modules={[Pagination, Autoplay]}
                    slidesPerView={2}
                    slidesPerGroup={2}
                    spaceBetween={20}
                    pagination={{ clickable: true }}
                    autoplay={{ delay: 4000, disableOnInteraction: false }}
                    breakpoints={{
                        640: { slidesPerView: 3, slidesPerGroup: 3 },
                        1024: { slidesPerView: 6, slidesPerGroup: 6 },
                    }}
                    className="instructors-swiper"
                    style={{ paddingBottom: "2.5rem" }}
                >
                    {instructors.map((ins) => (
                        <SwiperSlide key={ins.id} style={{ height: "auto" }}>
                            <div className="instructor-card bg-white rounded-md p-4 text-center transition-all duration-300 h-full">
                                <div
                                    className="w-20 h-20 mx-auto rounded-full overflow-hidden mb-3 bg-gray-100"
                                    style={{ margin: "0 auto" }}
                                >
                                    <img
                                        src={ins.img}
                                        alt={ins.name}
                                        className="w-full h-full object-cover"
                                    />
                                </div>
                                <h4 className="font-bold text-sm text-[#252525] mb-1">
                                    {ins.name}
                                </h4>
                                <p className="text-xs text-[#252525] min-h-8 leading-snug mb-2">
                                    {ins.role}
                                </p>
                                <div className="flex items-center justify-center gap-0.5 text-xs text-[#f6ba35]">
                                    {[...Array(5)].map((_, i) => (
                                        <FontAwesomeIcon
                                            key={i}
                                            icon={faStar}
                                        />
                                    ))}
                                    <span className="font-bold ml-1">4.9</span>
                                </div>
                                <p className="text-[11px] text-[#8c8c8c] mt-1">
                                    100 Đánh giá
                                </p>
                            </div>
                        </SwiperSlide>
                    ))}
                </Swiper>
            </section>

            <section
                className="review-section max-w-full mx-auto px-6 md:px-10 py-14 relative"
                style={{ margin: "2rem 3rem", marginBottom: "3rem" }}
            >
                <div className="triangle-decor mb-4"></div>

                <div
                    className="grid grid-cols-1 md:grid-cols-12 items-center gap-8 w-full"
                    style={{ margin: "0 auto", width: "100%" }}
                >
                    <div className="md:col-span-4 flex justify-center">
                        <div className="student-blob">
                            <img
                                src={studentReview}
                                alt="Nhi Dev"
                                className="w-full h-full object-cover"
                            />
                        </div>
                    </div>

                    <div className="md:col-span-8 relative pl-2 md:pl-6">
                        <FontAwesomeIcon
                            icon={faQuoteLeft}
                            className="text-3xl text-[#ed85ab] mb-3 block"
                        />
                        <blockquote className="text-[15px] md:text-base text-[#252525] leading-relaxed mb-4">
                            Chương trình giảng dạy được biên soạn dành riêng cho
                            các bạn Lập trình từ trái ngành hoặc đã có kiến thức
                            theo cường độ cao, luôn được tinh chỉnh và tối ưu
                            hóa theo thời gian bởi các thành viên sáng lập và
                            giảng viên dày kinh nghiệm. Thực sự rất hay và hấp
                            dẫn
                        </blockquote>
                        <div>
                            <p className="font-bold text-sm text-[#ed85ab]">
                                Nhi Dev
                            </p>
                            <p className="text-xs text-[#8c8c8c]">
                                Học viên xuất sắc
                            </p>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default HomePage;
