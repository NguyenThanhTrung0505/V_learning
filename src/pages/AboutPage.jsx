import "../styles/about.scss";
import heroBg from "../assets/images/bgAbout.19ac825c.png";
import section1Img from "../assets/images/hero-flex.553afb64.png";
import section2Img from "../assets/images/education-hero.62147e5c.png";
import section3Img from "../assets/images/olstudy.96378086.png";
import section4Img from "../assets/images/students.fc2d9ab7.png";

const AboutPage = () => {
    const aboutSections = [
        {
            id: 1,
            subtitle: "V LEARNING ?",
            title: "Nơi hội tụ kiến thức",
            img: section1Img,
            reverse: false, // Chữ trái - Ảnh phải
            content:
                "Đây là nền tảng giảng dạy và học tập trực tuyến được xây dựng nhằm hỗ trợ phát triển giáo dục trong thời đại công nghệ 4.0. Hệ thống được thiết kế dựa trên các tiêu chuẩn chuyên môn cao tương đương mô hình đào tạo trực tiếp, đồng thời cung cấp đầy đủ công cụ tương tác đa dạng giúp giảng viên và học viên kết nối hiệu quả trong suốt quá trình học tập.",
        },
        {
            id: 2,
            subtitle: "CHƯƠNG TRÌNH HỌC V LEARNING",
            title: "Hệ thống học hàng đầu",
            img: section2Img,
            reverse: true, // Ảnh trái - Chữ phải
            content:
                "Giảng viên tại hệ thống là các chuyên gia giàu kinh nghiệm thực tế trong doanh nghiệp và giảng dạy công nghệ thông tin. Nội dung đào tạo chú trọng thực hành trực tiếp trên dự án, kết hợp phòng học trực tuyến hiện đại cùng lộ trình rèn luyện bài bản với mục tiêu học xong có thể làm việc ngay.",
        },
        {
            id: 3,
            subtitle: "TẦM NHÌN V LEARNING",
            title: "Đào tạo lập trình chuyên sâu",
            img: section3Img,
            reverse: false, // Chữ trái - Ảnh phải
            content:
                "Trở thành hệ thống đào tạo lập trình chuyên sâu theo định hướng thực hành hàng đầu khu vực, cung cấp nguồn nhân lực chất lượng cao cho ngành công nghiệp phần mềm trong kỷ nguyên số. Chúng tôi hướng tới việc rèn luyện tư duy phân tích, kỹ năng giải quyết vấn đề và tinh thần học tập suốt đời cho học viên.",
        },
        {
            id: 4,
            subtitle: "SỨ MỆNH V LEARNING",
            title: "Phương pháp đào tạo hiện đại",
            img: section4Img,
            reverse: true, // Ảnh trái - Chữ phải
            content:
                "Sử dụng các phương pháp đào tạo tiên tiến tích hợp công nghệ hiện đại, kết hợp ưu điểm của giảng dạy truyền thống và học tập trực tuyến linh hoạt. Qua đó, nền tảng giúp người học phát triển toàn diện tư duy lập trình, kỹ năng làm việc nhóm và sẵn sàng đáp ứng yêu cầu thực tế từ doanh nghiệp.",
        },
    ];

    return (
        <div className="about-page">
            {/* ==================== 1. HERO BANNER ==================== */}
            <section
                className="about-hero relative flex items-center justify-center text-center"
                style={
                    heroBg ? { backgroundImage: `url(${heroBg})` } : undefined
                }
            >
                <div className="about-hero__overlay"></div>

                <div className="relative z-10 px-6 py-24 md:py-32 max-w-3xl mx-auto">
                    <p className="text-xs sm:text-sm font-semibold text-[#41b294] uppercase tracking-widest mb-2">
                        V LEARNING HỌC LÀ VUI
                    </p>
                    <h1 className="text-2xl sm:text-4xl font-bold text-[#f6ba35] mb-2">
                        Cùng nhau khám phá nhưng điều mới mẻ
                    </h1>
                    <p className="text-sm sm:text-base text-white/95">
                        Học đi đôi với hành
                    </p>
                </div>
            </section>

            {/* ==================== 2. 4 SECTION XEN KẼ CHỮ & ẢNH ==================== */}
            <section className="max-w-7xl mx-auto px-6 md:px-10 py-14 space-y-16 md:space-y-20">
                {aboutSections.map((item) => (
                    <div
                        key={item.id}
                        className="grid grid-cols-1 lg:grid-cols-12 items-center gap-10"
                    >
                        {/* Cột nội dung văn bản */}
                        <div
                            className={`lg:col-span-6 ${
                                item.reverse ? "lg:order-2" : "lg:order-1"
                            }`}
                        >
                            <p className="text-xs sm:text-sm font-bold text-[#41b294] uppercase tracking-wider mb-1.5">
                                {item.subtitle}
                            </p>
                            <h2 className="text-2xl sm:text-3xl font-bold text-[#252525] mb-4">
                                {item.title}
                            </h2>
                            <p className="about-dropcap text-sm sm:text-[15px] text-[#8c8c8c] leading-relaxed text-justify">
                                {item.content}
                            </p>
                        </div>

                        {/* Cột hình ảnh minh họa */}
                        <div
                            className={`lg:col-span-6 flex justify-center ${
                                item.reverse ? "lg:order-1" : "lg:order-2"
                            }`}
                        >
                            <img
                                src={item.img}
                                alt={item.title}
                                className="w-full max-w-95 h-auto object-contain"
                            />
                        </div>
                    </div>
                ))}
            </section>
        </div>
    );
};

export default AboutPage;
