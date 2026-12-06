import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import Footer from '@/components/common/Footer'
import siteConfig from '@/config/siteConfig'

describe('Footer Component', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('hiển thị đầy đủ 5 cột, thông tin liên hệ từ siteConfig và không chứa mục Điểm danh', () => {
    render(
      <MemoryRouter>
        <Footer />
      </MemoryRouter>
    )

    expect(screen.getByText('Tính năng chính')).toBeInTheDocument()
    expect(screen.getByText('Cổng người dùng')).toBeInTheDocument()
    expect(screen.getByText('Liên kết nhanh')).toBeInTheDocument()
    expect(screen.getByText('Liên hệ & Hỗ trợ')).toBeInTheDocument()
    expect(screen.getByText(siteConfig.email)).toBeInTheDocument()
    expect(screen.getByText(siteConfig.hotline)).toBeInTheDocument()
    expect(screen.queryByText(/điểm danh/i)).not.toBeInTheDocument()
    expect(screen.getByText('Chính sách bảo mật')).toBeInTheDocument()
    expect(screen.getByText('Điều khoản sử dụng')).toBeInTheDocument()
  })

  it('gọi window.scrollTo khi nhấn nút Lên đầu trang', () => {
    const scrollSpy = vi.spyOn(window, 'scrollTo').mockImplementation(() => {})

    render(
      <MemoryRouter>
        <Footer />
      </MemoryRouter>
    )

    fireEvent.click(screen.getByRole('button', { name: /lên đầu trang/i }))
    expect(scrollSpy).toHaveBeenCalledWith({ top: 0, behavior: 'smooth' })
  })
})

