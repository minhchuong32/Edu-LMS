import { useState, useEffect } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from '@/context/useAuth'
import {
  GraduationCap,
  LogOut,
  Menu,
  X,
  Mail,
  Phone,
  Clock,
  ArrowRight,
  LogIn,
} from 'lucide-react'
import { ROLE_LABELS, ROLE_BADGE_CLASSES } from '@/constants/roles'
import NotificationBell from '@/components/common/NotificationBell'
import siteConfig from '@/config/siteConfig'

export const Header = ({ onToggleSidebar, isSidebarOpen = false }) => {
  const { user, isAuthenticated, logout } = useAuth()
  const navigate = useNavigate()
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)

  const isDashboardHeader = typeof onToggleSidebar === 'function'

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 12)
    }
    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setIsMobileMenuOpen(false)
      }
    }

    if (isMobileMenuOpen) {
      window.addEventListener('keydown', handleKeyDown)
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }

    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = ''
    }
  }, [isMobileMenuOpen])

  const handleLogout = async () => {
    await logout()
    navigate('/login', { replace: true })
  }

  const getDashboardPath = () => {
    if (!user) return '/'
    switch (user.role) {
      case 'admin':
        return '/admin/dashboard'
      case 'teacher':
        return '/teacher/dashboard'
      case 'student':
        return '/student/dashboard'
      case 'parent':
        return '/parent/dashboard'
      default:
        return '/'
    }
  }

  const userInitial = user?.fullName
    ? user.fullName.trim().charAt(0).toUpperCase()
    : 'U'
  const userRole = user?.role || 'student'
  const roleLabel = ROLE_LABELS[userRole] || 'Người dùng'
  const badgeClass =
    ROLE_BADGE_CLASSES[userRole] || 'bg-slate-100 text-slate-700 border-slate-200'

  // Header dành cho Dashboard (khi đã đăng nhập vào không gian làm việc)
  if (isDashboardHeader) {
    return (
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 gap-3">
            <div className="flex items-center gap-2 sm:gap-3">
              <button
                type="button"
                onClick={onToggleSidebar}
                data-testid="hamburger-button"
                className="p-2 -ml-2 text-slate-600 hover:text-blue-600 hover:bg-slate-100 rounded-lg transition-colors md:hidden focus:outline-hidden focus-visible:ring-2 focus-visible:ring-blue-600"
                aria-label="Mở menu điều hướng"
                aria-expanded={isSidebarOpen}
                title="Menu điều hướng"
              >
                <Menu className="w-5 h-5" />
              </button>

              <Link
                to="/"
                className="flex items-center gap-2 text-blue-600 font-bold text-lg sm:text-xl tracking-tight focus:outline-hidden focus-visible:ring-2 focus-visible:ring-blue-600 rounded-lg"
                aria-label="Về trang chủ EduLMS"
              >
                <div className="bg-blue-600 text-white p-1.5 sm:p-2 rounded-xl shadow-md">
                  <GraduationCap className="w-5 h-5 sm:w-6 sm:h-6" />
                </div>
                <span>
                  Edu<span className="text-slate-800">LMS</span>
                </span>
              </Link>
            </div>

            <div className="flex items-center gap-2 sm:gap-3">
              {isAuthenticated && (
                <div className="flex items-center gap-2 sm:gap-3">
                  <NotificationBell />
                  <div className="flex items-center gap-2 pl-2 sm:pl-3 border-l border-slate-200">
                    <div
                      className="w-9 h-9 rounded-full bg-gradient-to-tr from-blue-600 to-indigo-600 text-white flex items-center justify-center font-bold text-sm shadow-xs shrink-0"
                      title={user?.fullName || 'Người dùng'}
                    >
                      {userInitial}
                    </div>

                    <div className="hidden sm:block text-left">
                      <p className="text-xs font-semibold text-slate-800 leading-tight truncate max-w-[130px]">
                        {user?.fullName || 'Người dùng'}
                      </p>
                      <span
                        className={`inline-block text-[10px] font-medium border px-1.5 py-0.2 rounded mt-0.5 ${badgeClass}`}
                      >
                        {roleLabel}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={handleLogout}
                      title="Đăng xuất"
                      className="p-2 text-slate-500 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors ml-1 focus:outline-hidden focus-visible:ring-2 focus-visible:ring-red-500"
                      aria-label="Đăng xuất"
                    >
                      <LogOut className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </header>
    )
  }

  // Header dành cho các trang Public (chuẩn web giáo dục)
  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:px-4 focus:py-2 focus:bg-blue-600 focus:text-white focus:text-sm focus:font-semibold focus:rounded-lg focus:shadow-lg"
      >
        Chuyển đến nội dung chính
      </a>

      <header
        className={`sticky top-0 z-40 transition-all duration-200 ${
          isScrolled
            ? 'bg-white/95 backdrop-blur-md shadow-md border-b border-slate-200'
            : 'bg-white border-b border-slate-200 shadow-xs'
        }`}
      >
        {/* Top bar (ẩn trên mobile, mỏng, thu gọn khi cuộn) */}
        <div
          className={`hidden md:block bg-slate-900 text-slate-200 text-xs transition-all duration-200 overflow-hidden ${
            isScrolled ? 'max-h-0 opacity-0' : 'max-h-10 opacity-100'
          }`}
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-9 flex items-center justify-between gap-4">
            <div className="flex items-center gap-5">
              <a
                href={`mailto:${siteConfig.email}`}
                className="inline-flex items-center gap-1.5 hover:text-white transition-colors focus:outline-hidden focus-visible:underline"
              >
                <Mail className="w-3.5 h-3.5 text-blue-400" />
                <span>{siteConfig.email}</span>
              </a>
              <a
                href={siteConfig.hotlineHref}
                className="inline-flex items-center gap-1.5 hover:text-white transition-colors focus:outline-hidden focus-visible:underline"
              >
                <Phone className="w-3.5 h-3.5 text-blue-400" />
                <span>{siteConfig.hotline}</span>
              </a>
            </div>
            <div className="inline-flex items-center gap-1.5 text-slate-300">
              <Clock className="w-3.5 h-3.5 text-blue-400" />
              <span>{siteConfig.workingHours}</span>
            </div>
          </div>
        </div>

        {/* Main Navigation Bar */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div
            className={`flex items-center justify-between gap-4 transition-all duration-200 ${
              isScrolled ? 'h-14' : 'h-16 sm:h-18'
            }`}
          >
            {/* Brand Logo */}
            <Link
              to="/"
              onClick={() => setIsMobileMenuOpen(false)}
              className="flex items-center gap-2.5 text-blue-600 font-bold text-lg sm:text-xl tracking-tight focus:outline-hidden focus-visible:ring-2 focus-visible:ring-blue-600 rounded-lg"
              aria-label="Trang chủ EduLMS"
            >
              <div className="bg-blue-600 text-white p-1.5 sm:p-2 rounded-xl shadow-sm">
                <GraduationCap className="w-5 h-5 sm:w-6 sm:h-6" />
              </div>
              <span>
                Edu<span className="text-slate-900">LMS</span>
              </span>
            </Link>

            {/* Desktop Menu (<1024px ẩn) */}
            <nav
              className="hidden lg:flex items-center gap-8"
              aria-label="Điều hướng chính"
            >
              {siteConfig.navLinks.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) =>
                    `relative py-2 text-sm font-semibold transition-colors focus:outline-hidden focus-visible:ring-2 focus-visible:ring-blue-600 rounded ${
                      isActive
                        ? 'text-blue-600 after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5 after:bg-blue-600 after:rounded-full'
                        : 'text-slate-700 hover:text-blue-600'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
            </nav>

            {/* Desktop Right CTA */}
            <div className="hidden lg:flex items-center gap-3">
              {isAuthenticated ? (
                <div className="flex items-center gap-3">
                  <Link
                    to={getDashboardPath()}
                    className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-xl shadow-sm transition-all focus:outline-hidden focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
                  >
                    <span>Vào hệ thống</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>

                  <div className="flex items-center gap-2 pl-3 border-l border-slate-200">
                    <div
                      className="w-8 h-8 rounded-full bg-gradient-to-tr from-blue-600 to-indigo-600 text-white flex items-center justify-center font-bold text-xs shadow-xs shrink-0"
                      title={user?.fullName || 'Người dùng'}
                    >
                      {userInitial}
                    </div>
                    <div className="text-left">
                      <p className="text-xs font-semibold text-slate-800 leading-tight truncate max-w-[120px]">
                        {user?.fullName || 'Người dùng'}
                      </p>
                      <span
                        className={`inline-block text-[10px] font-medium border px-1.5 py-0.2 rounded mt-0.5 ${badgeClass}`}
                      >
                        {roleLabel}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={handleLogout}
                      title="Đăng xuất"
                      className="p-2 text-slate-500 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors focus:outline-hidden focus-visible:ring-2 focus-visible:ring-red-500"
                      aria-label="Đăng xuất"
                    >
                      <LogOut className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ) : (
                <Link
                  to="/login"
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-xl shadow-sm transition-all focus:outline-hidden focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
                >
                  <LogIn className="w-4 h-4" />
                  <span>Đăng nhập</span>
                </Link>
              )}
            </div>

            {/* Mobile Hamburger (<1024px) */}
            <button
              type="button"
              onClick={() => setIsMobileMenuOpen((prev) => !prev)}
              className="lg:hidden p-2 text-slate-700 hover:text-blue-600 hover:bg-slate-100 rounded-xl transition-colors focus:outline-hidden focus-visible:ring-2 focus-visible:ring-blue-600"
              aria-label={isMobileMenuOpen ? 'Đóng menu điều hướng' : 'Mở menu điều hướng'}
              aria-expanded={isMobileMenuOpen}
              aria-controls="mobile-public-menu"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Full-Width Drawer */}
        {isMobileMenuOpen && (
          <div
            className="fixed inset-0 top-16 z-40 bg-slate-900/50 backdrop-blur-xs lg:hidden"
            onClick={() => setIsMobileMenuOpen(false)}
            aria-hidden="true"
          />
        )}

        <div
          id="mobile-public-menu"
          className={`lg:hidden fixed inset-x-0 top-16 z-50 bg-white border-b border-slate-200 shadow-xl transition-all duration-200 ease-out ${
            isMobileMenuOpen
              ? 'opacity-100 translate-y-0 pointer-events-auto'
              : 'opacity-0 -translate-y-3 pointer-events-none'
          }`}
          role="dialog"
          aria-modal="true"
          aria-label="Menu điều hướng di động"
        >
          <nav className="px-4 py-4 space-y-1" aria-label="Điều hướng di động">
            {siteConfig.navLinks.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                onClick={() => setIsMobileMenuOpen(false)}
                className={({ isActive }) =>
                  `block px-4 py-3 rounded-xl text-sm font-semibold transition-colors ${
                    isActive
                      ? 'bg-blue-50 text-blue-700'
                      : 'text-slate-700 hover:bg-slate-50 hover:text-blue-600'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}

            <div className="pt-3 mt-3 border-t border-slate-200">
              {isAuthenticated ? (
                <Link
                  to={getDashboardPath()}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-xl shadow-sm transition-colors"
                >
                  <span>Vào hệ thống</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              ) : (
                <Link
                  to="/login"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-xl shadow-sm transition-colors"
                >
                  <LogIn className="w-4 h-4" />
                  <span>Đăng nhập</span>
                </Link>
              )}
            </div>

            <div className="pt-3 mt-3 border-t border-slate-100 text-xs text-slate-600 space-y-1.5 px-2">
              <a
                href={`mailto:${siteConfig.email}`}
                className="flex items-center gap-2 hover:text-blue-600"
              >
                <Mail className="w-3.5 h-3.5 text-blue-600" />
                <span>{siteConfig.email}</span>
              </a>
              <a
                href={siteConfig.hotlineHref}
                className="flex items-center gap-2 hover:text-blue-600"
              >
                <Phone className="w-3.5 h-3.5 text-blue-600" />
                <span>{siteConfig.hotline}</span>
              </a>
            </div>
          </nav>
        </div>
      </header>
    </>
  )
}

export default Header
