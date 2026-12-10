import { useState, useMemo, useEffect } from "react";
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
import avatarInstructor from "../assets/images/instrutor10.89946c43.jpg";
import { toast } from "react-toastify";
import courseApi from "../services/courseApi";

const SearchPage = () => {
    const defaultCourse =
        "https://ectimes.wordpress.com/wp-content/uploads/2019/03/cac-ngon-ngu-lap-trinh-pho-bien-2.jpg";
    const { keyword } = useParams();
    const [selectedCategories, setSelectedCategories] = useState([]);
    const [selectedLevels, setSelectedLevels] = useState([]);
    const [selectedRatings, setSelectedRatings] = useState([]);
    const [searchResults, setSearchResults] = useState([]);

    const filterGroups = {
        categories: ["Tất cả", "Front End", "Back End", "HTML / CSS"],
        levels: ["Tất cả", "Mới bắt đầu", "Trung cấp", "Cao cấp"],
        ratings: [1, 2, 3, 4, 5],
    };

    useEffect(() => {
        const getCourse = async () => {
            try {
                const res = await courseApi.layDanhSachKhoaHoc(keyword);
                setSearchResults(
                    res.data.map((data) => {
                        return {
                            id: data.maKhoaHoc,
                            title: data.tenKhoaHoc,
                            level: "Mới bắt đầu",
                            rating: 5,
                            category: data.danhMucKhoaHoc.tenDanhMucKhoaHoc,
                            instructor: data.nguoiTao.hoTen,
                            img: data.hinhAnh ?? defaultCourse,
                            description: data.moTa,
                        };
                    }),
                );
            } catch (error) {
                toast.error(
                    error?.response?.data?.content ||
                        "Không thể tải kết quả tìm kiếm.",
                );
            }
        };
        getCourse();
    }, [keyword]);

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
    }, [searchResults, selectedCategories, selectedLevels, selectedRatings]);

    return (
        <div className="search-page">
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

            <section className="max-w-7xl mx-auto px-6 md:px-10 py-8 pb-16">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                    <aside className="lg:col-span-2 space-y-6">
                        <h2 className="text-lg font-bold text-[#252525]">
                            Lọc
                        </h2>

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
                                    className="search-result-row flex min-w-0 flex-col md:flex-row items-start md:items-center justify-between gap-5 pb-6 border-b border-gray-100"
                                >
                                    <div className="flex w-full min-w-0 flex-col sm:flex-row items-start gap-5 flex-1 md:w-auto">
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

                                        <div className="w-full flex-1 min-w-0 wrap-break-words sm:w-auto">
                                            <h3 className="text-base font-bold text-[#252525] mb-1.5 wrap-break-words">
                                                <Link
                                                    to={`/chi-tiet/${course.id}`}
                                                    className="hover:text-[#41b294] transition-colors"
                                                >
                                                    {course.title}
                                                </Link>
                                            </h3>

                                            <p className="text-sm text-[#8c8c8c] leading-relaxed mb-2.5 wrap-break-words">
                                                {course.description}
                                            </p>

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

                                            <div className="flex items-center gap-2.5">
                                                <img
                                                    src={avatarInstructor}
                                                    alt={course.instructor}
                                                    className="w-8 h-8 rounded-full object-cover bg-gray-200"
                                                />
                                                <span className="text-xs font-medium text-[#252525]">
                                                    {course.instructor}
                                                </span>
                                            </div>
                                        </div>
                                    </div>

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
