import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import {
  ShieldCheck,
  Users,
  Award,
  ArrowRight,
  Calendar,
  BookOpen,
  FileCheck2,
  Bell,
  Lock,
  Clock,
  CheckCircle2,
  Building2,
  GraduationCap,
  UserCheck,
  Mail,
  Phone,
  LogIn,
} from 'lucide-react'
import newsApi from '@/api/newsApi'
import siteConfig from '@/config/siteConfig'
import { HOME_HERO_IMAGE, getNewsCoverImage } from '@/data/images'
import CoverImage from '@/components/common/CoverImage'

const HIGHLIGHTS = [
  {
    icon: Lock,
    title: 'Tài khoản do nhà trường cấp',
    desc: 'Quản trị viên cấp phát và phân quyền tập trung, không mở đăng ký tự do.',
  },
  {
    icon: ShieldCheck,
    title: 'Phân quyền RBAC chặt chẽ',
    desc: 'Tách biệt không gian làm việc theo 4 vai trò: Admin, Giáo viên, Học sinh, Phụ huynh.',
  },
  {
    icon: Clock,
    title: 'Theo dõi điểm theo thời gian thực',
    desc: 'Điểm thành phần và điểm trung bình môn cập nhật ngay khi giáo viên lưu sổ điểm.',
  },
  {
    icon: Bell,
    title: 'Thông báo & kết nối đồng bộ',
    desc: 'Tự động thông báo bài tập mới, kết quả chấm bài và gửi email tới phụ huynh.',
  },
]

const CORE_FEATURES = [
  {
    icon: Award,
    title: 'Sổ điểm hệ số',
    desc: 'Nhập điểm thường xuyên (hệ số 1), giữa kỳ (hệ số 2), cuối kỳ (hệ số 3) và tự động tính trung bình môn.',
    color: 'bg-blue-50 text-blue-600',
    to: '/huong-dan#so-diem',
  },
  {
    icon: Calendar,
    title: 'Thời khóa biểu',
    desc: 'Quản lý lịch dạy và lịch học theo tuần, đồng bộ trực tiếp giữa nhà trường, giáo viên và học sinh.',
    color: 'bg-indigo-50 text-indigo-600',
    to: '/huong-dan#thoi-khoa-bieu',
  },
  {
    icon: Building2,
    title: 'Quản lý lớp & phân công',
    desc: 'Thiết lập khối lớp 10–12, môn học, giáo viên chủ nhiệm và phân công giảng dạy theo học kỳ.',
    color: 'bg-sky-50 text-sky-600',
    to: '/huong-dan#quan-ly-lop',
  },
  {
    icon: BookOpen,
    title: 'Bài giảng & bài tập',
    desc: 'Đăng tải tài liệu PDF, slide, video bài giảng; giao bài tập, thu bài và chấm điểm trực tuyến.',
    color: 'bg-emerald-50 text-emerald-600',
    to: '/huong-dan#bai-giang-bai-tap',
  },
  {
    icon: FileCheck2,
    title: 'Kiểm tra trực tuyến',
    desc: 'Xây dựng ngân hàng câu hỏi, tạo đề kiểm tra có giới hạn thời gian và chấm điểm tự động.',
    color: 'bg-amber-50 text-amber-600',
    to: '/huong-dan#kiem-tra',
  },
  {
    icon: Users,
    title: 'Thông báo & cổng phụ huynh',
    desc: 'Phụ huynh theo dõi bảng điểm, GPA và thông báo học tập của con em ở chế độ chỉ đọc an toàn.',
    color: 'bg-violet-50 text-violet-600',
    to: '/huong-dan?role=parent',
  },
]

const ROLE_CARDS = [
  {
    role: 'admin',
    title: 'Quản trị viên (Admin)',
    icon: ShieldCheck,
    accent: 'border-t-blue-600',
    bullets: [
      'Thiết lập khối, lớp học, môn học và phân công giảng dạy.',
      'Import danh sách tài khoản hàng loạt bằng tệp Excel.',
      'Liên kết tài khoản Phụ huynh với hồ sơ Học sinh.',
    ],
  },
  {
    role: 'teacher',
    title: 'Giáo viên',
    icon: GraduationCap,
    accent: 'border-t-indigo-600',
    bullets: [
      'Đăng tải bài giảng PDF, slide, video và quản lý bài tập.',
      'Chấm bài nộp trực tuyến, gửi nhận xét và nhập sổ điểm hệ số.',
      'Theo dõi thống kê học tập theo từng lớp phụ trách.',
    ],
  },
  {
    role: 'student',
    title: 'Học sinh',
    icon: BookOpen,
    accent: 'border-t-emerald-600',
    bullets: [
      'Xem thời khóa biểu, bài giảng và tài liệu đúng lớp đang học.',
      'Nộp bài tập trực tuyến (tự động ghi nhận đúng/trễ hạn).',
      'Làm bài kiểm tra và tra cứu điểm thành phần, điểm trung bình.',
    ],
  },
  {
    role: 'parent',
    title: 'Phụ huynh',
    icon: UserCheck,
    accent: 'border-t-violet-600',
    bullets: [
      'Theo dõi bảng điểm và GPA của một hoặc nhiều con.',
      'Xem thông báo học tập mới nhất từ giáo viên và nhà trường.',
      'Nhận email cảnh báo học lực khi điểm số dưới ngưỡng quy định.',
    ],
  },
]

const ONBOARDING_STEPS = [
  {
    step: '01',
    title: 'Nhận tài khoản từ nhà trường',
    desc: 'Quản trị viên tạo tài khoản và cấp mã định danh cùng thông tin đăng nhập ban đầu.',
  },
  {
    step: '02',
    title: 'Đăng nhập & đổi mật khẩu',
    desc: 'Truy cập trang Đăng nhập, kích hoạt hoặc đổi mật khẩu cá nhân để bảo vệ tài khoản.',
  },
  {
    step: '03',
    title: 'Bắt đầu sử dụng',
    desc: 'Vào không gian làm việc riêng theo vai trò để giảng dạy, học tập hoặc theo dõi kết quả.',
  },
]

const formatDateVi = (dateStr) => {
  const d = new Date(dateStr)
  if (Number.isNaN(d.getTime())) return dateStr
  return d.toLocaleDateString('vi-VN', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  })
}

export const HomePage = () => {
  const [latestNews, setLatestNews] = useState([])
  const [heroImageError, setHeroImageError] = useState(false)

  useEffect(() => {
    document.title = siteConfig.fullName
    let active = true
    newsApi.getNewsList({ limit: 3 }).then((res) => {
      if (active) setLatestNews(res.items || [])
    })
    return () => {
      active = false
    }
  }, [])

  return (
    <div className="space-y-16 py-2">
      {/* 1. Hero + Dashboard Mockup */}
      <section className="relative overflow-hidden rounded-2xl sm:rounded-3xl bg-gradient-to-br from-slate-900 via-blue-950 to-indigo-950 text-white p-6 sm:p-10 lg:p-14 shadow-xl">
        {!heroImageError && (
          <img
            src={HOME_HERO_IMAGE.src}
            srcSet={HOME_HERO_IMAGE.srcSet}
            sizes={HOME_HERO_IMAGE.sizes}
            width={HOME_HERO_IMAGE.width}
            height={HOME_HERO_IMAGE.height}
            alt={HOME_HERO_IMAGE.alt}
            fetchPriority="high"
            decoding="async"
            onError={() => setHeroImageError(true)}
            className="absolute inset-0 w-full h-full object-cover"
          />
        )}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-br from-slate-900/80 via-blue-950/70 to-indigo-950/65"
        />
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-6">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-500/20 border border-blue-400/30 text-blue-200 text-xs font-semibold">
              <GraduationCap className="w-4 h-4" />
              Nền tảng Quản lý Học tập THPT
            </span>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight">
              Số hóa quản trị &amp; học tập cho trường THPT
            </h1>

            <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-2xl">
              EduLMS kết nối đồng bộ Quản trị viên, Giáo viên, Học sinh và Phụ huynh trên một hệ thống thống nhất: quản lý lớp học, bài giảng, bài tập, kiểm tra trực tuyến và sổ điểm điện tử.
            </p>

            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <Link
                to="/login"
                className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-500 text-white font-semibold text-sm rounded-xl shadow-lg transition-all"
              >
                <LogIn className="w-4 h-4" />
                <span>Đăng nhập</span>
              </Link>
              <Link
                to="/huong-dan"
                className="inline-flex items-center gap-2 px-6 py-3 bg-white/10 hover:bg-white/20 border border-white/20 text-white font-semibold text-sm rounded-xl transition-all"
              >
                <span>Xem hướng dẫn</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

         
        </div>
      </section>

      {/* 2. Dải điểm nổi bật */}
      <section aria-label="Điểm nổi bật của hệ thống" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {HIGHLIGHTS.map((item) => {
          const Icon = item.icon
          return (
            <div
              key={item.title}
              className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-2.5"
            >
              <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
                <Icon className="w-5 h-5" />
              </div>
              <h2 className="font-bold text-slate-900 text-sm">{item.title}</h2>
              <p className="text-xs text-slate-600 leading-relaxed">{item.desc}</p>
            </div>
          )
        })}
      </section>

      {/* 3. Tính năng chính (6 mục) */}
      <section className="space-y-8">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            Tính năng chính của hệ thống
          </h2>
          <p className="text-sm text-slate-600">
            Đáp ứng đầy đủ nghiệp vụ quản lý học vụ, giảng dạy và theo dõi kết quả học tập bậc THPT.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {CORE_FEATURES.map((feat) => {
            const Icon = feat.icon
            return (
              <Link
                key={feat.title}
                to={feat.to}
                className="group bg-white p-6 rounded-2xl border border-slate-200 shadow-xs hover:shadow-md hover:border-blue-300 transition-all space-y-3"
              >
                <div className={`w-11 h-11 rounded-xl flex items-center justify-center ${feat.color}`}>
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="font-bold text-slate-900 text-base group-hover:text-blue-600 transition-colors">
                  {feat.title}
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">{feat.desc}</p>
              </Link>
            )
          })}
        </div>
      </section>

      {/* 4. Dành cho từng vai trò */}
      <section className="space-y-8">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            Dành cho từng vai trò
          </h2>
          <p className="text-sm text-slate-600">
            Mỗi nhóm người dùng có giao diện và quyền hạn chuyên biệt theo đúng nghiệp vụ nhà trường.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {ROLE_CARDS.map((card) => {
            const Icon = card.icon
            return (
              <div
                key={card.role}
                className={`bg-white rounded-2xl border border-slate-200 border-t-4 ${card.accent} p-6 shadow-xs flex flex-col justify-between space-y-5`}
              >
                <div className="space-y-4">
                  <div className="flex items-center gap-2.5">
                    <Icon className="w-5 h-5 text-slate-700" />
                    <h3 className="font-bold text-slate-900 text-base">{card.title}</h3>
                  </div>
                  <ul className="space-y-2.5 text-xs text-slate-600">
                    {card.bullets.map((b, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-blue-600 shrink-0 mt-0.5" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  to={`/huong-dan?role=${card.role}`}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-600 hover:text-blue-700"
                >
                  <span>Xem hướng dẫn</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            )
          })}
        </div>
      </section>

      {/* 5. Tin giáo dục mới nhất */}
      <section className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div>
            <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight">
              Tin giáo dục mới nhất
            </h2>
            <p className="text-xs text-slate-500 mt-1">
              Thông báo và bài viết hướng dẫn mới cập nhật (dữ liệu minh họa).
            </p>
          </div>
          <Link
            to="/tin-giao-duc"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-600 hover:text-blue-700"
          >
            <span>Xem tất cả</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {latestNews.map((item) => {
            const cover = item.coverImage || getNewsCoverImage(item.slug, item.category)
            return (
              <Link
                key={item.id}
                to={`/tin-giao-duc/${item.slug}`}
                className="group bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs hover:shadow-md transition-shadow flex flex-col justify-between"
              >
                <div>
                  <CoverImage
                    image={cover}
                    fallbackAlt={item.title}
                    coverTheme={item.coverTheme}
                    className="aspect-video w-full"
                    imgClassName="group-hover:scale-[1.02] transition-transform duration-300"
                  />
                  <div className="p-6 pb-4 space-y-2.5">
                    <div className="flex items-center justify-between text-xs">
                      <span className="px-2.5 py-0.5 rounded-lg bg-blue-50 text-blue-700 font-semibold">
                        {item.category}
                      </span>
                      <span className="text-slate-500">{formatDateVi(item.publishedAt)}</span>
                    </div>
                    <h3 className="font-bold text-slate-900 text-base leading-snug line-clamp-2 group-hover:text-blue-600 transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-xs text-slate-600 line-clamp-2">{item.summary}</p>
                  </div>
                </div>
                <span className="px-6 pb-6 inline-flex items-center gap-1 text-xs font-semibold text-blue-600">
                  <span>Đọc chi tiết</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </Link>
            )
          })}
        </div>
      </section>

      {/* 6. Quy trình bắt đầu 3 bước */}
      <section className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-10 shadow-xs space-y-8">
        <div className="text-center max-w-xl mx-auto space-y-2">
          <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight">
            Quy trình bắt đầu sử dụng
          </h2>
          <p className="text-xs text-slate-600">
            Hệ thống áp dụng tài khoản nội bộ do nhà trường cấp phát tập trung.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {ONBOARDING_STEPS.map((item) => (
            <div
              key={item.step}
              className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-2.5"
            >
              <span className="inline-block px-2.5 py-1 rounded-lg bg-blue-600 text-white text-xs font-bold">
                Bước {item.step}
              </span>
              <h3 className="font-bold text-slate-900 text-base">{item.title}</h3>
              <p className="text-xs text-slate-600 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 7. CTA cuối trang + Liên hệ hỗ trợ */}
      <section className="rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-700 text-white p-6 sm:p-10 shadow-lg flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="space-y-2 max-w-xl">
          <h2 className="text-xl sm:text-2xl font-extrabold">
            Sẵn sàng truy cập không gian học tập EduLMS?
          </h2>
          <p className="text-sm text-blue-100">
            Đăng nhập bằng tài khoản được nhà trường cấp hoặc liên hệ bộ phận kỹ thuật nếu cần hỗ trợ.
          </p>
          <div className="flex flex-wrap items-center gap-4 pt-2 text-xs text-blue-100">
            <a
              href={`mailto:${siteConfig.email}`}
              className="inline-flex items-center gap-1.5 hover:text-white"
            >
              <Mail className="w-3.5 h-3.5" />
              <span>{siteConfig.email}</span>
            </a>
            <a
              href={siteConfig.hotlineHref}
              className="inline-flex items-center gap-1.5 hover:text-white"
            >
              <Phone className="w-3.5 h-3.5" />
              <span>{siteConfig.hotline}</span>
            </a>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <Link
            to="/login"
            className="inline-flex items-center gap-2 px-6 py-3 bg-white text-blue-700 hover:bg-blue-50 font-bold text-sm rounded-xl shadow-sm transition-colors"
          >
            <LogIn className="w-4 h-4" />
            <span>Đăng nhập ngay</span>
          </Link>
          <Link
            to="/huong-dan"
            className="inline-flex items-center gap-2 px-5 py-3 bg-blue-500/30 hover:bg-blue-500/40 border border-white/25 text-white font-semibold text-sm rounded-xl transition-colors"
          >
            <span>Xem hướng dẫn</span>
          </Link>
        </div>
      </section>
    </div>
  )
}

export default HomePage
