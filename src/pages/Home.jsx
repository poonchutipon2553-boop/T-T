import { Link } from "react-router-dom";
import Clock from "../components/Clock";

function Home() {
  return (
    <div className="container py-5">
      <div className="text-center mb-4">
        <h1 className="display-5 fw-bold">📚 ยินดีต้อนรับสู่ระบบจัดการห้องสมุด</h1>
        <p className="lead text-muted">
          ค้นหาและเลือกดูรายการหนังสือทั้งหมดในห้องสมุดของเรา
        </p>
        <Link to="/books" className="btn btn-primary btn-lg mt-2">
          ไปยังรายการหนังสือ
        </Link>
      </div>

      <div className="row justify-content-center mt-5">
        <div className="col-md-4">
          <Clock />
        </div>
      </div>
    </div>
  );
}

export default Home;
