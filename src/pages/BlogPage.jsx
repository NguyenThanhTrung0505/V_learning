import { useState } from "react";
import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
    faBullhorn,
    faThumbsUp,
    faComment,
    faEye,
} from "@fortawesome/free-solid-svg-icons";
import "../styles/blog.scss";
import post1 from "../assets/images/post.png";
import post2 from "../assets/images/post.png";
import post3 from "../assets/images/post.png";
import post4 from "../assets/images/post.png";
import post5 from "../assets/images/post.png";
import post6 from "../assets/images/post.png";
import post7 from "../assets/images/post.png";
import post8 from "../assets/images/post.png";
import author1 from "../assets/images/author.avif";
import author2 from "../assets/images/author.avif";
import author3 from "../assets/images/author.avif";

const BlogPage = () => {
    const [selectedTopic, setSelectedTopic] = useState("all");

    // Danh sách bài viết chính (lưới 2 cột bên trái)
    const blogPosts = [
        {
            id: 1,
            title: "Thời gian và động lực",
            topic: "Chia sẻ người trong nghề",
            likes: 300,
            comments: 500,
            views: 200,
            author: "Jhony Đặng",
            img: post1,
            excerpt:
                'Có lẽ cũng rất lâu rồi mà tôi chưa đụng đến thứ được gọi là "timetable". Hay dân dã hơn thì người ta hay gọi là "Lịch thường nhật",...',
        },
        {
            id: 2,
            title: "Tailwind css và cách cài đặt cơ bản",
            topic: "Front-end / Mobile apps",
            likes: 300,
            comments: 500,
            views: 200,
            author: "Jhony Đặng",
            img: post2,
            excerpt:
                'Có lẽ cũng rất lâu rồi mà tôi chưa đụng đến thứ được gọi là "timetable". Hay dân dã hơn thì người ta hay gọi là "Lịch thường nhật",...',
        },
        {
            id: 3,
            title: "Cấu trúc cơ bản trong HTML",
            topic: "Front-end / Mobile apps",
            likes: 300,
            comments: 500,
            views: 200,
            author: "Jhony Đặng",
            img: post3,
            excerpt:
                "Custom theme Material UI với TypeScript đơn giản, hiệu quả...",
        },
        {
            id: 4,
            title: "Material UI custom theme với TypeScript",
            topic: "UI / UX / Design",
            likes: 300,
            comments: 500,
            views: 200,
            author: "Jhony Đặng",
            img: post4,
            excerpt:
                "Trắc hẳn ai cũng biết một trang web thì không thể nào thiếu đi HTML và HTML làm nên cấu trúc của một trang web...",
        },
        {
            id: 5,
            title: "Cách tạo một component nhanh chóng chỉ bằng 3 ký tự",
            topic: "Front-end / Mobile apps",
            likes: 300,
            comments: 500,
            views: 200,
            author: "Jhony Đặng",
            img: post5,
            excerpt:
                "Tạo một component nhiều lúc cũng tốn khá nhiều thời gian nên mình xin giới thiệu extention này cho mọi người nhé...",
        },
        {
            id: 6,
            title: "Material UI custom theme với TypeScript",
            topic: "Chuyên mục",
            likes: 300,
            comments: 500,
            views: 200,
            author: "Jhony Đặng",
            img: post6,
            excerpt:
                'Như các bạn đã biết chúng ta sẽ sử dụng target="_blank" cho thẻ a để khi người dùng click vô sẽ mở liên kết trên một tab mới...',
        },
        {
            id: 7,
            title: "Xử lý bất đồng bộ trong Javascript (phần 2)",
            topic: "BACK-END",
            likes: 300,
            comments: 500,
            views: 200,
            author: "Jhony Đặng",
            img: post7,
            excerpt:
                "Async/await là cơ chế giúp bạn thực thi các thao tác bất đồng bộ một cách tuần tự hơn giúp đoạn code nhìn rõ ràng, tường minh hơn...",
        },
        {
            id: 8,
            title: "TypeScript là gì, Vì sao nên dùng TypeScript",
            topic: "Thư viện",
            likes: 300,
            comments: 500,
            views: 200,
            author: "Jhony Đặng",
            img: post8,
            excerpt: "Link khóa học cho anh em nào tò mò (ML cùng Python)...",
        },
    ];

    // Sidebar 1: Các chủ đề được đề xuất
    const suggestedTopics = [
        "Front-end / Mobile apps",
        "UI / UX / Design",
        "BACK-END",
        "Thư viện",
        "Chia sẻ người trong nghề",
        "Chuyên mục",
        "Chủ đề khác",
    ];

    // Sidebar 2: Bài đăng được đề xuất
    const suggestedPosts = [
        {
            id: 101,
            title: "Routing trong reactjs",
            excerpt:
                "Chúng ta sẽ cùng nhau tìm hiểu cách routing trong reactjs...",
            author: "Nguyên Văn",
            avatar: author1,
        },
        {
            id: 102,
            title: "Lập trình hướng đối tượng oop",
            excerpt: "Chúng ta sẽ cùng nhau tìm hiểu cách oop trong reactjs...",
            author: "Nguyên Văn Vũ",
            avatar: author2,
        },
        {
            id: 103,
            title: "Xử Lý Bất Đồng Bộ Trong Javascript",
            excerpt:
                "Chắc chắn khi lập trình, bạn sẽ có các công việc cần thời gian delay (gọi API, lấy dữ liệu từ Database, đọc/ghi file,...). Và đây...",
            author: "Nguyên Minh",
            avatar: author3,
        },
    ];

    const filteredPosts =
        selectedTopic === "all"
            ? blogPosts
            : blogPosts.filter((post) => post.topic === selectedTopic);

    return (
        <div className="blog-page">
            {/* ==================== 1. BANNER TIÊU ĐỀ ==================== */}
            <section className="blog-banner">
                <div className="max-w-7xl mx-auto px-6 md:px-10 py-10">
                    <h1 className="text-2xl md:text-3xl font-bold text-white uppercase tracking-wide">
                        BLOG
                    </h1>
                    <p className="text-xs md:text-sm text-white/90 uppercase mt-1 tracking-wider">
                        THÔNG TIN CÔNG NGHỆ SỐ !!!
                    </p>
                </div>
            </section>

            {/* ==================== 2. NỘI DUNG CHÍNH (2 CỘT) ==================== */}
            <section className="max-w-7xl mx-auto px-6 md:px-10 py-8 pb-16">
                {/* Tiêu đề nhỏ phía trên */}
                <div className="flex items-center justify-between mb-6">
                    <h2 className="flex items-center gap-2 text-sm font-bold text-[#252525] uppercase">
                        <FontAwesomeIcon
                            icon={faBullhorn}
                            className="text-[#ed85ab] text-base"
                        />
                        <span>PHÙ HỢP VỚI BẠN</span>
                    </h2>

                    {selectedTopic !== "all" && (
                        <button
                            type="button"
                            onClick={() => setSelectedTopic("all")}
                            className="text-xs text-[#41b294] hover:underline cursor-pointer"
                        >
                            Xem tất cả bài viết
                        </button>
                    )}
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                    {/* CỘT TRÁI (8/12): LƯỚI BÀI VIẾT 2 CỘT */}
                    <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-x-7 gap-y-10">
                        {filteredPosts.map((post) => (
                            <article
                                key={post.id}
                                className="blog-card flex flex-col"
                            >
                                {/* Ảnh thumbnail */}
                                <Link
                                    to={`/blog/${post.id}`}
                                    className="block w-full h-56 bg-gray-100 overflow-hidden mb-3"
                                >
                                    <img
                                        src={post.img}
                                        alt={post.title}
                                        className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                                    />
                                </Link>

                                {/* Tiêu đề bài viết */}
                                <h3 className="text-[17px] font-bold text-[#252525] mb-2 leading-snug">
                                    <Link
                                        to={`/blog/${post.id}`}
                                        className="hover:text-[#41b294] transition-colors"
                                    >
                                        {post.title}
                                    </Link>
                                </h3>

                                {/* Thanh tương tác (trái) & Tác giả (phải) */}
                                <div className="flex items-center justify-between text-xs text-[#8c8c8c] mb-3">
                                    <div className="flex items-center gap-3">
                                        <span className="flex items-center gap-1">
                                            <FontAwesomeIcon
                                                icon={faThumbsUp}
                                                className="text-[#41b294]"
                                            />
                                            {post.likes}
                                        </span>
                                        <span className="flex items-center gap-1">
                                            <FontAwesomeIcon
                                                icon={faComment}
                                                className="text-[#41b294]"
                                            />
                                            {post.comments}
                                        </span>
                                        <span className="flex items-center gap-1">
                                            <FontAwesomeIcon
                                                icon={faEye}
                                                className="text-[#41b294]"
                                            />
                                            {post.views}
                                        </span>
                                    </div>

                                    <div>
                                        <span>Đăng bởi </span>
                                        <span className="text-[#ed85ab] font-medium">
                                            {post.author}
                                        </span>
                                    </div>
                                </div>

                                {/* Đoạn mô tả tóm tắt */}
                                <p className="text-sm text-[#8c8c8c] leading-relaxed mb-4 line-clamp-3">
                                    {post.excerpt}
                                </p>

                                {/* Nút XEM THÊM màu vàng */}
                                <div className="mt-auto">
                                    <Link
                                        to={`/blog/${post.id}`}
                                        className="btnGlobal btn-read-more inline-block"
                                    >
                                        XEM THÊM
                                    </Link>
                                </div>
                            </article>
                        ))}
                    </div>

                    {/* CỘT PHẢI (4/12): SIDEBAR CHỦ ĐỀ & BÀI ĐĂNG ĐỀ XUẤT */}
                    <aside className="lg:col-span-4 space-y-8">
                        {/* Box 1: Các chủ đề được đề xuất */}
                        <div className="sidebar-box">
                            <div className="sidebar-box__header">
                                Các chủ đề được đề xuất
                            </div>
                            <ul className="sidebar-topic-list">
                                {suggestedTopics.map((topic, idx) => (
                                    <li key={idx}>
                                        <button
                                            type="button"
                                            onClick={() =>
                                                setSelectedTopic(topic)
                                            }
                                            className={`topic-btn w-full text-left ${
                                                selectedTopic === topic
                                                    ? "active"
                                                    : ""
                                            }`}
                                        >
                                            {topic}
                                        </button>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Box 2: Bài đăng được đề xuất */}
                        <div className="sidebar-box">
                            <div className="sidebar-box__header">
                                Bài đăng được đề xuất
                            </div>
                            <div className="p-4 space-y-5">
                                {suggestedPosts.map((item) => (
                                    <div
                                        key={item.id}
                                        className="suggested-post"
                                    >
                                        <h4 className="text-sm font-bold text-[#252525] mb-1.5">
                                            <Link
                                                to={`/blog/${item.id}`}
                                                className="hover:text-[#41b294] transition-colors"
                                            >
                                                {item.title}
                                            </Link>
                                        </h4>
                                        <p className="text-xs text-[#8c8c8c] leading-relaxed mb-2.5">
                                            {item.excerpt}
                                        </p>
                                        <div className="flex items-center gap-2.5">
                                            <img
                                                src={item.avatar}
                                                alt={item.author}
                                                className="w-8 h-8 rounded-full object-cover bg-gray-200"
                                            />
                                            <span className="text-xs text-[#8c8c8c]">
                                                {item.author}
                                            </span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </aside>
                </div>
            </section>
        </div>
    );
};

export default BlogPage;
