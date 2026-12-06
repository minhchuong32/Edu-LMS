import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import {
  Calendar,
  Clock,
  Search,
  ArrowRight,
  Newspaper,
  TrendingUp,
  FolderOpen,
  Info,
} from 'lucide-react'
import Breadcrumb from '@/components/common/Breadcrumb'
import CoverImage from '@/components/common/CoverImage'
import newsApi from '@/api/newsApi'
import { NEWS_CATEGORIES } from '@/data/news'
import { getNewsCoverImage } from '@/data/images'

const formatDateVi = (dateStr) => {
  const d = new Date(dateStr)
  if (Number.isNaN(d.getTime())) return dateStr
  return d.toLocaleDateString('vi-VN', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  })
}

export const NewsPage = () => {
  const [selectedCategory, setSelectedCategory] = useState('Tất cả')
  const [searchTerm, setSearchTerm] = useState('')
  const [page, setPage] = useState(1)
  const [loading, setLoading] = useState(true)
  const [articles, setArticles] = useState([])
  const [hasMore, setHasMore] = useState(false)
  const [featured, setFeatured] = useState(null)
  const [mostViewed, setMostViewed] = useState([])

  useEffect(() => {
    document.title = 'Tin giáo dục – EduLMS'
  }, [])

  useEffect(() => {
    let active = true
    const load = async () => {
      setLoading(true)
      const [listRes, featRes, topRes] = await Promise.all([
        newsApi.getNewsList({
          category: selectedCategory,
          search: searchTerm,
          page,
          limit: 6,
        }),
        newsApi.getFeaturedArticle(),
        newsApi.getMostViewed(4),
      ])
      if (active) {
        setArticles(listRes.items)
        setHasMore(listRes.hasMore)
        setFeatured(featRes)
        setMostViewed(topRes)
        setLoading(false)
      }
    }
    load()
    return () => {
      active = false
    }
  }, [selectedCategory, searchTerm, page])

  const handleCategoryChange = (cat) => {
    setSelectedCategory(cat)
    setPage(1)
  }

  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value)
    setPage(1)
  }

  return (
    <div className="space-y-8">
      <Breadcrumb items={[{ label: 'Tin giáo dục' }]} />

      {/* Header + Notice */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            Tin giáo dục &amp; Thông báo nhà trường
          </h1>
          <p className="text-sm text-slate-600 mt-1.5">
            Cập nhật kế hoạch học vụ, quy định kiểm tra và hoạt động chuyển đổi số trên EduLMS.
          </p>
        </div>
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-blue-50 border border-blue-200 text-xs text-blue-800">
          <Info className="w-4 h-4 shrink-0" />
          <span>Dữ liệu tin tức minh họa nội bộ</span>
        </div>
      </div>

      {/* Featured Article */}
      {featured && selectedCategory === 'Tất cả' && !searchTerm.trim() && (
        <article className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden grid grid-cols-1 lg:grid-cols-12">
          <CoverImage
            image={featured.coverImage || getNewsCoverImage(featured.slug, featured.category)}
            fallbackAlt={featured.title}
            coverTheme={featured.coverTheme}
            className="lg:col-span-5 aspect-video lg:aspect-auto lg:min-h-[260px]"
            imgClassName="absolute inset-0"
          >
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-slate-900/85 via-slate-900/35 to-slate-900/20"
            />
            <div className="relative z-10 p-6 sm:p-8 h-full flex flex-col justify-between text-white">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-900/55 backdrop-blur-xs text-xs font-semibold w-fit">
                <Newspaper className="w-3.5 h-3.5" />
                Bài viết nổi bật
              </span>
              <div className="mt-8">
                <p className="text-xs uppercase tracking-wider text-blue-100 font-semibold">
                  {featured.category}
                </p>
                <p className="text-sm text-white/90 mt-1">{featured.author}</p>
              </div>
            </div>
          </CoverImage>

          <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between space-y-4">
            <div className="space-y-3">
              <div className="flex flex-wrap items-center gap-4 text-xs text-slate-500">
                <span className="px-2.5 py-1 rounded-lg bg-blue-50 text-blue-700 font-semibold">
                  {featured.category}
                </span>
                <span className="inline-flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5" />
                  {formatDateVi(featured.publishedAt)}
                </span>
                <span className="inline-flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" />
                  {featured.readingMinutes} phút đọc
                </span>
              </div>
              <h2 className="text-xl sm:text-2xl font-bold text-slate-900 leading-snug">
                <Link
                  to={`/tin-giao-duc/${featured.slug}`}
                  className="hover:text-blue-600 transition-colors"
                >
                  {featured.title}
                </Link>
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed line-clamp-3">
                {featured.summary}
              </p>
            </div>
            <div>
              <Link
                to={`/tin-giao-duc/${featured.slug}`}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-600 hover:text-blue-700"
              >
                <span>Đọc bài viết</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </article>
      )}

      {/* Search & Category Filter */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs space-y-4">
        <div className="relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="search"
            value={searchTerm}
            onChange={handleSearchChange}
            placeholder="Tìm kiếm bài viết theo tiêu đề, nội dung..."
            aria-label="Tìm kiếm bài viết tin giáo dục"
            className="w-full pl-10 pr-4 py-2.5 text-sm border border-slate-200 rounded-xl focus:outline-hidden focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          />
        </div>

        <div className="flex flex-wrap gap-2" role="tablist" aria-label="Lọc theo chuyên mục">
          {NEWS_CATEGORIES.map((cat) => {
            const active = selectedCategory === cat
            return (
              <button
                key={cat}
                type="button"
                onClick={() => handleCategoryChange(cat)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-colors ${
                  active
                    ? 'bg-blue-600 text-white shadow-xs'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                {cat}
              </button>
            )
          })}
        </div>
      </div>

      {/* Main Content + Desktop Sidebar */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Articles Grid */}
        <div className="lg:col-span-8 space-y-6">
          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {[1, 2, 3, 4].map((n) => (
                <div
                  key={n}
                  className="bg-white rounded-2xl border border-slate-200 p-5 space-y-3 animate-pulse"
                >
                  <div className="h-32 bg-slate-200 rounded-xl" />
                  <div className="h-4 bg-slate-200 rounded w-1/3" />
                  <div className="h-5 bg-slate-200 rounded w-5/6" />
                  <div className="h-4 bg-slate-200 rounded w-full" />
                </div>
              ))}
            </div>
          ) : articles.length === 0 ? (
            <div className="bg-white rounded-2xl border border-slate-200 p-10 text-center space-y-3">
              <Newspaper className="w-10 h-10 text-slate-300 mx-auto" />
              <p className="text-sm font-semibold text-slate-700">
                Không tìm thấy bài viết phù hợp
              </p>
              <p className="text-xs text-slate-500">
                Vui lòng thử từ khóa khác hoặc chọn chuyên mục &ldquo;Tất cả&rdquo;.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {articles.map((item) => (
                <article
                  key={item.id}
                  className="bg-white rounded-2xl border border-slate-200 shadow-xs hover:shadow-md transition-shadow overflow-hidden flex flex-col justify-between"
                >
                  <div>
                    <Link
                      to={`/tin-giao-duc/${item.slug}`}
                      className="group block relative"
                      aria-label={`Đọc bài ${item.title}`}
                    >
                      <CoverImage
                        image={item.coverImage || getNewsCoverImage(item.slug, item.category)}
                        fallbackAlt={item.title}
                        coverTheme={item.coverTheme}
                        className="aspect-video w-full"
                        imgClassName="group-hover:scale-[1.02] transition-transform duration-300"
                      >
                        <span className="absolute top-3 left-3 z-10 inline-block px-2.5 py-1 rounded-lg bg-slate-900/65 backdrop-blur-xs text-white text-[11px] font-semibold">
                          {item.category}
                        </span>
                      </CoverImage>
                    </Link>

                    <div className="p-5 space-y-2.5">
                      <div className="flex items-center gap-3 text-xs text-slate-500">
                        <span className="inline-flex items-center gap-1">
                          <Calendar className="w-3.5 h-3.5" />
                          {formatDateVi(item.publishedAt)}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <Clock className="w-3.5 h-3.5" />
                          {item.readingMinutes} phút đọc
                        </span>
                      </div>

                      <h3 className="font-bold text-slate-900 text-base leading-snug line-clamp-2">
                        <Link
                          to={`/tin-giao-duc/${item.slug}`}
                          className="hover:text-blue-600 transition-colors"
                        >
                          {item.title}
                        </Link>
                      </h3>

                      <p className="text-xs text-slate-600 leading-relaxed line-clamp-2">
                        {item.summary}
                      </p>
                    </div>
                  </div>

                  <div className="px-5 pb-5">
                    <Link
                      to={`/tin-giao-duc/${item.slug}`}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-600 hover:text-blue-700"
                    >
                      <span>Đọc chi tiết</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          )}

          {hasMore && !loading && (
            <div className="text-center pt-2">
              <button
                type="button"
                onClick={() => setPage((p) => p + 1)}
                className="px-6 py-2.5 rounded-xl bg-white border border-slate-300 hover:border-blue-500 hover:text-blue-600 text-sm font-semibold text-slate-700 shadow-xs transition-colors"
              >
                Xem thêm bài viết
              </button>
            </div>
          )}
        </div>

        {/* Desktop Sidebar */}
        <aside className="lg:col-span-4 space-y-6">
          <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs space-y-4">
            <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-blue-600" />
              <span>Bài xem nhiều</span>
            </h3>
            <ul className="space-y-3 divide-y divide-slate-100">
              {mostViewed.map((item) => (
                <li key={item.id} className="pt-3 first:pt-0">
                  <Link
                    to={`/tin-giao-duc/${item.slug}`}
                    className="block group space-y-1"
                  >
                    <p className="text-xs font-semibold text-slate-800 group-hover:text-blue-600 line-clamp-2 transition-colors">
                      {item.title}
                    </p>
                    <span className="text-[11px] text-slate-500">
                      {formatDateVi(item.publishedAt)} • {item.views} lượt xem
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs space-y-3">
            <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
              <FolderOpen className="w-4 h-4 text-blue-600" />
              <span>Chuyên mục</span>
            </h3>
            <ul className="space-y-1.5 text-xs">
              {NEWS_CATEGORIES.filter((c) => c !== 'Tất cả').map((cat) => (
                <li key={cat}>
                  <button
                    type="button"
                    onClick={() => handleCategoryChange(cat)}
                    className={`w-full text-left px-3 py-2 rounded-lg transition-colors flex items-center justify-between ${
                      selectedCategory === cat
                        ? 'bg-blue-50 text-blue-700 font-semibold'
                        : 'text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    <span>{cat}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </div>
    </div>
  )
}

export default NewsPage
