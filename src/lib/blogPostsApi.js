import axios from "axios";

const API_URL = "https://blog-post-project-api.vercel.app/posts";

export async function fetchBlogPosts({
  page,
  limit,
  category,
  keyword,
  signal,
}) {
  const params = { page, limit };

  if (category) {
    params.category = category;
  }

  if (keyword) {
    params.keyword = keyword;
  }

  const { data } = await axios.get(API_URL, { params, signal });

  if (
    !Array.isArray(data.posts) ||
    !Number.isFinite(data.totalPosts) ||
    !Number.isFinite(data.totalPages)
  ) {
    throw new Error("รูปแบบข้อมูลบทความจากเซิร์ฟเวอร์ไม่ถูกต้อง");
  }

  return data;
}
