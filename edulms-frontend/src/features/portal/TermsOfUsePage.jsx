import { useEffect } from 'react'
import { FileText } from 'lucide-react'
import Breadcrumb from '@/components/common/Breadcrumb'
import siteConfig from '@/config/siteConfig'

export const TermsOfUsePage = () => {
  useEffect(() => {
    document.title = 'Điều khoản sử dụng – EduLMS'
  }, [])

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <Breadcrumb items={[{ label: 'Điều khoản sử dụng' }]} />

      <article className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-10 shadow-xs space-y-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
            <FileText className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-2xl font-extrabold text-slate-900">Điều khoản sử dụng</h1>
            <p className="text-xs text-slate-500">Quy định chung khi sử dụng {siteConfig.name}</p>
          </div>
        </div>

        <div className="space-y-4 text-sm text-slate-700 leading-relaxed">
          <section className="space-y-1.5">
            <h2 className="font-bold text-slate-900">1. Tài khoản nội bộ</h2>
            <p>
              Tài khoản EduLMS do Quản trị viên nhà trường cấp phát. Người dùng có trách nhiệm bảo mật mật khẩu cá nhân và không chia sẻ tài khoản cho người khác.
            </p>
          </section>

          <section className="space-y-1.5">
            <h2 className="font-bold text-slate-900">2. Quy tắc tải lên nội dung</h2>
            <p>
              Giáo viên và Học sinh chỉ tải lên tài liệu học tập, bài tập đúng định dạng quy định; không đăng tải nội dung vi phạm bản quyền hoặc quy định của nhà trường.
            </p>
          </section>

          <section className="space-y-1.5">
            <h2 className="font-bold text-slate-900">3. Hỗ trợ kỹ thuật</h2>
            <p>
              Khi gặp sự cố truy cập hoặc sai lệch thông tin tài khoản, vui lòng liên hệ{' '}
              <a href={`mailto:${siteConfig.email}`} className="text-blue-600 font-semibold hover:underline">
                {siteConfig.email}
              </a>{' '}
              trong khung giờ {siteConfig.workingHours}.
            </p>
          </section>
        </div>
      </article>
    </div>
  )
}

export default TermsOfUsePage

