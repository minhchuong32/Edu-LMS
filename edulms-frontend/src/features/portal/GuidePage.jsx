import { useState, useEffect, useMemo } from 'react'
import { useSearchParams, Link } from 'react-router-dom'
import {
  Search,
  BookOpen,
  ShieldCheck,
  GraduationCap,
  UserCheck,
  ChevronDown,
  Lightbulb,
  Image as ImageIcon,
  Mail,
  Phone,
  Clock,
  KeyRound,
  HelpCircle,
} from 'lucide-react'
import Breadcrumb from '@/components/common/Breadcrumb'
import siteConfig from '@/config/siteConfig'

const ROLE_TABS = [
  { id: 'admin', label: 'Quản trị viên', icon: ShieldCheck },
  { id: 'teacher', label: 'Giáo viên', icon: GraduationCap },
  { id: 'student', label: 'Học sinh', icon: BookOpen },
  { id: 'parent', label: 'Phụ huynh', icon: UserCheck },
]

const ROLE_GUIDES = {
  admin: [
    {
      id: 'quan-ly-lop',
      title: 'Thiết lập cơ cấu Khối – Lớp – Môn học & Phân công giảng dạy',
      steps: [
        'Đăng nhập bằng tài khoản Quản trị viên và vào mục Cơ cấu học vụ.',
        'Tạo hoặc kiểm tra danh sách Khối (10, 11, 12), Lớp học (kèm GVCN) và Môn học.',
        'Vào phần Phân công giảng dạy để gán Giáo viên phụ trách từng Lớp – Môn theo học kỳ.',
      ],
      tip: 'Nên hoàn tất phân công giảng dạy trước khi thiết lập Thời khóa biểu và mở Sổ điểm.',
      screenshotLabel: 'Màn hình Cơ cấu học vụ & Phân công giảng dạy',
    },
    {
      id: 'tao-tai-khoan',
      title: 'Import tài khoản hàng loạt bằng Excel & Liên kết Phụ huynh',
      steps: [
        'Vào mục Import tài khoản, tải tệp Excel mẫu (.xlsx) theo từng vai trò.',
        'Điền thông tin họ tên, email, mã định danh (userCode) và mã lớp/mã học sinh liên kết.',
        'Tải tệp lên hệ thống để tạo đồng loạt tài khoản Giáo viên, Học sinh và Phụ huynh.',
      ],
      tip: 'Hệ thống sử dụng tài khoản đóng do Admin cấp, đảm bảo kiểm tra đúng mã định danh trước khi import.',
      screenshotLabel: 'Màn hình Import người dùng từ Excel',
    },
    {
      id: 'thoi-khoa-bieu',
      title: 'Quản lý Thời khóa biểu tuần cho toàn trường',
      steps: [
        'Truy cập mục Thời khóa biểu và chọn lớp học cần sắp xếp.',
        'Thêm tiết học theo thứ, ca/tiết và phân công giảng dạy tương ứng.',
        'Lưu lịch học để đồng bộ ngay sang tài khoản Giáo viên và Học sinh.',
      ],
      tip: 'Hệ thống kiểm tra trùng tiết của giáo viên và lớp học để tránh xung đột lịch.',
      screenshotLabel: 'Màn hình Thời khóa biểu tuần',
    },
  ],
  teacher: [
    {
      id: 'bai-giang-bai-tap',
      title: 'Đăng nội dung bài giảng (PDF, Slide, Video) & Giao bài tập',
      steps: [
        'Chọn lớp – môn được phân công trong mục Quản lý bài giảng hoặc Bài tập.',
        'Nhấn Thêm mới, nhập tiêu đề, mô tả và tải tệp tài liệu/video hoặc gắn link YouTube.',
        'Đối với bài tập, thiết lập hạn nộp (dueDate) và trạng thái Mở nhận bài trước khi lưu.',
      ],
      tip: 'Khi tạo bài tập mới ở trạng thái công khai, hệ thống tự động gửi thông báo tới học sinh trong lớp.',
      screenshotLabel: 'Màn hình Đăng bài giảng và Giao bài tập',
    },
    {
      id: 'cham-diem-bai-nop',
      title: 'Chấm điểm và nhận xét bài nộp của Học sinh',
      steps: [
        'Mở bài tập cần chấm và chọn Xem danh sách bài nộp.',
        'Xem tệp bài làm của từng học sinh (hệ thống hiển thị rõ nhãn Đúng hạn hoặc Trễ hạn).',
        'Nhập điểm (thang 0–10), ghi nhận xét và nhấn Lưu để gửi thông báo kết quả cho học sinh.',
      ],
      tip: 'Giáo viên có thể khóa nhận bài bất kỳ lúc nào để ngừng nhận bài nộp mới.',
      screenshotLabel: 'Màn hình Chấm bài nộp học sinh',
    },
    {
      id: 'so-diem',
      title: 'Nhập và quản lý Sổ điểm điện tử theo hệ số',
      steps: [
        'Vào mục Sổ điểm, chọn Lớp – Môn – Học kỳ cần nhập điểm.',
        'Nhập hoặc chỉnh sửa các đầu điểm Thường xuyên (hệ số 1), Giữa kỳ (hệ số 2), Cuối kỳ (hệ số 3).',
        'Nhấn Lưu bảng điểm để cập nhật dữ liệu và tính điểm trung bình môn tự động.',
      ],
      tip: 'Khi lưu điểm thành công, hệ thống tự động tạo thông báo cho học sinh và gửi email cảnh báo cho phụ huynh nếu điểm dưới ngưỡng.',
      screenshotLabel: 'Màn hình Sổ điểm điện tử theo hệ số',
    },
    {
      id: 'kiem-tra',
      title: 'Tạo Ngân hàng câu hỏi & Đề kiểm tra trực tuyến',
      steps: [
        'Vào mục Ngân hàng câu hỏi & Đề thi để thêm câu hỏi trắc nghiệm theo môn học.',
        'Tạo đề kiểm tra mới, chọn câu hỏi từ ngân hàng và cấu hình thời gian làm bài.',
        'Công bố đề thi để học sinh trong lớp tham gia làm bài đúng lịch.',
      ],
      tip: 'Nên kiểm tra lại đáp án đúng và điểm từng câu trước khi mở đề kiểm tra.',
      screenshotLabel: 'Màn hình Ngân hàng câu hỏi & Đề thi',
    },
  ],
  student: [
    {
      id: 'xem-bai-giang',
      title: 'Xem bài giảng và tải tài liệu học tập',
      steps: [
        'Đăng nhập và chọn mục Bài học trên thanh điều hướng.',
        'Chọn môn học thuộc lớp của mình để xem danh sách bài giảng đã công khai.',
        'Nhấn vào từng bài để đọc tài liệu PDF, xem slide hoặc phát video bài giảng.',
      ],
      tip: 'Học sinh chỉ xem được bài giảng thuộc lớp học mà mình đang theo học.',
      screenshotLabel: 'Màn hình Xem bài giảng của Học sinh',
    },
    {
      id: 'nop-bai-tap',
      title: 'Nộp bài tập và theo dõi kết quả chấm điểm',
      steps: [
        'Vào mục Bài tập, chọn bài tập đang ở trạng thái Mở để xem yêu cầu và hạn nộp.',
        'Tải lên tệp bài làm (PDF, Word, ảnh, file nén...), thêm ghi chú nếu cần và nhấn Nộp bài.',
        'Nếu cần chỉnh sửa trước khi bài tập bị khóa, mở lại bài tập để cập nhật bài nộp.',
      ],
      tip: 'Hệ thống căn cứ giờ máy chủ để tự động gắn nhãn Đúng hạn hoặc Trễ hạn.',
      screenshotLabel: 'Màn hình Nộp bài tập & Xem nhận xét',
    },
    {
      id: 'xem-diem',
      title: 'Tra cứu bảng điểm cá nhân & Làm bài kiểm tra trực tuyến',
      steps: [
        'Vào mục Đề kiểm tra để làm các bài thi trực tuyến trong thời gian quy định.',
        'Vào mục Điểm để xem chi tiết điểm thành phần và điểm trung bình từng môn theo học kỳ.',
        'Kiểm tra biểu tượng chuông thông báo trên Header để cập nhật bài tập mới và điểm mới.',
      ],
      tip: 'Nhấn trực tiếp vào thông báo chưa đọc để chuyển nhanh tới bài tập hoặc bảng điểm liên quan.',
      screenshotLabel: 'Màn hình Bảng điểm cá nhân Học sinh',
    },
  ],
  parent: [
    {
      id: 'xem-diem-con',
      title: 'Theo dõi bảng điểm và GPA của con em',
      steps: [
        'Đăng nhập bằng tài khoản Phụ huynh được nhà trường cấp.',
        'Nếu gia đình có nhiều con học tại trường, chọn hồ sơ học sinh cần xem trên Dashboard.',
        'Xem bảng điểm chi tiết từng môn, điểm trung bình học kỳ và xếp loại học lực.',
      ],
      tip: 'Tài khoản Phụ huynh hoạt động ở chế độ chỉ đọc (Read-only) để đảm bảo an toàn dữ liệu học vụ.',
      screenshotLabel: 'Màn hình Cổng thông tin Phụ huynh',
    },
    {
      id: 'xem-thong-bao-con',
      title: 'Theo dõi thông báo học tập và email cảnh báo',
      steps: [
        'Mở mục Thông báo của con trên Cổng phụ huynh để xem thông tin từ giáo viên và nhà trường.',
        'Kiểm tra hộp thư email đã đăng ký để nhận thông báo kết quả hoặc cảnh báo học lực kịp thời.',
      ],
      tip: 'Nếu chưa thấy hồ sơ con hiển thị, vui lòng liên hệ Quản trị viên để kiểm tra liên kết mã học sinh.',
      screenshotLabel: 'Màn hình Thông báo dành cho Phụ huynh',
    },
  ],
}

const FAQ_ITEMS = [
  {
    q: 'Ai là người cấp tài khoản đăng nhập EduLMS?',
    a: 'Hệ thống sử dụng mô hình tài khoản đóng. Quản trị viên nhà trường tạo và cấp tài khoản (email/mã định danh) cho Giáo viên, Học sinh và Phụ huynh; không hỗ trợ tự đăng ký tự do.',
  },
  {
    q: 'Lần đầu nhận tài khoản cần làm gì trước khi đăng nhập?',
    a: 'Bạn sử dụng thông tin được nhà trường cấp để đăng nhập hoặc thực hiện kích hoạt/thiết lập mật khẩu tại trang Kích hoạt tài khoản (/activate) nếu tài khoản chưa kích hoạt.',
  },
  {
    q: 'Tôi quên mật khẩu thì xử lý thế nào?',
    a: 'Vui lòng liên hệ Quản trị viên nhà trường hoặc gửi yêu cầu qua email hỗ trợ kỹ thuật kèm họ tên, mã định danh (userCode) để được cấp lại mật khẩu.',
  },
  {
    q: 'Vì sao học sinh không xem được bài giảng hoặc điểm của lớp khác?',
    a: 'EduLMS áp dụng cơ chế phân quyền RBAC và kiểm tra phạm vi lớp học ở máy chủ. Mỗi học sinh chỉ xem được bài giảng, bài tập và điểm số của chính mình trong lớp được phân công.',
  },
  {
    q: 'Phụ huynh liên kết với tài khoản con bằng cách nào?',
    a: 'Quản trị viên thực hiện liên kết tài khoản Phụ huynh với một hoặc nhiều Học sinh theo mã học sinh (khi import Excel hoặc qua API quản trị). Phụ huynh không tự chỉnh sửa liên kết này.',
  },
  {
    q: 'Học sinh được phép nộp bài tập với những định dạng tệp nào?',
    a: 'Hệ thống hỗ trợ tài liệu (PDF, DOC, DOCX, TXT, RTF tối đa 10MB), bảng tính (XLS, XLSX, CSV tối đa 10MB), trình chiếu (PPT, PPTX tối đa 10MB), ảnh (JPG, PNG, WEBP tối đa 5MB), file nén (ZIP, RAR, 7Z tối đa 20MB) và video (MP4, MOV, WEBM tối đa 30MB).',
  },
  {
    q: 'Nếu nộp bài sau hạn thì hệ thống xử lý ra sao?',
    a: 'Nếu bài tập vẫn đang ở trạng thái Mở (open), học sinh vẫn có thể nộp bài nhưng hệ thống sẽ tự động lấy giờ máy chủ và gắn nhãn Trễ hạn. Khi giáo viên Khóa (locked), hệ thống sẽ ngừng nhận bài.',
  },
  {
    q: 'Điểm trung bình môn được tính theo công thức nào?',
    a: 'Điểm trung bình môn được tính theo trọng số quy định THPT: Thường xuyên (miệng, 15 phút) hệ số 1; Định kỳ/Giữa kỳ (45 phút) hệ số 2; Cuối kỳ hệ số 3.',
  },
  {
    q: 'Hệ thống có chức năng điểm danh không?',
    a: 'Chức năng điểm danh đã được loại khỏi phạm vi phiên bản EduLMS hiện tại; hệ thống tập trung vào quản lý học vụ, thời khóa biểu, bài giảng, bài tập, kiểm tra trực tuyến, sổ điểm và cổng phụ huynh.',
  },
]

export const GuidePage = () => {
  const [searchParams, setSearchParams] = useSearchParams()
  const roleParam = searchParams.get('role')
  const activeRole = ROLE_TABS.some((t) => t.id === roleParam) ? roleParam : 'teacher'

  const [searchTerm, setSearchTerm] = useState('')
  const [openFaqIndex, setOpenFaqIndex] = useState(0)

  useEffect(() => {
    document.title = 'Hướng dẫn sử dụng – EduLMS'
  }, [])

  const handleRoleChange = (roleId) => {
    setSearchParams({ role: roleId })
  }

  const filteredGuides = useMemo(() => {
    const list = ROLE_GUIDES[activeRole] || []
    const q = searchTerm.trim().toLowerCase()
    if (!q) return list
    return list.filter(
      (g) =>
        g.title.toLowerCase().includes(q) ||
        g.steps.some((s) => s.toLowerCase().includes(q)) ||
        g.tip.toLowerCase().includes(q)
    )
  }, [activeRole, searchTerm])

  return (
    <div className="space-y-12">
      <Breadcrumb items={[{ label: 'Hướng dẫn sử dụng' }]} />

      {/* Mini Hero + Search */}
      <section className="rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-700 text-white p-6 sm:p-10 shadow-md space-y-5">
        <div className="max-w-2xl space-y-2">
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            Hướng dẫn sử dụng hệ thống EduLMS
          </h1>
          <p className="text-sm text-blue-100">
            Tài liệu từng bước dành cho Quản trị viên, Giáo viên, Học sinh và Phụ huynh.
          </p>
        </div>

        <div className="relative max-w-xl">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="search"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Tìm kiếm nhanh hướng dẫn (ví dụ: sổ điểm, nộp bài, liên kết)..."
            aria-label="Tìm kiếm trong hướng dẫn sử dụng"
            className="w-full pl-10 pr-4 py-3 rounded-xl bg-white text-slate-900 text-sm placeholder:text-slate-400 focus:outline-hidden focus:ring-2 focus:ring-blue-300"
          />
        </div>
      </section>

      {/* Bắt đầu nhanh */}
      <section className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-xs space-y-5">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
            <KeyRound className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-slate-900">Bắt đầu nhanh</h2>
            <p className="text-xs text-slate-500">
              Hướng dẫn đăng nhập lần đầu, kích hoạt và bảo mật tài khoản
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 text-xs">
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-1.5">
            <h3 className="font-bold text-slate-900 text-sm">1. Đăng nhập lần đầu</h3>
            <p className="text-slate-600 leading-relaxed">
              Nhấn nút <strong>Đăng nhập</strong> trên thanh điều hướng, nhập email và mật khẩu được Quản trị viên nhà trường cung cấp.
            </p>
          </div>
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-1.5">
            <h3 className="font-bold text-slate-900 text-sm">2. Kích hoạt &amp; đổi mật khẩu</h3>
            <p className="text-slate-600 leading-relaxed">
              Nếu tài khoản chưa kích hoạt, truy cập{' '}
              <Link to="/activate" className="text-blue-600 font-semibold hover:underline">
                trang Kích hoạt
              </Link>{' '}
              bằng mã định danh và email để đặt mật khẩu mới.
            </p>
          </div>
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-1.5">
            <h3 className="font-bold text-slate-900 text-sm">3. Quên mật khẩu</h3>
            <p className="text-slate-600 leading-relaxed">
              Liên hệ Quản trị viên trường học hoặc email{' '}
              <a href={`mailto:${siteConfig.email}`} className="text-blue-600 font-semibold hover:underline">
                {siteConfig.email}
              </a>{' '}
              để được hỗ trợ đặt lại mật khẩu an toàn.
            </p>
          </div>
        </div>
      </section>

      {/* Segmented Control theo vai trò */}
      <section className="space-y-6">
        <div className="flex flex-wrap gap-2 bg-slate-100 p-1.5 rounded-2xl w-fit" role="tablist" aria-label="Chọn vai trò xem hướng dẫn">
          {ROLE_TABS.map((tab) => {
            const Icon = tab.icon
            const active = activeRole === tab.id
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => handleRoleChange(tab.id)}
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
                  active
                    ? 'bg-white text-blue-700 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{tab.label}</span>
              </button>
            )
          })}
        </div>

        {/* Guide Cards */}
        {filteredGuides.length === 0 ? (
          <div className="bg-white rounded-2xl border border-slate-200 p-10 text-center space-y-2">
            <p className="text-sm font-semibold text-slate-700">
              Không tìm thấy mục hướng dẫn phù hợp với từ khóa &ldquo;{searchTerm}&rdquo;
            </p>
            <button
              type="button"
              onClick={() => setSearchTerm('')}
              className="text-xs font-semibold text-blue-600 hover:underline"
            >
              Xóa bộ lọc tìm kiếm
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {filteredGuides.map((guide) => (
              <article
                key={guide.id}
                id={guide.id}
                className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-5 scroll-mt-24"
              >
                <h3 className="text-base font-bold text-slate-900">{guide.title}</h3>

                <ol className="space-y-2.5 text-xs text-slate-700">
                  {guide.steps.map((step, i) => (
                    <li key={i} className="flex items-start gap-2.5">
                      <span className="w-5 h-5 rounded-full bg-blue-600 text-white text-[11px] font-bold flex items-center justify-center shrink-0 mt-0.5">
                        {i + 1}
                      </span>
                      <span className="leading-relaxed">{step}</span>
                    </li>
                  ))}
                </ol>

                {/* Screenshot Placeholder */}
                <div className="rounded-xl border border-dashed border-slate-300 bg-slate-50 p-5 flex flex-col items-center justify-center text-center gap-1.5 text-slate-500">
                  <ImageIcon className="w-6 h-6 text-slate-400" />
                  <span className="text-xs font-medium">{guide.screenshotLabel}</span>
                  <span className="text-[11px] text-slate-400">
                    (Vị trí minh họa ảnh chụp màn hình thực tế)
                  </span>
                </div>

                {/* Callout Tip */}
                <div className="flex items-start gap-2.5 p-3.5 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-900">
                  <Lightbulb className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                  <p className="leading-relaxed">
                    <strong>Lưu ý:</strong> {guide.tip}
                  </p>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      {/* FAQ Accordion */}
      <section id="faq" className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-xs space-y-6 scroll-mt-24">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
            <HelpCircle className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-slate-900">Câu hỏi thường gặp (FAQ)</h2>
            <p className="text-xs text-slate-500">
              Giải đáp các thắc mắc phổ biến khi sử dụng hệ thống EduLMS
            </p>
          </div>
        </div>

        <div className="divide-y divide-slate-200 border border-slate-200 rounded-xl overflow-hidden">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openFaqIndex === idx
            return (
              <div key={idx} className="bg-white">
                <button
                  type="button"
                  onClick={() => setOpenFaqIndex(isOpen ? -1 : idx)}
                  aria-expanded={isOpen}
                  className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 hover:bg-slate-50 transition-colors"
                >
                  <span className="text-sm font-semibold text-slate-900">{item.q}</span>
                  <ChevronDown
                    className={`w-4 h-4 text-slate-500 shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-blue-600' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-5 pb-4 text-xs text-slate-600 leading-relaxed bg-slate-50/60">
                    {item.a}
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </section>

      {/* Cần hỗ trợ thêm */}
      <section className="rounded-2xl bg-slate-900 text-white p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-1.5">
          <h2 className="text-lg font-bold">Cần hỗ trợ thêm?</h2>
          <p className="text-xs text-slate-300">
            Liên hệ đội ngũ kỹ thuật EduLMS trong giờ làm việc để được giải đáp trực tiếp.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-4 text-xs">
          <a
            href={`mailto:${siteConfig.email}`}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-blue-600 transition-colors"
          >
            <Mail className="w-4 h-4 text-blue-400" />
            <span>{siteConfig.email}</span>
          </a>
          <a
            href={siteConfig.hotlineHref}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-blue-600 transition-colors"
          >
            <Phone className="w-4 h-4 text-blue-400" />
            <span>{siteConfig.hotline}</span>
          </a>
          <span className="inline-flex items-center gap-2 text-slate-300">
            <Clock className="w-4 h-4 text-blue-400" />
            <span>{siteConfig.workingHours}</span>
          </span>
        </div>
      </section>
    </div>
  )
}

export default GuidePage
