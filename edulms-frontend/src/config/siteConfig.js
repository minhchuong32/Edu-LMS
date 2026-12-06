/**
 * Cấu hình thông tin tập trung cho cổng thông tin công khai EduLMS.
 * Chỉnh sửa tại đây để cập nhật đồng bộ Header, Footer và các trang Hướng dẫn / Liên hệ.
 */
export const siteConfig = {
  name: 'EduLMS',
  fullName: 'EduLMS – Hệ thống quản lý học tập trường THPT',
  slogan: 'Số hóa quản trị & học tập cho trường THPT',
  description:
    'Hệ thống Quản lý Học tập & Số hóa Quản trị Nhà trường dành cho các trường THPT, kết nối Quản trị viên, Giáo viên, Học sinh và Phụ huynh.',
  email: 'hotro@edulms.edu.vn',
  hotline: '028 3896 0000',
  hotlineHref: 'tel:02838960000',
  workingHours: 'Thứ 2 – Thứ 6: 07:30 – 17:00 | Thứ 7: 08:00 – 11:30',
  address: 'Phòng Công nghệ Thông tin – Trường THPT (Đang cập nhật địa chỉ)',
  copyrightYear: new Date().getFullYear(),
  socials: {
    facebook: 'https://www.facebook.com',
    youtube: 'https://www.youtube.com',
    zalo: 'https://zalo.me',
  },
  navLinks: [
    { label: 'Trang chủ', to: '/' },
    { label: 'Tin giáo dục', to: '/tin-giao-duc' },
    { label: 'Hướng dẫn', to: '/huong-dan' },
  ],
}

export default siteConfig

