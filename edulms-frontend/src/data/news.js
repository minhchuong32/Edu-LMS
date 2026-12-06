/**
 * Dữ liệu mẫu minh họa cho mục Tin giáo dục (dùng khi backend chưa có API /api/v1/news).
 * Lưu ý: Đây là dữ liệu minh họa nội bộ, không phải trích dẫn từ báo chí hay cơ quan bên ngoài.
 */
import { getNewsCoverImage } from './images'

export const NEWS_CATEGORIES = [
  'Tất cả',
  'Thông báo nhà trường',
  'Tuyển sinh – Thi cử',
  'Chính sách giáo dục',
  'Hoạt động học đường',
  'Chuyển đổi số',
]

const RAW_NEWS_ARTICLES = [
  {
    id: 'news-01',
    slug: 'huong-dan-su-dung-so-diem-dien-tu-nam-hoc-moi',
    title: 'Hướng dẫn triển khai sổ điểm điện tử theo hệ số cho năm học mới',
    category: 'Chuyển đổi số',
    publishedAt: '2026-10-15',
    readingMinutes: 4,
    author: 'Ban Quản trị EduLMS (Dữ liệu minh họa)',
    views: 428,
    featured: true,
    coverTheme: 'blue',
    summary:
      'Quy trình nhập điểm thường xuyên, giữa kỳ, cuối kỳ theo hệ số 1 – 2 – 3 và theo dõi kết quả học tập trực tuyến dành cho giáo viên, học sinh và phụ huynh.',
    blocks: [
      {
        type: 'paragraph',
        text: 'Nhằm đồng bộ công tác quản lý kết quả học tập, hệ thống EduLMS hỗ trợ giáo viên nhập và cập nhật điểm thành phần theo từng lớp – môn học với công thức tính điểm trung bình môn tự động.',
      },
      {
        type: 'heading',
        text: 'Các nhóm đầu điểm được hỗ trợ trên hệ thống',
      },
      {
        type: 'list',
        items: [
          'Điểm đánh giá thường xuyên (miệng, 15 phút): áp dụng hệ số 1.',
          'Điểm kiểm tra định kỳ / giữa kỳ (45 phút, giữa kỳ): áp dụng hệ số 2.',
          'Điểm kiểm tra cuối học kỳ: áp dụng hệ số 3 theo quy định đánh giá THPT.',
        ],
      },
      {
        type: 'quote',
        text: 'Khi giáo viên lưu bảng điểm, học sinh và phụ huynh được liên kết có thể tra cứu kết quả ngay trên cổng thông tin cá nhân.',
      },
      {
        type: 'paragraph',
        text: 'Đây là bài viết dữ liệu minh họa phục vụ giao diện cổng thông tin EduLMS; nhà trường có thể thay thế bằng thông báo chính thức khi kết nối API tin tức.',
      },
    ],
  },
  {
    id: 'news-02',
    slug: 'thong-bao-lich-nop-bai-tap-va-on-tap-giua-ky-1',
    title: 'Thông báo kế hoạch ôn tập và nộp bài tập trực tuyến học kỳ I',
    category: 'Thông báo nhà trường',
    publishedAt: '2026-10-12',
    readingMinutes: 3,
    author: 'Phòng Giáo vụ (Dữ liệu minh họa)',
    views: 365,
    featured: false,
    coverTheme: 'indigo',
    summary:
      'Học sinh các khối 10, 11, 12 theo dõi hạn nộp bài tập theo từng môn học trên EduLMS và chủ động hoàn thành trước thời điểm khóa nhận bài.',
    blocks: [
      {
        type: 'paragraph',
        text: 'Các tổ chuyên môn đã cập nhật bộ đề cương ôn tập và bài tập thực hành học kỳ I trên phân hệ Bài giảng và Bài tập của EduLMS.',
      },
      {
        type: 'heading',
        text: 'Lưu ý khi nộp bài trực tuyến',
      },
      {
        type: 'list',
        items: [
          'Kiểm tra kỹ định dạng tệp cho phép (PDF, Word, ảnh, file nén...) và dung lượng tối đa trước khi tải lên.',
          'Hệ thống tự động ghi nhận thời gian nộp theo giờ máy chủ và đánh dấu trạng thái Đúng hạn hoặc Trễ hạn.',
          'Học sinh có thể cập nhật lại bài nộp khi bài tập vẫn đang ở trạng thái Mở.',
        ],
      },
    ],
  },
  {
    id: 'news-03',
    slug: 'quy-che-kiem-tra-truc-tuyen-va-bao-mat-bai-thi',
    title: 'Lưu ý quy trình làm bài kiểm tra trực tuyến trên hệ thống EduLMS',
    category: 'Tuyển sinh – Thi cử',
    publishedAt: '2026-10-09',
    readingMinutes: 5,
    author: 'Tổ Khảo thí (Dữ liệu minh họa)',
    views: 312,
    featured: false,
    coverTheme: 'sky',
    summary:
      'Hướng dẫn học sinh chuẩn bị thiết bị, kiểm tra kết nối mạng và tuân thủ thời gian làm bài khi tham gia các bài kiểm tra trắc nghiệm trực tuyến.',
    blocks: [
      {
        type: 'paragraph',
        text: 'Phân hệ Đề kiểm tra trực tuyến trên EduLMS cho phép giáo viên thiết lập thời gian làm bài, đảo câu hỏi từ ngân hàng câu hỏi và chấm điểm tự động ngay sau khi nộp.',
      },
      {
        type: 'list',
        items: [
          'Đăng nhập trước giờ mở đề ít nhất 10 phút để kiểm tra phiên làm việc.',
          'Không tải lại trang nhiều lần trong khi đồng hồ đếm ngược đang chạy.',
          'Nhấn Nộp bài trước khi hết giờ để hệ thống lưu trọn vẹn kết quả.',
        ],
      },
    ],
  },
  {
    id: 'news-04',
    slug: 'ket-noi-phu-huynh-theo-doi-hoc-tap-con-em',
    title: 'Triển khai cổng thông tin Phụ huynh đồng hành cùng học sinh THPT',
    category: 'Chính sách giáo dục',
    publishedAt: '2026-10-06',
    readingMinutes: 3,
    author: 'Ban Giám hiệu (Dữ liệu minh họa)',
    views: 289,
    featured: false,
    coverTheme: 'emerald',
    summary:
      'Phụ huynh sử dụng tài khoản do nhà trường cấp để theo dõi điểm số, GPA và thông báo học tập của con em ở chế độ chỉ đọc an toàn.',
    blocks: [
      {
        type: 'paragraph',
        text: 'Tài khoản Phụ huynh trên EduLMS được Quản trị viên liên kết trực tiếp với một hoặc nhiều hồ sơ học sinh trong cùng gia đình.',
      },
      {
        type: 'quote',
        text: 'Mọi dữ liệu trên cổng Phụ huynh đều ở chế độ chỉ đọc (Read-only) nhằm đảm bảo tính toàn vẹn dữ liệu học vụ.',
      },
    ],
  },
  {
    id: 'news-05',
    slug: 'tuan-le-sinh-hoat-cau-lac-bo-tin-hoc-va-khoa-hoc',
    title: 'Phát động tuần lễ giao lưu Câu lạc bộ Tin học và Khoa học ứng dụng',
    category: 'Hoạt động học đường',
    publishedAt: '2026-10-03',
    readingMinutes: 3,
    author: 'Đoàn Trường THPT (Dữ liệu minh họa)',
    views: 240,
    featured: false,
    coverTheme: 'amber',
    summary:
      'Hoạt động ngoại khóa giúp học sinh rèn luyện tư duy thuật toán, kỹ năng làm việc nhóm và ứng dụng công nghệ vào học tập.',
    blocks: [
      {
        type: 'paragraph',
        text: 'Tuần lễ sinh hoạt chuyên đề hướng tới tạo sân chơi lành mạnh cho học sinh yêu thích lập trình, thiết kế sản phẩm số và nghiên cứu khoa học.',
      },
    ],
  },
  {
    id: 'news-06',
    slug: 'cap-nhat-thoi-khoa-bieu-tuan-hoc-chinh-khoa',
    title: 'Hướng dẫn tra cứu thời khóa biểu tuần cho Giáo viên và Học sinh',
    category: 'Thông báo nhà trường',
    publishedAt: '2026-09-29',
    readingMinutes: 2,
    author: 'Phòng Giáo vụ (Dữ liệu minh họa)',
    views: 215,
    featured: false,
    coverTheme: 'blue',
    summary:
      'Thời khóa biểu được sắp xếp theo từng tiết học và lớp học, giúp giáo viên và học sinh theo dõi lịch giảng dạy, học tập xuyên suốt tuần.',
    blocks: [
      {
        type: 'paragraph',
        text: 'Mỗi khi Quản trị viên điều chỉnh phân công hoặc lịch tiết học, thời khóa biểu hiển thị trên dashboard của Giáo viên và Học sinh được cập nhật đồng bộ.',
      },
    ],
  },
  {
    id: 'news-07',
    slug: 'chuan-hoa-tai-lieu-bai-giang-da-phuong-tien',
    title: 'Đa dạng hóa học liệu số với PDF, Slide và Video bài giảng',
    category: 'Chuyển đổi số',
    publishedAt: '2026-09-25',
    readingMinutes: 4,
    author: 'Tổ Công nghệ (Dữ liệu minh họa)',
    views: 198,
    featured: false,
    coverTheme: 'indigo',
    summary:
      'Giáo viên có thể tải lên tài liệu PDF, bài trình chiếu, bảng tính hoặc nhúng video bài giảng giúp học sinh tự học hiệu quả mọi lúc.',
    blocks: [
      {
        type: 'paragraph',
        text: 'Các tệp tài liệu được kiểm tra định dạng an toàn trước khi lưu trữ trên nền tảng đám mây, đảm bảo tốc độ tải ổn định cho học sinh.',
      },
    ],
  },
  {
    id: 'news-08',
    slug: 'huong-dan-bao-mat-tai-khoan-va-doi-mat-khau-dinh-ky',
    title: 'Khuyến cáo bảo mật tài khoản và đổi mật khẩu định kỳ trên EduLMS',
    category: 'Chính sách giáo dục',
    publishedAt: '2026-09-20',
    readingMinutes: 3,
    author: 'Ban Quản trị EduLMS (Dữ liệu minh họa)',
    views: 184,
    featured: false,
    coverTheme: 'slate',
    summary:
      'Tài khoản EduLMS do nhà trường cấp phát tập trung; người dùng cần kích hoạt và thiết lập mật khẩu mạnh ngay trong lần đăng nhập đầu tiên.',
    blocks: [
      {
        type: 'paragraph',
        text: 'Hệ thống áp dụng mô hình tài khoản đóng do Quản trị viên tạo và phân quyền, không hỗ trợ đăng ký tự do để bảo vệ dữ liệu học vụ nội bộ.',
      },
    ],
  },
  {
    id: 'news-09',
    slug: 'lich-thi-thu-danh-gia-nang-luc-khoi-12-dot-1',
    title: 'Kế hoạch tổ chức kiểm tra khảo sát chất lượng khối 12 đợt 1',
    category: 'Tuyển sinh – Thi cử',
    publishedAt: '2026-09-15',
    readingMinutes: 3,
    author: 'Tổ Khảo thí (Dữ liệu minh họa)',
    views: 271,
    featured: false,
    coverTheme: 'sky',
    summary:
      'Thông tin tổng quan về phạm vi kiến thức, hình thức làm bài và cách tra cứu điểm khảo sát trên cổng thông tin học sinh.',
    blocks: [
      {
        type: 'paragraph',
        text: 'Kết quả khảo sát giúp giáo viên bộ môn và học sinh đánh giá mức độ nắm vững kiến thức, từ đó điều chỉnh kế hoạch ôn tập phù hợp.',
      },
    ],
  },
]

export const SAMPLE_NEWS_ARTICLES = RAW_NEWS_ARTICLES.map((article) => ({
  ...article,
  coverImage: article.coverImage || getNewsCoverImage(article.slug, article.category),
}))

export default SAMPLE_NEWS_ARTICLES

