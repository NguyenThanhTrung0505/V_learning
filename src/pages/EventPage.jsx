import { useEffect, useState } from "react";
import "../styles/event.scss";

import heroBg from "../assets/images/backroundTech.a989a5f8.jpg";
import startupBanner from "../assets/images/it.ef68b551.png";
import creatorsBg from "../assets/images/lightTech.32807735.jpg";
import creator1 from "../assets/images/instrutor5.2e4bd1e6.jpg";
import creator2 from "../assets/images/instrutor6.64041dca.jpg";
import creator3 from "../assets/images/instrutor7.edd00a03.jpg";
import creator4 from "../assets/images/instrutor8.aec2f526.jpg";
import creator5 from "../assets/images/instrutor9.504ea6c5.jpg";
import creator6 from "../assets/images/instrutor10.89946c43.jpg";
import creator7 from "../assets/images/instrutor11.0387fe65.jpg";
import creator8 from "../assets/images/instrutor12.90a80820.jpg";
import sponsorFacebook from "../assets/images/meta.10fa2fa1.jpg";
import sponsorMicrosoft from "../assets/images/microsoft.318b3280.jpg";
import sponsorGoogle from "../assets/images/Google-logo.f11902b5.jpg";
import sponsorAmazon from "../assets/images/amazon.996890c4.jpg";

const EventPage = () => {
    // Bộ đếm ngược thời gian (mặc định hiển thị 00 hoặc đếm ngược nếu bạn đặt ngày đích)
    const [timeLeft, setTimeLeft] = useState({
        days: "00",
        hours: "00",
        minutes: "00",
        seconds: "00",
    });

    useEffect(() => {
        // Nếu muốn đồng hồ đếm ngược chạy thật, đổi targetDate thành ngày tương lai
        const targetDate = new Date("2022-12-20T00:00:00").getTime();

        const timer = setInterval(() => {
            const now = new Date().getTime();
            const distance = targetDate - now;

            if (distance <= 0) {
                clearInterval(timer);
                setTimeLeft({
                    days: "00",
                    hours: "00",
                    minutes: "00",
                    seconds: "00",
                });
                return;
            }

            const d = Math.floor(distance / (1000 * 60 * 60 * 24));
            const h = Math.floor(
                (distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60),
            );
            const m = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
            const s = Math.floor((distance % (1000 * 60)) / 1000);

            setTimeLeft({
                days: String(d).padStart(2, "0"),
                hours: String(h).padStart(2, "0"),
                minutes: String(m).padStart(2, "0"),
                seconds: String(s).padStart(2, "0"),
            });
        }, 1000);

        return () => clearInterval(timer);
    }, []);

    // Danh sách 8 nhà đồng sáng tạo
    const coCreators = [
        {
            id: 1,
            name: "NGUYỄN NHẬT",
            role: "CEO TECHVIET PRODUCTION",
            img: creator1,
        },
        {
            id: 2,
            name: "NGUYỄN NHẬT NAM",
            role: "CEO TECHVIET PRODUCTION",
            img: creator2,
        },
        {
            id: 3,
            name: "NGUYỄN NAM",
            role: "CEO TECHVIET PRODUCTION",
            img: creator3,
        },
        {
            id: 4,
            name: "JHONNY ĐẶNG",
            role: "CEO TECHVIET PRODUCTION",
            img: creator4,
        },
        {
            id: 5,
            name: "NGÔ HENRY",
            role: "CEO TECHVIET PRODUCTION",
            img: creator5,
        },
        {
            id: 6,
            name: "VƯƠNG PHẠM VN",
            role: "CEO TECHVIET PRODUCTION",
            img: creator6,
        },
        {
            id: 7,
            name: "ROBER IMACU",
            role: "CEO TECHVIET PRODUCTION",
            img: creator7,
        },
        {
            id: 8,
            name: "KHOA PUG",
            role: "CEO TECHVIET PRODUCTION",
            img: creator8,
        },
    ];

    // Danh sách 4 nhà tài trợ
    const sponsors = [
        { id: 1, name: "FACEBOOK", img: sponsorFacebook },
        { id: 2, name: "MICROSOFT", img: sponsorMicrosoft },
        { id: 3, name: "GOOGLE", img: sponsorGoogle },
        { id: 4, name: "AMAZON", img: sponsorAmazon },
    ];

    return (
        <div className="event-page">
            {/* ==================== 1. HERO COUNTDOWN BANNER ==================== */}
            <section
                className="event-hero relative flex items-center"
                style={
                    heroBg ? { backgroundImage: `url(${heroBg})` } : undefined
                }
            >
                <div className="event-hero__overlay"></div>

                <div className="max-w-7xl mx-auto w-full px-6 md:px-10 py-20 md:py-28 relative z-10">
                    {/* Cụm đồng hồ đếm ngược 4 cột */}
                    <div className="flex items-center gap-6 sm:gap-10 mb-6">
                        <div className="countdown-item text-center">
                            <span className="countdown-num text-[#f6ba35]">
                                {timeLeft.days}
                            </span>
                            <span className="countdown-label">NGÀY</span>
                        </div>

                        <div className="countdown-item text-center">
                            <span className="countdown-num text-[#f4a261]">
                                {timeLeft.hours}
                            </span>
                            <span className="countdown-label">GIỜ</span>
                        </div>

                        <div className="countdown-item text-center">
                            <span className="countdown-num text-[#ed85ab]">
                                {timeLeft.minutes}
                            </span>
                            <span className="countdown-label">PHÚT</span>
                        </div>

                        <div className="countdown-item text-center">
                            <span className="countdown-num text-[#a855f7]">
                                {timeLeft.seconds}
                            </span>
                            <span className="countdown-label">GIÂY</span>
                        </div>
                    </div>

                    <h1 className="text-2xl sm:text-4xl md:text-[40px] font-bold text-white uppercase tracking-wide mb-2">
                        SỰ KIỆN CÔNG NGHỆ LỚN NHẤT 2021
                    </h1>
                    <p className="text-xs sm:text-sm text-white/90 uppercase tracking-wider">
                        20 - 25 THÁNG 12, 2022, VIỆT NAM
                    </p>
                </div>
            </section>

            {/* ==================== 2. SỰ KIỆN CÔNG NGHỆ DÀNH CHO STARTUP ==================== */}
            <section className="max-w-7xl mx-auto px-6 md:px-10 py-14">
                <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-10">
                    {/* Cột trái: Ảnh minh họa */}
                    <div className="lg:col-span-6 flex justify-center">
                        <img
                            src={startupBanner}
                            alt="Sự kiện công nghệ dành cho Startup"
                            className="w-full max-w-105 h-auto object-contain animate-float"
                        />
                    </div>

                    {/* Cột phải: Nội dung mô tả & 2 nút hành động */}
                    <div className="lg:col-span-6">
                        <h2 className="text-xl sm:text-2xl font-bold text-[#9c27b0] uppercase mb-2">
                            SỰ KIỆN CÔNG NGHỆ DÀNH CHO STARTUP
                        </h2>
                        <p className="text-sm font-semibold text-[#252525] mb-4">
                            Nơi gặp gỡ của những tư tưởng lớn
                        </p>
                        <p className="text-sm text-[#8c8c8c] leading-relaxed mb-6 text-justify">
                            Innovatube Frontier Summit (IFS) là sự kiện đầu tiên
                            tại Việt Nam tập trung vào cả bốn mảng tiêu biểu của
                            công nghệ tiên phong, bao gồm Artificial
                            Intelligence (trí tuệ nhân tạo), Internet of Things
                            (Internet vạn vật), Blockchain (Chuỗi khối) và
                            Augmented reality/Virtual Reality (Thực tế tăng
                            cường/Thực tế ảo)
                        </p>

                        <div className="flex flex-wrap items-center gap-3">
                            <button
                                type="button"
                                className="btnGlobal btn-join-event"
                            >
                                THAM GIA
                            </button>
                            <button
                                type="button"
                                className="btnGlobal btn-learn-more"
                            >
                                TÌM HIỂU THÊM
                            </button>
                        </div>
                    </div>
                </div>
            </section>

            {/* ==================== 3. CÁC NHÀ ĐỒNG SÁNG TẠO ==================== */}
            <section
                className="creators-section relative py-14"
                style={
                    creatorsBg
                        ? { backgroundImage: `url(${creatorsBg})` }
                        : undefined
                }
            >
                <div className="creators-overlay"></div>

                <div className="max-w-7xl mx-auto px-6 md:px-10 relative z-10">
                    <h2 className="text-xl sm:text-2xl font-bold text-[#f6ba35] uppercase text-center mb-10 tracking-wide">
                        CÁC NHÀ ĐỒNG SÁNG TẠO
                    </h2>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {coCreators.map((person) => (
                            <div key={person.id} className="creator-card group">
                                <div className="w-full h-64 bg-gray-200 overflow-hidden mb-3">
                                    <img
                                        src={person.img}
                                        alt={person.name}
                                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                                    />
                                </div>
                                <h3 className="text-sm font-bold text-white uppercase">
                                    {person.name}
                                </h3>
                                <p className="text-xs text-white/85 uppercase mt-0.5">
                                    {person.role}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ==================== 4. NHÀ TÀI TRỢ CHƯƠNG TRÌNH ==================== */}
            <section className="max-w-7xl mx-auto px-6 md:px-10 py-14">
                <h2 className="text-xl sm:text-2xl font-bold text-[#f6ba35] uppercase text-center mb-10 tracking-wide">
                    NHÀ TÀI TRỢ CHƯƠNG TRÌNH
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-7">
                    {sponsors.map((sp) => (
                        <div key={sp.id} className="sponsor-card text-center">
                            <div className="w-full h-44 rounded-lg overflow-hidden bg-gray-100 shadow-sm mb-3">
                                <img
                                    src={sp.img}
                                    alt={sp.name}
                                    className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                                />
                            </div>
                            <p className="text-sm font-bold text-[#252525] uppercase tracking-wide">
                                {sp.name}
                            </p>
                        </div>
                    ))}
                </div>
            </section>
        </div>
    );
};

export default EventPage;
