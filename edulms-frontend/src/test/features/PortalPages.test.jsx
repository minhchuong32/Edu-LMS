import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import HomePage from '@/features/portal/HomePage'
import NewsPage from '@/features/portal/NewsPage'
import GuidePage from '@/features/portal/GuidePage'
import Header from '@/components/common/Header'
import * as useAuthModule from '@/context/useAuth'

vi.mock('@/context/useAuth')

describe('Public Portal Pages & Header', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    vi.spyOn(useAuthModule, 'useAuth').mockReturnValue({
      user: null,
      isAuthenticated: false,
      loading: false,
      logout: vi.fn(),
    })
  })

  it('Header public hiển thị 3 mục menu, nút Đăng nhập và không có nút Đăng ký', () => {
    render(
      <MemoryRouter initialEntries={['/']}>
        <Header />
      </MemoryRouter>
    )

    expect(screen.getAllByText('Trang chủ').length).toBeGreaterThan(0)
    expect(screen.getAllByText('Tin giáo dục').length).toBeGreaterThan(0)
    expect(screen.getAllByText('Hướng dẫn').length).toBeGreaterThan(0)
    expect(screen.getAllByText('Đăng nhập').length).toBeGreaterThan(0)
    expect(screen.queryByText(/đăng ký/i)).not.toBeInTheDocument()
  })

  it('Header public đổi nút thành Vào hệ thống khi người dùng đã đăng nhập', () => {
    vi.spyOn(useAuthModule, 'useAuth').mockReturnValue({
      user: { id: 't1', fullName: 'Giáo viên A', role: 'teacher' },
      isAuthenticated: true,
      loading: false,
      logout: vi.fn(),
    })

    render(
      <MemoryRouter initialEntries={['/']}>
        <Header />
      </MemoryRouter>
    )

    const enterLinks = screen.getAllByRole('link', { name: /vào hệ thống/i })
    expect(enterLinks.length).toBeGreaterThan(0)
    expect(enterLinks[0]).toHaveAttribute('href', '/teacher/dashboard')
  })

  it('HomePage hiển thị đầy đủ Hero và 4 vai trò', async () => {
    render(
      <MemoryRouter>
        <HomePage />
      </MemoryRouter>
    )

    expect(
      screen.getByRole('heading', { name: /số hóa quản trị & học tập cho trường thpt/i })
    ).toBeInTheDocument()
    expect(screen.getByText('Quản trị viên (Admin)')).toBeInTheDocument()
    expect(screen.getByText('Giáo viên')).toBeInTheDocument()
    expect(screen.getByText('Học sinh')).toBeInTheDocument()
    expect(screen.getByText('Phụ huynh')).toBeInTheDocument()
    expect(
      await screen.findByText(/hướng dẫn triển khai sổ điểm điện tử theo hệ số cho năm học mới/i)
    ).toBeInTheDocument()
  })

  it('NewsPage lọc bài viết theo chuyên mục', async () => {
    render(
      <MemoryRouter>
        <NewsPage />
      </MemoryRouter>
    )

    expect(await screen.findByText(/tin giáo dục & thông báo nhà trường/i)).toBeInTheDocument()
    const filterBtns = screen.getAllByRole('button', { name: 'Chuyển đổi số' })
    fireEvent.click(filterBtns[0])
    expect(
      await screen.findByText(/đa dạng hóa học liệu số với pdf, slide và video bài giảng/i)
    ).toBeInTheDocument()
  })

  it('GuidePage chuyển tab vai trò và mở FAQ accordion', () => {
    render(
      <MemoryRouter initialEntries={['/huong-dan']}>
        <GuidePage />
      </MemoryRouter>
    )

    const parentTab = screen.getByRole('tab', { name: /phụ huynh/i })
    fireEvent.click(parentTab)
    expect(screen.getByText(/theo dõi bảng điểm và gpa của con em/i)).toBeInTheDocument()

    const faqBtn = screen.getByRole('button', {
      name: /phụ huynh liên kết với tài khoản con bằng cách nào/i,
    })
    fireEvent.click(faqBtn)
    expect(screen.getByText(/quản trị viên thực hiện liên kết tài khoản phụ huynh/i)).toBeInTheDocument()
  })
})

