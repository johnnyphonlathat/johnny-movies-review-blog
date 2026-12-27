import axios from "axios";
import { useEffect, useState } from "react";
import { fetchBlogPost } from "../lib/blogPostsApi";

export default function useBlogPost(id) {
  const [post, setPost] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isNotFound, setIsNotFound] = useState(false);
  const [error, setError] = useState("");
  const [retryCount, setRetryCount] = useState(0);

  useEffect(() => {
    const controller = new AbortController();

    async function loadPost() {
      setIsLoading(true);
      setError("");
      setIsNotFound(false);

      try {
        const result = await fetchBlogPost(id, { signal: controller.signal });
        setPost(result);
      } catch (requestError) {
        if (axios.isCancel(requestError)) {
          return;
        }

        if (
          axios.isAxiosError(requestError) &&
          requestError.response?.status === 404
        ) {
          setIsNotFound(true);
          return;
        }

        setError(requestError.message || "เกิดข้อผิดพลาดในการโหลดบทความ");
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    }

    loadPost();

    return () => controller.abort();
  }, [id, retryCount]);

  function retry() {
    setRetryCount((count) => count + 1);
  }

  return { error, isLoading, isNotFound, post, retry };
}
