import { SAMPLE_NEWS_ARTICLES, NEWS_CATEGORIES } from '@/data/news'

/**
 * Service lớp dữ liệu Tin giáo dục.
 * Hiện tại đọc từ dữ liệu mẫu cục bộ (`src/data/news.js`).
 * Khi backend bổ sung endpoint `GET /api/v1/news`, chỉ cần thay phần thân hàm
 * bằng `axiosClient.get('/v1/news', ...)` mà không cần sửa giao diện.
 */
export const newsApi = {
  getCategories: () => NEWS_CATEGORIES,

  getNewsList: async ({ category = 'Tất cả', search = '', page = 1, limit = 6 } = {}) => {
    let list = [...SAMPLE_NEWS_ARTICLES]

    if (category && category !== 'Tất cả') {
      list = list.filter((item) => item.category === category)
    }

    const q = search.trim().toLowerCase()
    if (q) {
      list = list.filter(
        (item) =>
          item.title.toLowerCase().includes(q) ||
          item.summary.toLowerCase().includes(q) ||
          item.category.toLowerCase().includes(q)
      )
    }

    const total = list.length
    const visibleCount = page * limit
    const items = list.slice(0, visibleCount)

    return {
      items,
      total,
      hasMore: visibleCount < total,
      isSampleData: true,
    }
  },

  getFeaturedArticle: async () => {
    return (
      SAMPLE_NEWS_ARTICLES.find((item) => item.featured) ||
      SAMPLE_NEWS_ARTICLES[0] ||
      null
    )
  },

  getMostViewed: async (limit = 4) => {
    return [...SAMPLE_NEWS_ARTICLES]
      .sort((a, b) => (b.views || 0) - (a.views || 0))
      .slice(0, limit)
  },

  getNewsBySlug: async (slug) => {
    const article = SAMPLE_NEWS_ARTICLES.find((item) => item.slug === slug) || null
    if (!article) return { article: null, related: [] }

    const related = SAMPLE_NEWS_ARTICLES.filter(
      (item) => item.slug !== slug && item.category === article.category
    ).slice(0, 3)

    return { article, related, isSampleData: true }
  },
}

export default newsApi

