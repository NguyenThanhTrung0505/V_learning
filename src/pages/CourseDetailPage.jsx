import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
    faGraduationCap,
    faStar,
    faStarHalfStroke,
    faCheck,
    faCirclePlay,
    faClock,
    faBolt,
    faUserGraduate,
    faBook,
    faFilm,
    faSignal,
    faCalendarDays,
    faTag,
} from "@fortawesome/free-solid-svg-icons";
import "../styles/courseDetail.scss";
import instructorAvatar from "../assets/images/instrutor5.2e4bd1e6.jpg";
import courseThumbnail from "../assets/images/instrutor5.2e4bd1e6.jpg";
import defaultCourse from "../assets/images/002-hourglass.548810be.png";
import avatarMaker from "../assets/images/avatar2.bb9626e2.png";

const CourseDetailPage = () => {
    const { maKhoaHoc } = useParams();
    const [couponCode, setCouponCode] = useState("");

    // Dữ liệu chi tiết khóa học (thay bằng state gọi API theo maKhoaHoc)
    const courseInfo = {
        id: maKhoaHoc || "000123456",
        tenKhoaHoc: "LẬP TRÌNH FRONT-END CHUYÊN NGHIỆP",
        giangVien: "Robert Ngô Ngọc",
        linhVuc: "Lập trình Full Stack",
        danhGia: 3.5,
        soLuongDanhGia: 100,
        giaTien: "500.000",
        ghiDanh: 10,
        thoiGian: "18 giờ",
        baiHoc: 10,
        video: 14,
        trinhDo: "người mới bắt đầu",
        hinhAnh: courseThumbnail,
        moTa: 'React.js là thư viện JavaScript phổ biến nhất mà bạn có thể sử dụng và tìm hiểu ngày nay để xây dựng giao diện người dùng hiện đại, phản ứng cho web. Khóa học này dạy bạn về React chuyên sâu, từ cơ bản, từng bước đi sâu vào tất cả các kiến thức cơ bản cốt lõi, khám phá rất nhiều ví dụ và cũng giới thiệu cho bạn các khái niệm nâng cao. Bạn sẽ nhận được tất cả lý thuyết, hàng tấn ví dụ và bản trình diễn, bài tập và bài tập cũng như vô số kiến thức quan trọng bị hầu hết các nguồn khác bỏ qua - sau cùng, có một lý do tại sao khóa học này lại rất lớn! Và trong trường hợp bạn thậm chí không biết tại sao bạn lại muốn học React và bạn chỉ ở đây vì một số quảng cáo hoặc "thuật toán" - đừng lo lắng: ReactJS là một công nghệ quan trọng với tư cách là một nhà phát triển web và trong khóa học này, tôi sẽ cũng giải thích TẠI SAO điều đó lại quan trọng!',
    };

    const learningOutcomes = [
        "Xây dựng các ứng dụng web mạnh mẽ, nhanh chóng, thân thiện với người dùng và phản ứng nhanh",
        "Đăng ký công việc được trả lương cao hoặc làm freelancer trong một trong những lĩnh vực được yêu cầu nhiều nhất mà bạn có thể tìm thấy trong web dev ngay bây giờ",
        "Cung cấp trải nghiệm người dùng tuyệt vời bằng cách tận dụng sức mạnh của JavaScript một cách dễ dàng",
        "Tìm hiểu tất cả về React Hooks và React Components",
        "Thông thạo chuỗi công cụ hỗ trợ React, bao gồm cú pháp Javascript NPM, Webpack, Babel và ES6 / ES2015",
        "Nhận ra sức mạnh của việc xây dựng các thành phần có thể kết hợp",
        "Hãy là kỹ sư giải thích cách hoạt động của Redux cho mọi người, bởi vì bạn biết rất rõ các nguyên tắc cơ bản",
        "Nắm vững các khái niệm cơ bản đằng sau việc cấu trúc các ứng dụng Redux",
    ];

    const curriculumSections = [
        {
            id: 1,
            title: "MỤC 1: GIỚI THIỆU",
            lessons: [
                { name: "Các khái niệm về React Component", duration: "14:35" },
                { name: "Thiết lập môi trường cho Windows", duration: "14:35" },
                {
                    name: "Tạo ứng dụng React - React-Scripts",
                    duration: "14:35",
                },
                {
                    name: "Ghi chú nhanh về dấu ngoặc kép cho string interpolation",
                    duration: "14:35",
                },
            ],
        },
        {
            id: 2,
            title: "MỤC 2: KIẾN THỨC CĂN BẢN",
            lessons: [
                { name: "Trang chủ và thành phần thư mục", duration: "14:35" },
                {
                    name: "Hướng dẫn khóa học + Liên kết Github",
                    duration: "14:35",
                },
                {
                    name: "Trang chủ thương mại điện tử + thiết lập SASS",
                    duration: "14:35",
                },
                { name: "Tệp CSS và SCSS", duration: "14:35" },
                {
                    name: "React 17: Cập nhật các gói + Phiên bản React mới nhất",
                    duration: "14:35",
                },
            ],
        },
        {
            id: 3,
            title: "MỤC 3: KIẾN THỨC CHUYÊN SÂU",
            lessons: [
                { name: "connect() and mapStateToProps", duration: "14:35" },
                { name: "Trạng thái thư mục vào Redux", duration: "14:35" },
                {
                    name: "Thành phần tổng quan về bộ sưu tập",
                    duration: "14:35",
                },
            ],
        },
    ];

    const relatedCourses = [
        {
            id: 1,
            tag: "tofff",
            title: "Lập trình hiện đang là xu hướng trên toàn thế giới...",
            img: defaultCourse,
            isFavorite: true,
        },
        {
            id: 2,
            tag: "Lập trình web",
            title: "Lập trình hiện đang là xu hướng trên toàn thế giới...",
            img: defaultCourse,
            isFavorite: true,
        },
        {
            id: 3,
            tag: "Toánffff",
            title: "Lập trình hiện đang là xu hướng trên toàn thế giới...",
            img: defaultCourse,
            isFavorite: true,
        },
        {
            id: 4,
            tag: "Lập trình web",
            title: "Lập trình hiện đang là xu hướng trên toàn thế giới...",
            img: defaultCourse,
            isFavorite: true,
        },
    ];

    const handleRegisterCourse = () => {
        console.log(
            "Đăng ký khóa học:",
            courseInfo.id,
            "Mã giảm giá:",
            couponCode,
        );
        // Gọi API DangKyKhoaHoc tại đây
    };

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

    return (
        <div className="course-detail-page">
            {/* ==================== 1. BANNER TIÊU ĐỀ ==================== */}
            <section className="detail-banner">
                <div className="max-w-7xl mx-auto px-6 md:px-10 py-10">
                    <h1 className="text-2xl md:text-3xl font-bold text-white uppercase tracking-wide">
                        THÔNG TIN KHÓA HỌC
                    </h1>
                    <p className="text-xs md:text-sm text-white/90 uppercase mt-1 tracking-wider">
                        TIẾN LÊN VÀ KHÔNG CHẦN CHỪ !!!
                    </p>
                </div>
            </section>

            {/* ==================== 2. NỘI DUNG CHI TIẾT (2 CỘT) ==================== */}
            <section className="max-w-7xl mx-auto px-6 md:px-10 py-10">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                    {/* CỘT TRÁI (8/12): THÔNG TIN + NHỮNG GÌ BẠN SẼ HỌC + NỘI DUNG KHÓA HỌC */}
                    <div className="lg:col-span-8">
                        <h2 className="text-2xl md:text-[26px] font-bold text-[#252525] uppercase mb-5">
                            {courseInfo.tenKhoaHoc}
                        </h2>

                        {/* Hàng thông tin Giảng viên - Lĩnh vực - Đánh giá */}
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pb-6 border-b border-gray-200">
                            <div className="flex items-center gap-3">
                                <div className="w-12 h-12 rounded-full overflow-hidden bg-gray-200 shrink-0">
                                    <img
                                        src={instructorAvatar}
                                        alt={courseInfo.giangVien}
                                        className="w-full h-full object-cover"
                                    />
                                </div>
                                <div>
                                    <p className="text-xs text-[#8c8c8c]">
                                        Giảng viên
                                    </p>
                                    <p className="text-sm font-semibold text-[#252525]">
                                        {courseInfo.giangVien}
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-center gap-3">
                                <FontAwesomeIcon
                                    icon={faGraduationCap}
                                    className="text-3xl text-[#41b294]"
                                />
                                <div>
                                    <p className="text-xs text-[#8c8c8c]">
                                        Lĩnh vực
                                    </p>
                                    <p className="text-sm font-semibold text-[#252525]">
                                        {courseInfo.linhVuc}
                                    </p>
                                </div>
                            </div>

                            <div className="flex flex-col sm:items-end justify-center">
                                <div className="flex items-center gap-1 text-sm text-[#f6ba35]">
                                    <FontAwesomeIcon icon={faStar} />
                                    <FontAwesomeIcon icon={faStar} />
                                    <FontAwesomeIcon icon={faStar} />
                                    <FontAwesomeIcon icon={faStarHalfStroke} />
                                    <FontAwesomeIcon
                                        icon={faStar}
                                        className="text-gray-300"
                                    />
                                    <span className="font-bold text-[#252525] ml-1">
                                        {courseInfo.danhGia}
                                    </span>
                                </div>
                                <p className="text-xs text-[#8c8c8c] mt-0.5">
                                    {courseInfo.soLuongDanhGia} đánh giá
                                </p>
                            </div>
                        </div>

                        {/* Đoạn văn mô tả khóa học */}
                        <p className="text-sm text-[#8c8c8c] leading-relaxed py-6 border-b border-gray-200 text-justify">
                            {courseInfo.moTa}
                        </p>

                        {/* Những gì bạn sẽ học */}
                        <div className="py-6 border-b border-gray-200">
                            <h3 className="text-lg font-bold text-[#252525] mb-4">
                                Những gì bạn sẽ học
                            </h3>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-3">
                                {learningOutcomes.map((item, idx) => (
                                    <div
                                        key={idx}
                                        className="flex items-start gap-2.5 text-sm text-[#252525]"
                                    >
                                        <FontAwesomeIcon
                                            icon={faCheck}
                                            className="text-[#f6ba35] mt-1 shrink-0"
                                        />
                                        <span className="leading-snug">
                                            {item}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Nội dung khóa học */}
                        <div className="pt-6">
                            <h3 className="text-lg font-bold text-[#252525] mb-5">
                                Nội dung khóa học
                            </h3>

                            <div className="space-y-6">
                                {curriculumSections.map((section) => (
                                    <div
                                        key={section.id}
                                        className="curriculum-block"
                                    >
                                        {/* Thanh tiêu đề mục (MỤC 1, MỤC 2, MỤC 3) */}
                                        <div className="section-header flex items-center gap-3 px-4 py-3 mb-3">
                                            <span className="text-base font-medium text-[#252525] uppercase">
                                                {section.title}
                                            </span>
                                            <button
                                                type="button"
                                                className="btn-preview"
                                            >
                                                XEM TRƯỚC
                                            </button>
                                        </div>

                                        <p className="text-sm font-semibold text-[#252525] mb-2 px-2">
                                            Bài học
                                        </p>

                                        {/* Danh sách các bài học bên trong mục */}
                                        <ul className="divide-y divide-gray-100">
                                            {section.lessons.map(
                                                (lesson, lIdx) => (
                                                    <li
                                                        key={lIdx}
                                                        className="lesson-row flex items-center justify-between px-3 py-3 text-sm"
                                                    >
                                                        <span className="flex items-center gap-2.5 text-[#8c8c8c]">
                                                            <FontAwesomeIcon
                                                                icon={
                                                                    faCirclePlay
                                                                }
                                                                className="text-[#41b294]"
                                                            />
                                                            <span>
                                                                {lesson.name}
                                                            </span>
                                                        </span>
                                                        <span className="flex items-center gap-1.5 text-xs text-[#8c8c8c] shrink-0">
                                                            <FontAwesomeIcon
                                                                icon={faClock}
                                                                className="text-[#41b294]"
                                                            />
                                                            <span>
                                                                {
                                                                    lesson.duration
                                                                }
                                                            </span>
                                                        </span>
                                                    </li>
                                                ),
                                            )}
                                        </ul>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* CỘT PHẢI (4/12): CARD ĐĂNG KÝ KHÓA HỌC */}
                    <div className="lg:col-span-4">
                        <div className="detail-sidebar-card bg-white p-5">
                            {/* Ảnh thumbnail khóa học */}
                            <div className="w-full h-56 bg-gray-100 overflow-hidden mb-5">
                                <img
                                    src={courseInfo.hinhAnh}
                                    alt={courseInfo.tenKhoaHoc}
                                    className="w-full h-full object-cover"
                                />
                            </div>

                            {/* Giá tiền */}
                            <div className="flex items-center justify-end gap-1.5 text-xl font-bold text-[#252525] mb-4">
                                <FontAwesomeIcon
                                    icon={faBolt}
                                    className="text-[#f6ba35] text-base"
                                />
                                <span>
                                    {courseInfo.giaTien}
                                    <sup>đ</sup>
                                </span>
                            </div>

                            {/* Nút ĐĂNG KÝ viền xanh */}
                            <button
                                type="button"
                                onClick={handleRegisterCourse}
                                className="btn-register-course w-full py-2.5 mb-5"
                            >
                                ĐĂNG KÝ
                            </button>

                            {/* Thông số chi tiết khóa học */}
                            <ul className="sidebar-specs divide-y divide-gray-100 text-sm">
                                <li className="flex items-center justify-between py-3">
                                    <span className="text-[#8c8c8c]">
                                        Ghi danh:{" "}
                                        <strong className="text-[#252525]">
                                            {courseInfo.ghiDanh} học viên
                                        </strong>
                                    </span>
                                    <FontAwesomeIcon
                                        icon={faUserGraduate}
                                        className="text-[#f6ba35]"
                                    />
                                </li>

                                <li className="flex items-center justify-between py-3">
                                    <span className="text-[#8c8c8c]">
                                        Thời gian:{" "}
                                        <strong className="text-[#252525]">
                                            {courseInfo.thoiGian}
                                        </strong>
                                    </span>
                                    <FontAwesomeIcon
                                        icon={faClock}
                                        className="text-[#f6ba35]"
                                    />
                                </li>

                                <li className="flex items-center justify-between py-3">
                                    <span className="text-[#8c8c8c]">
                                        Bài học:{" "}
                                        <strong className="text-[#252525]">
                                            {courseInfo.baiHoc}
                                        </strong>
                                    </span>
                                    <FontAwesomeIcon
                                        icon={faBook}
                                        className="text-[#f6ba35]"
                                    />
                                </li>

                                <li className="flex items-center justify-between py-3">
                                    <span className="text-[#8c8c8c]">
                                        Video:{" "}
                                        <strong className="text-[#252525]">
                                            {courseInfo.video}
                                        </strong>
                                    </span>
                                    <FontAwesomeIcon
                                        icon={faFilm}
                                        className="text-[#f6ba35]"
                                    />
                                </li>

                                <li className="flex items-center justify-between py-3">
                                    <span className="text-[#8c8c8c]">
                                        Trình độ:{" "}
                                        <strong className="text-[#252525]">
                                            {courseInfo.trinhDo}
                                        </strong>
                                    </span>
                                    <FontAwesomeIcon
                                        icon={faSignal}
                                        className="text-[#f6ba35]"
                                    />
                                </li>
                            </ul>

                            {/* Ô nhập mã giảm giá */}
                            <div className="pt-3">
                                <input
                                    type="text"
                                    value={couponCode}
                                    onChange={(e) =>
                                        setCouponCode(e.target.value)
                                    }
                                    placeholder="Nhập mã"
                                    className="coupon-input w-full"
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ==================== 3. KHÓA HỌC THAM KHẢO ==================== */}
            <section className="max-w-7xl mx-auto px-6 md:px-10 pt-4 pb-16">
                <h3 className="text-base font-bold text-[#252525] mb-6">
                    Khóa học tham khảo
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {relatedCourses.map(renderReferenceCard)}
                </div>
            </section>
        </div>
    );
};

export default CourseDetailPage;
