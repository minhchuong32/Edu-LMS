import { Link } from 'react-router-dom'
import {
  GraduationCap,
  MapPin,
  Mail,
  Phone,
  Clock,
  ArrowUp,
  MessageCircle,
} from 'lucide-react'
import siteConfig from '@/config/siteConfig'

export const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const { facebook, youtube, zalo } = siteConfig.socials || {}

  return (
    <footer className="relative bg-slate-900 text-slate-300 text-sm mt-auto border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-10 mb-10">
          {/* Cột 1: Thương hiệu */}
          <div className="space-y-4">
            <Link
              to="/"
              className="inline-flex items-center gap-2.5 text-white font-bold text-lg tracking-tight focus:outline-hidden focus-visible:ring-2 focus-visible:ring-blue-400 rounded-lg"
            >
              <div className="bg-blue-600 text-white p-2 rounded-xl shadow-xs">
                <GraduationCap className="w-5 h-5" />
              </div>
              <span>{siteConfig.name}</span>
            </Link>
            <p className="text-xs text-slate-300 leading-relaxed line-clamp-2">
              {siteConfig.description}
            </p>
            {(facebook || youtube || zalo) && (
              <div className="flex items-center gap-2.5 pt-1">
                {facebook && (
                  <a
                    href={facebook}
                    target="_blank"
                    rel="noreferrer noopener"
                    aria-label="Facebook EduLMS"
                    className="w-8 h-8 rounded-lg bg-slate-800 hover:bg-blue-600 text-slate-200 hover:text-white flex items-center justify-center transition-colors"
                  >
                    <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M13.5 22v-8h2.7l.4-3h-3.1V9.1c0-.9.3-1.5 1.5-1.5h1.7V5c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3V11H7.5v3H10v8h3.5z" />
                    </svg>
                  </a>
                )}
                {youtube && (
                  <a
                    href={youtube}
                    target="_blank"
                    rel="noreferrer noopener"
                    aria-label="YouTube EduLMS"
                    className="w-8 h-8 rounded-lg bg-slate-800 hover:bg-red-600 text-slate-200 hover:text-white flex items-center justify-center transition-colors"
                  >
                    <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M21.6 7.2a2.7 2.7 0 0 0-1.9-1.9C18 4.8 12 4.8 12 4.8s-6 0-7.7.5a2.7 2.7 0 0 0-1.9 1.9C2 8.9 2 12 2 12s0 3.1.4 4.8a2.7 2.7 0 0 0 1.9 1.9c1.7.5 7.7.5 7.7.5s6 0 7.7-.5a2.7 2.7 0 0 0 1.9-1.9c.4-1.7.4-4.8.4-4.8s0-3.1-.4-4.8zM10 15V9l5.2 3L10 15z" />
                    </svg>
                  </a>
                )}
                {zalo && (
                  <a
                    href={zalo}
                    target="_blank"
                    rel="noreferrer noopener"
                    aria-label="Zalo EduLMS"
                    className="w-8 h-8 rounded-lg bg-slate-800 hover:bg-sky-500 text-slate-200 hover:text-white flex items-center justify-center transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" />
                  </a>
                )}
              </div>
            )}
          </div>

          {/* Cột 2: Tính năng chính (không có điểm danh) */}
          <div>
            <h4 className="text-white font-semibold text-xs uppercase tracking-wider mb-4">
              Tính năng chính
            </h4>
            <ul className="space-y-2.5 text-xs">
              <li>
                <Link
                  to="/huong-dan#so-diem"
                  className="hover:text-white hover:underline underline-offset-4 transition-colors"
                >
                  Sổ điểm điện tử
                </Link>
              </li>
              <li>
                <Link
                  to="/huong-dan#thoi-khoa-bieu"
                  className="hover:text-white hover:underline underline-offset-4 transition-colors"
                >
                  Thời khóa biểu
                </Link>
              </li>
              <li>
                <Link
                  to="/huong-dan#quan-ly-lop"
                  className="hover:text-white hover:underline underline-offset-4 transition-colors"
                >
                  Quản lý lớp học &amp; GVCN
                </Link>
              </li>
              <li>
                <Link
                  to="/huong-dan#bai-giang-bai-tap"
                  className="hover:text-white hover:underline underline-offset-4 transition-colors"
                >
                  Bài giảng &amp; Nộp bài tập
                </Link>
              </li>
              <li>
                <Link
                  to="/huong-dan#kiem-tra"
                  className="hover:text-white hover:underline underline-offset-4 transition-colors"
                >
                  Kiểm tra trực tuyến
                </Link>
              </li>
            </ul>
          </div>

          {/* Cột 3: Cổng người dùng */}
          <div>
            <h4 className="text-white font-semibold text-xs uppercase tracking-wider mb-4">
              Cổng người dùng
            </h4>
            <ul className="space-y-2.5 text-xs">
              <li>
                <Link
                  to="/huong-dan?role=admin"
                  className="hover:text-white hover:underline underline-offset-4 transition-colors"
                >
                  Quản trị viên (Admin)
                </Link>
              </li>
              <li>
                <Link
                  to="/huong-dan?role=teacher"
                  className="hover:text-white hover:underline underline-offset-4 transition-colors"
                >
                  Giáo viên
                </Link>
              </li>
              <li>
                <Link
                  to="/huong-dan?role=student"
                  className="hover:text-white hover:underline underline-offset-4 transition-colors"
                >
                  Học sinh
                </Link>
              </li>
              <li>
                <Link
                  to="/huong-dan?role=parent"
                  className="hover:text-white hover:underline underline-offset-4 transition-colors"
                >
                  Phụ huynh
                </Link>
              </li>
            </ul>
          </div>

          {/* Cột 4: Liên kết nhanh */}
          <div>
            <h4 className="text-white font-semibold text-xs uppercase tracking-wider mb-4">
              Liên kết nhanh
            </h4>
            <ul className="space-y-2.5 text-xs">
              <li>
                <Link
                  to="/"
                  className="hover:text-white hover:underline underline-offset-4 transition-colors"
                >
                  Trang chủ
                </Link>
              </li>
              <li>
                <Link
                  to="/tin-giao-duc"
                  className="hover:text-white hover:underline underline-offset-4 transition-colors"
                >
                  Tin giáo dục
                </Link>
              </li>
              <li>
                <Link
                  to="/huong-dan"
                  className="hover:text-white hover:underline underline-offset-4 transition-colors"
                >
                  Hướng dẫn sử dụng
                </Link>
              </li>
              <li>
                <Link
                  to="/huong-dan#faq"
                  className="hover:text-white hover:underline underline-offset-4 transition-colors"
                >
                  Câu hỏi thường gặp
                </Link>
              </li>
              <li>
                <Link
                  to="/login"
                  className="hover:text-white hover:underline underline-offset-4 transition-colors"
                >
                  Đăng nhập
                </Link>
              </li>
            </ul>
          </div>

          {/* Cột 5: Liên hệ & hỗ trợ */}
          <div>
            <h4 className="text-white font-semibold text-xs uppercase tracking-wider mb-4">
              Liên hệ &amp; Hỗ trợ
            </h4>
            <ul className="space-y-3 text-xs leading-relaxed">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
                <span>{siteConfig.address}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-blue-400 shrink-0" />
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="text-blue-300 hover:text-white hover:underline transition-colors"
                >
                  {siteConfig.email}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-blue-400 shrink-0" />
                <a
                  href={siteConfig.hotlineHref}
                  className="hover:text-white hover:underline transition-colors"
                >
                  {siteConfig.hotline}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
                <span>{siteConfig.workingHours}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Dải dưới cùng */}
        <div className="border-t border-slate-800 pt-6 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <div className="flex flex-wrap items-center justify-center md:justify-start gap-x-4 gap-y-2">
            <p className="text-slate-300">
              © {siteConfig.copyrightYear} {siteConfig.name} Platform
            </p>
            <span aria-hidden="true" className="hidden sm:inline text-slate-700">
              |
            </span>
            <Link
              to="/chinh-sach-bao-mat"
              className="hover:text-white hover:underline underline-offset-4 transition-colors"
            >
              Chính sách bảo mật
            </Link>
            <Link
              to="/dieu-khoan-su-dung"
              className="hover:text-white hover:underline underline-offset-4 transition-colors"
            >
              Điều khoản sử dụng
            </Link>
          </div>

          <div className="flex items-center gap-4">
            <span className="text-slate-300">Phát triển phục vụ ngành giáo dục</span>
            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Lên đầu trang"
              title="Lên đầu trang"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-blue-600 text-slate-200 hover:text-white transition-colors focus:outline-hidden focus-visible:ring-2 focus-visible:ring-blue-400"
            >
              <ArrowUp className="w-3.5 h-3.5" />
              <span>Lên đầu trang</span>
            </button>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
