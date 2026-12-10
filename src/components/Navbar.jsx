import { useState, useEffect } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
    faBars,
    faMagnifyingGlass,
    faUser,
    faRightFromBracket,
    faBriefcase,
} from "@fortawesome/free-solid-svg-icons";
import logo from "../assets/logo.png";
import "../styles/navbar.scss";
import courseApi from "../services/courseApi";
import { toast } from "react-toastify";
import defaultUserAvatar from "../assets/images/instrutor5.2e4bd1e6.jpg";
import { useAuthStore } from "../stores/useAuthStore";
import { isAdminRole } from "./authRoles";

const Navbar = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [searchKeyword, setSearchKeyword] = useState("");
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [courseCategories, setCourseCategories] = useState([]);
    const navigate = useNavigate();

    const user = useAuthStore((state) => state.user);
    const logout = useAuthStore((state) => state.logout);

    useEffect(() => {
        const fetchCategories = async () => {
            try {
                const data = await courseApi.layDanhMucKhoaHoc();
                setCourseCategories(data.data);
            } catch (error) {
                toast.error("Lỗi lấy danh mục khóa học:", error);
            }
        };
        fetchCategories();
    }, []);

    const eventItems = [
        { path: "/su-kien/sale-cuoi-nam", label: "SỰ KIỆN SALE CUỐI NĂM" },
        { path: "/su-kien/giang-sinh", label: "SỰ KIỆN GIÁNG SINH" },
        { path: "/su-kien/noel", label: "SỰ KIỆN NOEL" },
    ];

    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 50) {
                setIsScrolled(true);
            } else {
                setIsScrolled(false);
            }
        };

        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const handleSearch = (e) => {
        e.preventDefault();
        if (searchKeyword.trim()) {
            navigate(`/tim-kiem/${encodeURIComponent(searchKeyword.trim())}`);
        }
    };

    const handleLogout = () => {
        logout();
        toast.success("Đăng xuất thành công!");
        navigate("/auth/login");
    };

    return (
        <>
            {isScrolled && <div className="h-20.5"></div>}

            <header
                className={`navbar-wrapper w-full bg-white px-0 transition-all duration-300 ${
                    isScrolled
                        ? "fixed top-0 left-0 right-0 z-50 shadow-md animate__animated animate__fadeInDown animate__faster"
                        : "relative z-40"
                }`}
            >
                <div className="max-w-full mx-auto px-4 md:px-10 h-20.5 flex items-center justify-between gap-4">
                    <div className="flex items-center gap-4 lg:gap-6">
                        <Link to="/" className="shrink-0">
                            <img
                                src={logo}
                                alt="CyberSoft Logo"
                                className="h-12 md:h-14 w-auto object-contain"
                            />
                        </Link>

                        <form
                            onSubmit={handleSearch}
                            className="search-box hidden sm:flex items-center"
                        >
                            <input
                                type="text"
                                value={searchKeyword}
                                onChange={(e) =>
                                    setSearchKeyword(e.target.value)
                                }
                                placeholder="Tìm kiếm"
                                className="search-input"
                            />
                            <button
                                type="submit"
                                aria-label="Tìm kiếm"
                                className="search-btn"
                            >
                                <FontAwesomeIcon icon={faMagnifyingGlass} />
                            </button>
                        </form>
                    </div>

                    <nav className="hidden lg:flex items-center h-full">
                        <ul className="nav-menu flex items-center h-full gap-6 xl:gap-8">
                            <li className="nav-item dropdown-parent h-full flex items-center">
                                <span className="nav-link active-category flex items-center gap-2 cursor-pointer">
                                    <FontAwesomeIcon icon={faBars} />
                                    DANH MỤC
                                </span>

                                <ul className="dropdown-menu">
                                    {courseCategories.map((item) => (
                                        <li key={item.maDanhMuc}>
                                            <Link
                                                to={`/danh-muc/${item.maDanhMuc}`}
                                                className="dropdown-item"
                                            >
                                                {item.tenDanhMuc}
                                            </Link>
                                        </li>
                                    ))}
                                </ul>
                            </li>

                            <li className="nav-item h-full flex items-center">
                                <NavLink to="/khoa-hoc" className="nav-link">
                                    KHÓA HỌC
                                </NavLink>
                            </li>

                            <li className="nav-item h-full flex items-center">
                                <NavLink to="/blog" className="nav-link">
                                    BLOG
                                </NavLink>
                            </li>

                            <li className="nav-item dropdown-parent h-full flex items-center">
                                <NavLink to="/su-kien" className="nav-link">
                                    SỰ KIỆN
                                </NavLink>

                                <ul className="dropdown-menu">
                                    {eventItems.map((ev) => (
                                        <li key={ev.path}>
                                            <Link
                                                to={ev.path}
                                                className="dropdown-item"
                                            >
                                                {ev.label}
                                            </Link>
                                        </li>
                                    ))}
                                </ul>
                            </li>

                            <li className="nav-item h-full flex items-center">
                                <NavLink to="/thong-tin" className="nav-link">
                                    THÔNG TIN
                                </NavLink>
                            </li>
                        </ul>
                    </nav>

                    <div className="flex items-center gap-3">
                        {user ? (
                            <div className="relative group flex items-center gap-2.5 cursor-pointer py-2">
                                <Link
                                    to="/thong-tin-ca-nhan"
                                    className="w-11 h-11 rounded-full overflow-hidden border-2 border-[#41b294] bg-gray-100 block shrink-0"
                                >
                                    <img
                                        src={user.avatar || defaultUserAvatar}
                                        alt={user.hoTen || "User Avatar"}
                                        className="w-full h-full object-cover"
                                    />
                                </Link>

                                <div className="absolute right-0 top-full w-48 bg-white shadow-lg border border-gray-100 rounded-md py-1.5 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                                    <Link
                                        to="/thong-tin-ca-nhan"
                                        className="flex items-center justify-start gap-2.5 px-4 py-2.5 text-sm text-[#252525] hover:bg-[#41b294] hover:text-white transition-colors"
                                        style={{ paddingLeft: "1rem" }}
                                    >
                                        <FontAwesomeIcon
                                            icon={faUser}
                                            className="w-4 text-center"
                                        />
                                        <span>Thông tin cá nhân</span>
                                    </Link>
                                    {isAdminRole(user.maLoaiNguoiDung) && (
                                        <Link
                                            to="/admin/quan-ly-khoa-hoc"
                                            className="flex items-center justify-start gap-2.5 px-4 py-2.5 text-sm text-[#252525] hover:bg-[#41b294] hover:text-white transition-colors"
                                            style={{ paddingLeft: "1rem" }}
                                        >
                                            <FontAwesomeIcon
                                                icon={faBriefcase}
                                                className="w-4 text-center"
                                            />
                                            <span>Trang quản trị</span>
                                        </Link>
                                    )}
                                    <button
                                        type="button"
                                        onClick={handleLogout}
                                        className="w-full flex items-center justify-start text-left gap-2.5 px-4 py-2.5 text-sm text-red-600 hover:bg-red-50 transition-colors cursor-pointer"
                                    >
                                        <FontAwesomeIcon
                                            icon={faRightFromBracket}
                                            className="w-4 text-center"
                                        />
                                        <span>Đăng xuất</span>
                                    </button>
                                </div>
                            </div>
                        ) : (
                            <Link
                                to="/auth/login"
                                className="btnGlobal btn-login-nav"
                            >
                                ĐĂNG NHẬP
                            </Link>
                        )}

                        <button
                            type="button"
                            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                            aria-label="Mở menu"
                            aria-expanded={mobileMenuOpen}
                            aria-controls="navbar-mobile-menu"
                            className="mobile-menu-toggle lg:hidden min-h-11 min-w-11 p-2 text-xl text-[#252525] hover:text-[#41b294] cursor-pointer"
                        >
                            <FontAwesomeIcon icon={faBars} />
                        </button>
                    </div>
                </div>

                {mobileMenuOpen && (
                    <div
                        id="navbar-mobile-menu"
                        className="mobile-menu-panel lg:hidden bg-white border-t border-gray-100 px-6 py-4 shadow-lg space-y-3"
                    >
                        <form
                            onSubmit={handleSearch}
                            className="search-box flex sm:hidden items-center mb-3"
                        >
                            <input
                                type="text"
                                value={searchKeyword}
                                onChange={(e) =>
                                    setSearchKeyword(e.target.value)
                                }
                                placeholder="Tìm kiếm"
                                className="search-input w-full"
                            />
                            <button type="submit" className="search-btn">
                                <FontAwesomeIcon icon={faMagnifyingGlass} />
                            </button>
                        </form>

                        <div className="font-semibold text-[#41b294] text-sm pt-1">
                            DANH MỤC KHÓA HỌC
                        </div>
                        <ul className="pl-3 space-y-2 border-l-2 border-[#41b294]/40">
                            {courseCategories.map((item) => (
                                <li key={item.maDanhMuc}>
                                    <Link
                                        to={`/danh-muc/${item.maDanhMuc}`}
                                        onClick={() => setMobileMenuOpen(false)}
                                        className="block text-sm text-[#252525] hover:text-[#41b294]"
                                    >
                                        {item.tenDanhMuc}
                                    </Link>
                                </li>
                            ))}
                        </ul>

                        <div className="flex flex-col space-y-2.5 pt-2 border-t border-gray-100 font-semibold text-sm">
                            <Link
                                to="/khoa-hoc"
                                onClick={() => setMobileMenuOpen(false)}
                                className="hover:text-[#41b294]"
                            >
                                KHÓA HỌC
                            </Link>
                            <Link
                                to="/blog"
                                onClick={() => setMobileMenuOpen(false)}
                                className="hover:text-[#41b294]"
                            >
                                BLOG
                            </Link>
                            <Link
                                to="/su-kien"
                                onClick={() => setMobileMenuOpen(false)}
                                className="hover:text-[#41b294]"
                            >
                                SỰ KIỆN
                            </Link>
                            <Link
                                to="/thong-tin"
                                onClick={() => setMobileMenuOpen(false)}
                                className="hover:text-[#41b294]"
                            >
                                THÔNG TIN
                            </Link>
                            {user && (
                                <Link
                                    to="/thong-tin-ca-nhan"
                                    onClick={() => setMobileMenuOpen(false)}
                                    className="text-[#41b294]"
                                >
                                    THÔNG TIN CÁ NHÂN
                                </Link>
                            )}
                            {isAdminRole(user?.maLoaiNguoiDung) && (
                                <Link
                                    to="/admin/quan-ly-khoa-hoc"
                                    onClick={() => setMobileMenuOpen(false)}
                                    className="text-[#41b294]"
                                >
                                    TRANG QUẢN TRỊ
                                </Link>
                            )}
                        </div>
                    </div>
                )}
            </header>
        </>
    );
};

export default Navbar;
