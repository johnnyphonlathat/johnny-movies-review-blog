import axios from "axios";
import { useEffect, useState } from "react";
import { fetchBlogPosts } from "../lib/blogPostsApi";

const ALL_CATEGORIES_LABEL = "Highlight";
const PAGE_SIZE = 6;

function getCategories(currentCategories, posts) {
  const categories = new Set(
    currentCategories.filter(
      (category) => category !== ALL_CATEGORIES_LABEL,
    ),
  );
  posts.forEach((post) => categories.add(post.category));

  return [ALL_CATEGORIES_LABEL, ...categories];
}

export default function useBlogPosts() {
  const [categories, setCategories] = useState([ALL_CATEGORIES_LABEL]);
  const [selectedCategory, setSelectedCategory] = useState(ALL_CATEGORIES_LABEL);
  const [searchQuery, setSearchQuery] = useState("");
  const [posts, setPosts] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalPosts, setTotalPosts] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  const [retryCount, setRetryCount] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    const keyword = searchQuery.trim();

    async function loadPosts() {
      setIsLoading(true);
      setError("");

      try {
        const result = await fetchBlogPosts({
          page: currentPage,
          limit: PAGE_SIZE,
          category:
            selectedCategory === ALL_CATEGORIES_LABEL
              ? ""
              : selectedCategory,
          keyword,
          signal: controller.signal,
        });

        setPosts(result.posts);
        setTotalPosts(result.totalPosts);
        setTotalPages(result.totalPages);
        setCategories((currentCategories) =>
          getCategories(currentCategories, result.posts),
        );
      } catch (requestError) {
        if (!axios.isCancel(requestError)) {
          setError(requestError.message || "เกิดข้อผิดพลาดในการโหลดบทความ");
        }
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    }

    const timeoutId = window.setTimeout(loadPosts, keyword ? 300 : 0);

    return () => {
      window.clearTimeout(timeoutId);
      controller.abort();
    };
  }, [currentPage, retryCount, searchQuery, selectedCategory]);

  function selectCategory(category) {
    setSelectedCategory(category);
    setCurrentPage(1);
  }

  function searchPosts(query) {
    setSearchQuery(query);
    setCurrentPage(1);
  }

  function retry() {
    setRetryCount((count) => count + 1);
  }

  return {
    categories,
    currentPage,
    error,
    isLoading,
    posts,
    retry,
    searchPosts,
    searchQuery,
    selectCategory,
    selectedCategory,
    setCurrentPage,
    totalPages,
    totalPosts,
  };
}
