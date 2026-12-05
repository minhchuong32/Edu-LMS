import { useEffect } from 'react'
import { Shield } from 'lucide-react'
import Breadcrumb from '@/components/common/Breadcrumb'
import siteConfig from '@/config/siteConfig'

export const PrivacyPolicyPage = () => {
  useEffect(() => {
    document.title = 'Chính sách bảo mật – EduLMS'
  }, [])

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <Breadcrumb items={[{ label: 'Chính sách bảo mật' }]} />

      <article className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-10 shadow-xs space-y-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
            <Shield className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-2xl font-extrabold text-slate-900">Chính sách bảo mật</h1>
            <p className="text-xs text-slate-500">Áp dụng cho hệ thống {siteConfig.name}</p>
          </div>
        </div>

        <div className="space-y-4 text-sm text-slate-700 leading-relaxed">
          <section className="space-y-1.5">
            <h2 className="font-bold text-slate-900">1. Phạm vi thu thập dữ liệu</h2>
            <p>
              EduLMS chỉ lưu trữ thông tin phục vụ hoạt động dạy và học trong nhà trường gồm họ tên, email, mã định danh, phân công lớp – môn, bài giảng, bài nộp và kết quả điểm số.
            </p>
          </section>

          <section className="space-y-1.5">
            <h2 className="font-bold text-slate-900">2. Bảo mật xác thực &amp; phân quyền</h2>
            <p>
              Mật khẩu người dùng được băm an toàn trên máy chủ; phiên đăng nhập sử dụng JWT Access Token kết hợp Refresh Token lưu trong HttpOnly Cookie và kiểm tra phân quyền RBAC theo từng vai trò.
            </p>
          </section>

          <section className="space-y-1.5">
            <h2 className="font-bold text-slate-900">3. Quyền truy cập dữ liệu</h2>
            <p>
              Học sinh chỉ xem được dữ liệu của bản thân; Phụ huynh chỉ xem được dữ liệu ở chế độ chỉ đọc đối với học sinh đã được Quản trị viên liên kết.
            </p>
          </section>

          <section className="space-y-1.5">
            <h2 className="font-bold text-slate-900">4. Liên hệ</h2>
            <p>
              Mọi thắc mắc về bảo mật thông tin vui lòng gửi về{' '}
              <a href={`mailto:${siteConfig.email}`} className="text-blue-600 font-semibold hover:underline">
                {siteConfig.email}
              </a>{' '}
              hoặc hotline {siteConfig.hotline}.
            </p>
          </section>
        </div>
      </article>
    </div>
  )
}

export default PrivacyPolicyPage

