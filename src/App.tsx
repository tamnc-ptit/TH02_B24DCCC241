import { Routes, Route, Link } from "react-router-dom";
import Weather from "./Bai_1/components/Weather";
import StudentList from "./Bai_2/components/StudentList";
import StudentDetail from "./Bai_2/components/StudentDetail";
import NewsList from "./Bai_3/components/NewsList";

function App() {
  return (
    <div className="app">
      <nav style={{ marginBottom: "20px" }}>
        <Link to="/">Trang chủ</Link> |{" "}
        <Link to="/weather">Bài 1 - Ứng dụng thời tiết</Link> |{" "}
        <Link to="/students">Bài 2 - Danh sách sinh viên</Link> |{" "}
        <Link to="/news">Bài 3 - Tin tức</Link>
      </nav>

      <Routes>
        <Route path="/" element={<h2>Chọn bài thực hành</h2>} />
        <Route path="/weather" element={<Weather />} />
        <Route path="/students" element={<StudentList />} />
        <Route path="/students/:id" element={<StudentDetail />} />
        <Route path="/news" element={<NewsList />} />
      </Routes>
    </div>
  );
}

export default App;
