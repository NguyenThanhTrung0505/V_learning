import "../styles/footer.scss";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
    faPhone,
    faEnvelopeOpenText,
    faLocationDot,
    faChevronRight,
} from "@fortawesome/free-solid-svg-icons";
import { faKeyboard } from "@fortawesome/free-regular-svg-icons";
import {
    faInstagram,
    faFacebookF,
    faTwitter,
} from "@fortawesome/free-brands-svg-icons";

const Footer = () => {
    const handleConsultSubmit = (e) => {
        e.preventDefault();
        // Xử lý gửi thông tin đăng ký tư vấn tại đây
    };

    return (
        <footer className="footer-wrapper">
            <div className="footer-top max-w-full mx-auto md:px-10 pt-10 pb-8">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8">
                    <div className="lg:col-span-4">
                        <a
                            href="/"
                            className="footer-logo inline-flex items-baseline mb-5"
                        >
                            <span className="logo-v">V</span>
                            <span className="logo-text">
                                learning
                                <FontAwesomeIcon
                                    icon={faKeyboard}
                                    className="logo-icon"
                                />
                            </span>
                        </a>

                        <ul className="footer-contact space-y-3">
                            <li
                                className="flex items-center gap-3"
                                style={{ marginTop: "1rem" }}
                            >
                                <span className="contact-icon">
                                    <FontAwesomeIcon icon={faPhone} />
                                </span>
                                <span className="text-[15px] font-medium text-[#252525]">
                                    1800-123-4567
                                </span>
                            </li>
                            <li
                                className="flex items-center gap-3"
                                style={{ marginTop: "1rem" }}
                            >
                                <span className="contact-icon">
                                    <FontAwesomeIcon
                                        icon={faEnvelopeOpenText}
                                    />
                                </span>
                                <span className="text-[15px] font-medium text-[#252525]">
                                    devit@gmail.com
                                </span>
                            </li>
                            <li
                                className="flex items-center gap-3"
                                style={{ marginTop: "1rem" }}
                            >
                                <span className="contact-icon">
                                    <FontAwesomeIcon icon={faLocationDot} />
                                </span>
                                <span className="text-[15px] font-medium text-[#252525]">
                                    Đà Nẵng
                                </span>
                            </li>
                        </ul>
                    </div>

                    <div className="lg:col-span-2">
                        <h3 className="footer-title">Liên kết</h3>
                        <ul className="footer-links space-y-3">
                            <li>
                                <a href="/">
                                    <FontAwesomeIcon
                                        icon={faChevronRight}
                                        className="link-arrow"
                                    />{" "}
                                    Trang chủ
                                </a>
                            </li>
                            <li>
                                <a href="#dich-vu">
                                    <FontAwesomeIcon
                                        icon={faChevronRight}
                                        className="link-arrow"
                                    />{" "}
                                    Dịch vụ
                                </a>
                            </li>
                            <li>
                                <a href="#nhom">
                                    <FontAwesomeIcon
                                        icon={faChevronRight}
                                        className="link-arrow"
                                    />{" "}
                                    Nhóm
                                </a>
                            </li>
                            <li>
                                <a href="#blog">
                                    <FontAwesomeIcon
                                        icon={faChevronRight}
                                        className="link-arrow"
                                    />{" "}
                                    Blog
                                </a>
                            </li>
                        </ul>
                    </div>

                    <div className="lg:col-span-2">
                        <h3 className="footer-title">Khóa học</h3>
                        <ul className="footer-links space-y-3">
                            <li>
                                <a href="#front-end">
                                    <FontAwesomeIcon
                                        icon={faChevronRight}
                                        className="link-arrow"
                                    />{" "}
                                    Front End
                                </a>
                            </li>
                            <li>
                                <a href="#back-end">
                                    <FontAwesomeIcon
                                        icon={faChevronRight}
                                        className="link-arrow"
                                    />{" "}
                                    Back End
                                </a>
                            </li>
                            <li>
                                <a href="#full-stack">
                                    <FontAwesomeIcon
                                        icon={faChevronRight}
                                        className="link-arrow"
                                    />{" "}
                                    Full stack
                                </a>
                            </li>
                            <li>
                                <a href="#node-js">
                                    <FontAwesomeIcon
                                        icon={faChevronRight}
                                        className="link-arrow"
                                    />{" "}
                                    Node Js
                                </a>
                            </li>
                        </ul>
                    </div>

                    <div className="lg:col-span-4">
                        <h3 className="footer-title">Đăng kí tư vấn</h3>
                        <form
                            onSubmit={handleConsultSubmit}
                            className="footer-form space-y-2.5 max-w-72.5"
                        >
                            <input
                                type="text"
                                placeholder="Họ và tên"
                                className="footer-input"
                                required
                            />
                            <input
                                type="email"
                                placeholder="Email"
                                className="footer-input"
                                required
                            />
                            <input
                                type="tel"
                                placeholder="Số điện thoại"
                                className="footer-input"
                                required
                            />
                            <div className="pt-1.5">
                                <button
                                    type="submit"
                                    className="btnGlobal btn-consult"
                                >
                                    ĐĂNG KÍ
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>

            <div className="footer-bottom">
                <div className="max-w-full mx-auto px-6 md:px-10 py-3.5 flex flex-col sm:flex-row items-center justify-between gap-3">
                    <p className="text-[14px] text-[#252525]">
                        Copyright © 2021. All rights reserved.
                    </p>

                    <div className="flex items-center gap-2.5">
                        <a
                            href="#instagram"
                            aria-label="Instagram"
                            className="social-icon"
                        >
                            <FontAwesomeIcon icon={faInstagram} />
                        </a>
                        <a
                            href="#facebook"
                            aria-label="Facebook"
                            className="social-icon"
                        >
                            <FontAwesomeIcon icon={faFacebookF} />
                        </a>
                        <a
                            href="#twitter"
                            aria-label="Twitter"
                            className="social-icon"
                        >
                            <FontAwesomeIcon icon={faTwitter} />
                        </a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
