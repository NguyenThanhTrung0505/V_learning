import { Result, Button } from "antd";
import { useNavigate } from "react-router-dom";

function NotFoundPage() {
    const navigate = useNavigate();

    return (
        <div className="min-h-screen flex items-center justify-center">
            <Result
                status="404"
                title="404"
                subTitle="Xin lỗi, trang bạn đang tìm kiếm không tồn tại."
                extra={
                    <Button type="primary" onClick={() => navigate("/")}>
                        Quay về trang chủ
                    </Button>
                }
            />
        </div>
    );
}

export default NotFoundPage;
