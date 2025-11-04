import React, { useEffect, useState } from "react";
import axios from "axios";
import { Article } from "../types/Article";

const NewsList: React.FC = () => {
  const [articles, setArticles] = useState<Article[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios
      .get("https://api.spaceflightnewsapi.net/v4/articles?limit=10")
      .then((res) => {
        setArticles(res.data.results);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Lỗi khi tải tin tức:", err);
        setLoading(false);
      });
  }, []);

  if (loading) return <p>Đang tải tin tức...</p>;

  return (
    <div>
      <h2>Tin tức vũ trụ mới nhất</h2>
      <div style={{ display: "grid", gridTemplateColumns: "1fr", gap: "20px" , maxWidth: "900px", minHeight:"100px", margin: "0 auto"}}>
        {articles.map((a) => (
          <div
            key={a.id}
            style={{
              border: "1px solid #ccc",
              borderRadius: "10px",
              padding: "15px",
              boxShadow: "0 0 8px rgba(0,0,0,0.1)",
            }}
          >
            <img
              src={a.image_url}
              alt={a.title}
              style={{
                width: "100%",
                borderRadius: "10px",
                marginBottom: "10px",
              }}
            />
            <h3>{a.title}</h3>
            <p>{a.summary.length > 150 ? a.summary.slice(0, 150) + "..." : a.summary}</p>
            <p>
              <strong>Ngày đăng:</strong>{" "}
              {new Date(a.published_at).toLocaleDateString("vi-VN")}
            </p>
            <a
              href={a.url}
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: "blue" }}
            >
            Xem bài gốc
            </a>
          </div>
        ))}
      </div>
    </div>
  );
};

export default NewsList;
