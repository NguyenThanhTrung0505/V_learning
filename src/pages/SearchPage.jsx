import { useState, useMemo } from "react";
import { Link, useParams } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
    faClock,
    faCalendarDays,
    faSignal,
    faStar,
    faCheck,
} from "@fortawesome/free-solid-svg-icons";
import "../styles/search.scss";

// ==================== CHỖ ĐIỀN ĐƯỜNG DẪN ẢNH CỦA BẠN ====================
const IMAGES = {
    defaultCourse: "", // Ảnh thumbnail khóa học mặc định
    avatarInstructor: "", // Avatar giảng viên Nguyễn Nam
};
// =========================================================================

const SearchPage = () => {
    const { keyword } = useParams();

    // State lưu bộ lọc bên cột trái
    const [selectedCategories, setSelectedCategories] = useState([]);
    const [selectedLevels, setSelectedLevels] = useState([]);
    const [selectedRatings, setSelectedRatings] = useState([]);

    const filterGroups = {
        categories: ["Tất cả", "Front End", "Back End", "HTML / CSS"],
        levels: ["Tất cả", "Mới bắt đầu", "Trung cấp", "Cao cấp"],
        ratings: [1, 2, 3, 4, 5],
    };

    // Dữ liệu mẫu kết quả tìm kiếm (thay bằng state gọi API theo keyword)
    const searchResults = [
        {
            id: 1,
            title: "Khóa học mớiđâhb",
            category: "Front End",
            level: "Mới bắt đầu",
            rating: 5,
            instructor: "Nguyễn Nam",
            img: IMAGES.defaultCourse,
            description:
                "ES6 là một chuẩn Javascript mới được đưa ra vào năm 2015 với nhiều quy tắc và cách sử dụng khác nhau...",
        },
        {
            id: 2,
            title: "Khóa học python cho người mới bắt đầu",
            category: "Back End",
            level: "Mới bắt đầu",
            rating: 5,
            instructor: "Nguyễn Nam",
            img: IMAGES.defaultCourse,
            description:
                "ES6 là một chuẩn Javascript mới được đưa ra vào năm 2015 với nhiều quy tắc và cách sử dụng khác nhau...",
        },
        {
            id: 3,
            title: "Khóa học python cho người mới bắt đầu",
            category: "Back End",
            level: "Trung cấp",
            rating: 5,
            instructor: "Nguyễn Nam",
            img: IMAGES.defaultCourse,
            description:
                "ES6 là một chuẩn Javascript mới được đưa ra vào năm 2015 với nhiều quy tắc và cách sử dụng khác nhau...",
        },
        {
            id: 4,
            title: "Khóa học css5",
            category: "HTML / CSS",
            level: "Mới bắt đầu",
            rating: 5,
            instructor: "Nguyễn Nam",
            img: IMAGES.defaultCourse,
            description:
                "ES6 là một chuẩn Javascript mới được đưa ra vào năm 2015 với nhiều quy tắc và cách sử dụng khác nhau...",
        },
        {
            id: 5,
            title: "KHÓA HỌC TEST 2024",
            category: "Front End",
            level: "Cao cấp",
            rating: 5,
            instructor: "Nguyễn Nam",
            img: IMAGES.defaultCourse,
            description:
                "ES6 là một chuẩn Javascript mới được đưa ra vào năm 2015 với nhiều quy tắc và cách sử dụng khác nhau...",
        },
        {
            id: 6,
            title: "Khóa học làm chủ Java",
            category: "Back End",
            level: "Trung cấp",
            rating: 5,
            instructor: "Nguyễn Nam",
            img: IMAGES.defaultCourse,
            description:
                "ES6 là một chuẩn Javascript mới được đưa ra vào năm 2015 với nhiều quy tắc và cách sử dụng khác nhau...",
        },
        {
            id: 7,
            title: "Khóa học ReactJS 2026",
            category: "Front End",
            level: "Cao cấp",
            rating: 5,
            instructor: "Nguyễn Nam",
            img: IMAGES.defaultCourse,
            description:
                "ES6 là một chuẩn Javascript mới được đưa ra vào năm 2015 với nhiều quy tắc và cách sử dụng khác nhau...",
        },
        {
            id: 8,
            title: "Khóa học làm thêm cái tựa",
            category: "HTML / CSS",
            level: "Mới bắt đầu",
            rating: 5,
            instructor: "Nguyễn Nam",
            img: IMAGES.defaultCourse,
            description:
                "ES6 là một chuẩn Javascript mới được đưa ra vào năm 2015 với nhiều quy tắc và cách sử dụng khác nhau...",
        },
    ];

    // Hàm toggle checkbox chung
    const toggleFilter = (value, state, setState) => {
        if (value === "Tất cả") {
            setState(state.includes("Tất cả") ? [] : ["Tất cả"]);
            return;
        }
        const next = state.filter((item) => item !== "Tất cả");
        if (next.includes(value)) {
            setState(next.filter((item) => item !== value));
        } else {
            setState([...next, value]);
        }
    };

    // Lọc danh sách khóa học theo checkbox đã chọn
    const filteredCourses = useMemo(() => {
        return searchResults.filter((course) => {
            const matchCategory =
                selectedCategories.length === 0 ||
                selectedCategories.includes("Tất cả") ||
                selectedCategories.includes(course.category);

            const matchLevel =
                selectedLevels.length === 0 ||
                selectedLevels.includes("Tất cả") ||
                selectedLevels.includes(course.level);

            const matchRating =
                selectedRatings.length === 0 ||
                selectedRatings.includes(course.rating);

            return matchCategory && matchLevel && matchRating;
        });
    }, [selectedCategories, selectedLevels, selectedRatings]);

    return (
        <div className="search-page">
            {/* ==================== 1. BANNER TIÊU ĐỀ ==================== */}
            <section className="search-banner">
                <div className="max-w-7xl mx-auto px-6 md:px-10 py-10">
                    <h1 className="text-2xl md:text-3xl font-bold text-white uppercase tracking-wide">
                        TÌM KIẾM
                    </h1>
                    <p className="text-xs md:text-sm text-white/90 uppercase mt-1 tracking-wider">
                        KẾT QUẢ TÌM KIẾM KHÓA HỌC !!!
                    </p>
                </div>
            </section>

            {/* ==================== 2. BỘ LỌC TRÁI & DANH SÁCH KẾT QUẢ PHẢI ==================== */}
            <section className="max-w-7xl mx-auto px-6 md:px-10 py-8 pb-16">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                    {/* CỘT TRÁI (2/12): BỘ LỌC CHECKBOX */}
                    <aside className="lg:col-span-2 space-y-6">
                        <h2 className="text-lg font-bold text-[#252525]">
                            Lọc
                        </h2>

                        {/* Nhóm 1: Khóa học */}
                        <div>
                            <h3 className="text-base font-bold text-[#252525] mb-3">
                                Khóa học
                            </h3>
                            <ul className="space-y-2.5">
                                {filterGroups.categories.map((cat) => {
                                    const checked =
                                        selectedCategories.includes(cat);
                                    return (
                                        <li key={cat}>
                                            <label className="custom-checkbox-label flex items-center gap-2.5 cursor-pointer select-none">
                                                <input
                                                    type="checkbox"
                                                    checked={checked}
                                                    onChange={() =>
                                                        toggleFilter(
                                                            cat,
                                                            selectedCategories,
                                                            setSelectedCategories,
                                                        )
                                                    }
                                                    className="hidden"
                                                />
                                                <span
                                                    className={`checkbox-box ${
                                                        checked ? "checked" : ""
                                                    }`}
                                                >
                                                    {checked && (
                                                        <FontAwesomeIcon
                                                            icon={faCheck}
                                                            className="text-[10px]"
                                                        />
                                                    )}
                                                </span>
                                                <span className="text-sm text-[#252525]">
                                                    {cat}
                                                </span>
                                            </label>
                                        </li>
                                    );
                                })}
                            </ul>
                        </div>

                        {/* Nhóm 2: Cấp độ */}
                        <div>
                            <h3 className="text-base font-bold text-[#252525] mb-3">
                                Cấp độ
                            </h3>
                            <ul className="space-y-2.5">
                                {filterGroups.levels.map((lvl) => {
                                    const checked =
                                        selectedLevels.includes(lvl);
                                    return (
                                        <li key={lvl}>
                                            <label className="custom-checkbox-label flex items-center gap-2.5 cursor-pointer select-none">
                                                <input
                                                    type="checkbox"
                                                    checked={checked}
                                                    onChange={() =>
                                                        toggleFilter(
                                                            lvl,
                                                            selectedLevels,
                                                            setSelectedLevels,
                                                        )
                                                    }
                                                    className="hidden"
                                                />
                                                <span
                                                    className={`checkbox-box ${
                                                        checked ? "checked" : ""
                                                    }`}
                                                >
                                                    {checked && (
                                                        <FontAwesomeIcon
                                                            icon={faCheck}
                                                            className="text-[10px]"
                                                        />
                                                    )}
                                                </span>
                                                <span className="text-sm text-[#252525]">
                                                    {lvl}
                                                </span>
                                            </label>
                                        </li>
                                    );
                                })}
                            </ul>
                        </div>

                        {/* Nhóm 3: Đánh giá */}
                        <div>
                            <h3 className="text-base font-bold text-[#252525] mb-3">
                                Đánh giá
                            </h3>
                            <ul className="space-y-2.5">
                                {filterGroups.ratings.map((starCount) => {
                                    const checked =
                                        selectedRatings.includes(starCount);
                                    return (
                                        <li key={starCount}>
                                            <label className="custom-checkbox-label flex items-center gap-2.5 cursor-pointer select-none">
                                                <input
                                                    type="checkbox"
                                                    checked={checked}
                                                    onChange={() =>
                                                        toggleFilter(
                                                            starCount,
                                                            selectedRatings,
                                                            setSelectedRatings,
                                                        )
                                                    }
                                                    className="hidden"
                                                />
                                                <span
                                                    className={`checkbox-box ${
                                                        checked ? "checked" : ""
                                                    }`}
                                                >
                                                    {checked && (
                                                        <FontAwesomeIcon
                                                            icon={faCheck}
                                                            className="text-[10px]"
                                                        />
                                                    )}
                                                </span>
                                                <span className="flex items-center gap-0.5 text-xs text-[#f6ba35]">
                                                    {Array.from({
                                                        length: starCount,
                                                    }).map((_, i) => (
                                                        <FontAwesomeIcon
                                                            key={i}
                                                            icon={faStar}
                                                        />
                                                    ))}
                                                </span>
                                            </label>
                                        </li>
                                    );
                                })}
                            </ul>
                        </div>
                    </aside>

                    {/* CỘT PHẢI (10/12): DANH SÁCH KHÓA HỌC DẠNG NGANG */}
                    <div className="lg:col-span-10">
                        <p className="text-base font-bold text-[#252525] mb-6">
                            Hiển thị {filteredCourses.length} kết quả
                            {keyword
                                ? ` cho "${decodeURIComponent(keyword)}"`
                                : ""}
                        </p>

                        <div className="space-y-7">
                            {filteredCourses.map((course) => (
                                <div
                                    key={course.id}
                                    className="search-result-row flex flex-col md:flex-row items-start md:items-center justify-between gap-5 pb-6 border-b border-gray-100"
                                >
                                    {/* Cụm ảnh + nội dung khóa học */}
                                    <div className="flex flex-col sm:flex-row items-start gap-5 flex-1">
                                        {/* Ảnh thumbnail ngang */}
                                        <Link
                                            to={`/chi-tiet/${course.id}`}
                                            className="w-full sm:w-64 h-40 bg-gray-100 overflow-hidden shrink-0 block"
                                        >
                                            <img
                                                src={course.img}
                                                alt={course.title}
                                                className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                                            />
                                        </Link>

                                        {/* Chi tiết khóa học */}
                                        <div className="flex-1">
                                            <h3 className="text-base font-bold text-[#252525] mb-1.5">
                                                <Link
                                                    to={`/chi-tiet/${course.id}`}
                                                    className="hover:text-[#41b294] transition-colors"
                                                >
                                                    {course.title}
                                                </Link>
                                            </h3>

                                            <p className="text-sm text-[#8c8c8c] leading-relaxed mb-2.5">
                                                {course.description}
                                            </p>

                                            {/* Thông số thời lượng & trình độ */}
                                            <div className="flex flex-wrap items-center gap-4 text-xs text-[#252525] mb-2">
                                                <span className="flex items-center gap-1.5">
                                                    <FontAwesomeIcon
                                                        icon={faClock}
                                                        className="text-[#f6ba35]"
                                                    />
                                                    8 giờ
                                                </span>
                                                <span className="flex items-center gap-1.5">
                                                    <FontAwesomeIcon
                                                        icon={faCalendarDays}
                                                        className="text-[#ed85ab]"
                                                    />
                                                    23 giờ
                                                </span>
                                                <span className="flex items-center gap-1.5">
                                                    <FontAwesomeIcon
                                                        icon={faSignal}
                                                        className="text-[#41b294]"
                                                    />
                                                    All level
                                                </span>
                                            </div>

                                            {/* 5 sao đánh giá */}
                                            <div className="flex items-center gap-0.5 text-xs text-[#f6ba35] mb-2.5">
                                                {Array.from({
                                                    length: course.rating,
                                                }).map((_, idx) => (
                                                    <FontAwesomeIcon
                                                        key={idx}
                                                        icon={faStar}
                                                    />
                                                ))}
                                            </div>

                                            {/* Giảng viên */}
                                            <div className="flex items-center gap-2.5">
                                                <img
                                                    src={
                                                        IMAGES.avatarInstructor
                                                    }
                                                    alt={course.instructor}
                                                    className="w-8 h-8 rounded-full object-cover bg-gray-200"
                                                />
                                                <span className="text-xs font-medium text-[#252525]">
                                                    {course.instructor}
                                                </span>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Nút XEM CHI TIẾT bên phải */}
                                    <div className="shrink-0 self-end md:self-center">
                                        <Link
                                            to={`/chi-tiet/${course.id}`}
                                            className="btnGlobal btn-detail-search inline-block"
                                        >
                                            XEM CHI TIẾT
                                        </Link>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default SearchPage;
