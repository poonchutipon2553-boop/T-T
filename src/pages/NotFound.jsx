import { Link } from "react-router-dom";

function NotFound() {
  return (
    <div className="container py-5 text-center">
      <h1 className="display-1 fw-bold text-danger">404</h1>
      <p className="fs-4 mb-4">ไม่พบหน้าที่คุณต้องการ</p>
      <Link to="/" className="btn btn-primary">
        กลับสู่หน้าแรก
      </Link>
    </div>
  );
}

export default NotFound;
