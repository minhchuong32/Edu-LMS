import { useState, useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import {
  Calendar,
  Clock,
  User,
  ArrowLeft,
  Share2,
  Check,
  ArrowRight,
  Info,
} from 'lucide-react'
import Breadcrumb from '@/components/common/Breadcrumb'
import newsApi from '@/api/newsApi'

const COVER_STYLES = {
  blue: 'from-blue-600 to-indigo-700',
  indigo: 'from-indigo-600 to-slate-800',
  sky: 'from-sky-500 to-blue-700',
  emerald: 'from-emerald-600 to-teal-700',
  amber: 'from-amber-500 to-orange-600',
  slate: 'from-slate-700 to-slate-900',
}

const formatDateVi = (dateStr) => {
  const d = new Date(dateStr)
  if (Number.isNaN(d.getTime())) return dateStr
  return d.toLocaleDateString('vi-VN', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  })
}

export const NewsDetailPage = () => {
  const { slug } = useParams()
  const [article, setArticle] = useState(null)
  const [related, setRelated] = useState([])
  const [loading, setLoading] = useState(true)
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    let active = true
    const load = async () => {
      setLoading(true)
      const res = await newsApi.getNewsBySlug(slug)
      if (active) {
        setArticle(res.article)
        setRelated(res.related)
        setLoading(false)
        if (res.article) {
          document.title = `${res.article.title} – EduLMS`
          const metaDesc = document.querySelector('meta[name="description"]')
          if (metaDesc) {
            metaDesc.setAttribute('content', res.article.summary)
          }
        }
      }
    }
    load()
    return () => {
      active = false
    }
  }, [slug])

  const handleShare = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      setCopied(false)
    }
  }

  if (loading) {
    return (
      <div className="max-w-4xl mx-auto space-y-6 animate-pulse">
        <div className="h-4 bg-slate-200 rounded w-1/3" />
        <div className="h-10 bg-slate-200 rounded w-3/4" />
        <div className="h-56 bg-slate-200 rounded-2xl" />
        <div className="space-y-3">
          <div className="h-4 bg-slate-200 rounded w-full" />
          <div className="h-4 bg-slate-200 rounded w-5/6" />
        </div>
      </div>
    )
  }

  if (!article) {
    return (
      <div className="max-w-2xl mx-auto bg-white rounded-2xl border border-slate-200 p-10 text-center space-y-4">
        <h1 className="text-xl font-bold text-slate-900">Không tìm thấy bài viết</h1>
        <p className="text-sm text-slate-600">
          Bài viết bạn đang tìm kiếm có thể đã được gỡ bỏ hoặc đường dẫn không chính xác.
        </p>
        <Link
          to="/tin-giao-duc"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Quay lại Tin giáo dục</span>
        </Link>
      </div>
    )
  }

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <Breadcrumb
        items={[
          { label: 'Tin giáo dục', to: '/tin-giao-duc' },
          { label: article.title },
        ]}
      />

      <article className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
        {/* Cover Banner */}
        <div
          className={`bg-gradient-to-br ${
            COVER_STYLES[article.coverTheme] || COVER_STYLES.blue
          } p-8 sm:p-10 text-white space-y-4`}
        >
          <span className="inline-block px-3 py-1 rounded-full bg-white/20 text-xs font-semibold">
            {article.category}
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold leading-snug">
            {article.title}
          </h1>
          <div className="flex flex-wrap items-center gap-4 text-xs text-blue-100">
            <span className="inline-flex items-center gap-1.5">
              <User className="w-3.5 h-3.5" />
              {article.author}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5" />
              {formatDateVi(article.publishedAt)}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5" />
              {article.readingMinutes} phút đọc
            </span>
          </div>
        </div>

        {/* Body */}
        <div className="p-6 sm:p-10 space-y-6">
          <div className="flex items-start gap-2.5 p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-600">
            <Info className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
            <span>
              Nội dung bài viết minh họa phục vụ cổng thông tin công khai EduLMS.
            </span>
          </div>

          <p className="text-base font-medium text-slate-800 leading-relaxed">
            {article.summary}
          </p>

          <div className="space-y-4 text-sm text-slate-700 leading-relaxed">
            {article.blocks.map((block, index) => {
              if (block.type === 'heading') {
                return (
                  <h2
                    key={index}
                    className="text-lg font-bold text-slate-900 pt-2"
                  >
                    {block.text}
                  </h2>
                )
              }
              if (block.type === 'list') {
                return (
                  <ul
                    key={index}
                    className="list-disc pl-5 space-y-2 text-slate-700"
                  >
                    {block.items.map((li, i) => (
                      <li key={i}>{li}</li>
                    ))}
                  </ul>
                )
              }
              if (block.type === 'quote') {
                return (
                  <blockquote
                    key={index}
                    className="border-l-4 border-blue-600 bg-blue-50/70 px-4 py-3 rounded-r-xl text-slate-800 italic"
                  >
                    {block.text}
                  </blockquote>
                )
              }
              return <p key={index}>{block.text}</p>
            })}
          </div>

          {/* Actions */}
          <div className="pt-6 border-t border-slate-200 flex flex-wrap items-center justify-between gap-4">
            <Link
              to="/tin-giao-duc"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-slate-300 hover:border-blue-500 text-xs font-semibold text-slate-700 hover:text-blue-600 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Quay lại Tin giáo dục</span>
            </Link>

            <button
              type="button"
              onClick={handleShare}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-100 hover:bg-blue-50 text-xs font-semibold text-slate-700 hover:text-blue-700 transition-colors"
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4 text-emerald-600" />
                  <span>Đã sao chép liên kết</span>
                </>
              ) : (
                <>
                  <Share2 className="w-4 h-4" />
                  <span>Chia sẻ bài viết</span>
                </>
              )}
            </button>
          </div>
        </div>
      </article>

      {/* Related Articles */}
      {related.length > 0 && (
        <section className="space-y-4">
          <h2 className="text-lg font-bold text-slate-900">Bài viết liên quan</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            {related.map((item) => (
              <Link
                key={item.id}
                to={`/tin-giao-duc/${item.slug}`}
                className="bg-white rounded-2xl border border-slate-200 p-5 hover:shadow-md transition-shadow flex flex-col justify-between space-y-3"
              >
                <div className="space-y-2">
                  <span className="text-[11px] font-semibold text-blue-600">
                    {item.category}
                  </span>
                  <h3 className="text-sm font-bold text-slate-900 line-clamp-2">
                    {item.title}
                  </h3>
                </div>
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-blue-600">
                  <span>Đọc tiếp</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  )
}

export default NewsDetailPage

