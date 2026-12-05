export const HOME_HERO_IMAGE = {
  src: '/images/banner/home-hero-1280.webp',
  srcSet:
    '/images/banner/home-hero-768.webp 768w, /images/banner/home-hero-1280.webp 1280w, /images/banner/home-hero-1920.webp 1920w',
  sizes: '(max-width: 768px) 768px, (max-width: 1280px) 1280px, 1920px',
  width: 1920,
  height: 823,
  alt: 'Toàn cảnh khuôn viên trường học mái ngói đỏ và hàng cây xanh nhìn từ trên cao',
  author: 'cần bổ sung',
  source: 'cần bổ sung',
  license: 'cần bổ sung',
};

function createNewsImage(slug, alt) {
  return {
    src: `/images/news/${slug}-800.webp`,
    srcSet: `/images/news/${slug}-480.webp 480w, /images/news/${slug}-800.webp 800w, /images/news/${slug}-1200.webp 1200w`,
    sizes: '(max-width: 640px) 480px, (max-width: 1024px) 800px, 1200px',
    width: 1200,
    height: 675,
    alt,
    author: 'cần bổ sung',
    source: 'cần bổ sung',
    license: 'cần bổ sung',
  };
}

export const NEWS_COVER_IMAGES = {
  'huong-dan-su-dung-so-diem-dien-tu-nam-hoc-moi': createNewsImage(
    'huong-dan-su-dung-so-diem-dien-tu-nam-hoc-moi',
    'Máy tính xách tay hiển thị lịch làm việc đặt trên bàn trắng bên cạnh khay gỗ trang trí'
  ),
  'thong-bao-lich-nop-bai-tap-va-on-tap-giua-ky-1': createNewsImage(
    'thong-bao-lich-nop-bai-tap-va-on-tap-giua-ky-1',
    'Học sinh ngồi học bên cửa sổ lớp học có ánh sáng tự nhiên'
  ),
  'quy-che-kiem-tra-truc-tuyen-va-bao-mat-bai-thi': createNewsImage(
    'quy-che-kiem-tra-truc-tuyen-va-bao-mat-bai-thi',
    'Học sinh đeo tai nghe cầm bút trước màn hình máy tính khi làm bài kiểm tra trực tuyến'
  ),
  'ket-noi-phu-huynh-theo-doi-hoc-tap-con-em': createNewsImage(
    'ket-noi-phu-huynh-theo-doi-hoc-tap-con-em',
    'Phụ huynh và con em cùng xem thông tin trên điện thoại thông minh tại nhà'
  ),
  'tuan-le-sinh-hoat-cau-lac-bo-tin-hoc-va-khoa-hoc': createNewsImage(
    'tuan-le-sinh-hoat-cau-lac-bo-tin-hoc-va-khoa-hoc',
    'Hai học sinh đeo khẩu trang thực hành lắp ráp mô hình robot bên màn hình máy tính hiển thị bản thiết kế 3D'
  ),
  'cap-nhat-thoi-khoa-bieu-tuan-hoc-chinh-khoa': createNewsImage(
    'cap-nhat-thoi-khoa-bieu-tuan-hoc-chinh-khoa',
    'Sổ kế hoạch mở trên bàn gỗ cùng lịch bàn, sổ tay, tách cà phê và cạnh máy tính xách tay'
  ),
  'chuan-hoa-tai-lieu-bai-giang-da-phuong-tien': createNewsImage(
    'chuan-hoa-tai-lieu-bai-giang-da-phuong-tien',
    'Giáo viên đứng giảng bài bên cạnh màn hình máy chiếu trong hội trường có học viên tham dự'
  ),
  'huong-dan-bao-mat-tai-khoan-va-doi-mat-khau-dinh-ky': createNewsImage(
    'huong-dan-bao-mat-tai-khoan-va-doi-mat-khau-dinh-ky',
    'Bàn tay cầm điện thoại hiển thị mã xác thực hai yếu tố trước bàn phím máy tính xách tay'
  ),
  'lich-thi-thu-danh-gia-nang-luc-khoi-12-dot-1': createNewsImage(
    'lich-thi-thu-danh-gia-nang-luc-khoi-12-dot-1',
    'Các học sinh mặc đồng phục ngồi làm bài thi viết trong phòng thi có giám thị coi thi'
  ),
};

export const CATEGORY_FALLBACK_IMAGES = {
  'Chuyển đổi số': NEWS_COVER_IMAGES['huong-dan-su-dung-so-diem-dien-tu-nam-hoc-moi'],
  'Thông báo nhà trường': NEWS_COVER_IMAGES['cap-nhat-thoi-khoa-bieu-tuan-hoc-chinh-khoa'],
  'Tuyển sinh – Thi cử': NEWS_COVER_IMAGES['lich-thi-thu-danh-gia-nang-luc-khoi-12-dot-1'],
  'Chính sách giáo dục': NEWS_COVER_IMAGES['quy-che-kiem-tra-truc-tuyen-va-bao-mat-bai-thi'],
  'Hoạt động học đường': NEWS_COVER_IMAGES['tuan-le-sinh-hoat-cau-lac-bo-tin-hoc-va-khoa-hoc'],
};

export function getNewsCoverImage(slug, category) {
  if (slug && NEWS_COVER_IMAGES[slug]) {
    return NEWS_COVER_IMAGES[slug];
  }
  if (category && CATEGORY_FALLBACK_IMAGES[category]) {
    return CATEGORY_FALLBACK_IMAGES[category];
  }
  return null;
}

export function hasKnownImageCredit(image) {
  if (!image) return false;
  const unknown = 'cần bổ sung';
  return (
    (image.author && image.author !== unknown) ||
    (image.source && image.source !== unknown)
  );
}
