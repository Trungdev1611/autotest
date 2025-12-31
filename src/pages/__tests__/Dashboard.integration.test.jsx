import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { BrowserRouter } from 'react-router-dom';
import Dashboard from '../Dashboard';

const mockNavigate = vi.fn();
vi.mock('react-router-dom', async () => {
  const actual = await vi.importActual('react-router-dom');
  return {
    ...actual,
    useNavigate: () => mockNavigate,
  };
});

/**
 * INTEGRATION TESTS - Test Dashboard component
 * Mục đích: Test component render, navigation buttons
 */

describe('Dashboard Component - Integration Tests', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  const renderDashboard = () => {
    return render(
      <BrowserRouter>
        <Dashboard />
      </BrowserRouter>
    );
  };

  it('should render dashboard correctly', () => {
    renderDashboard();
    
    // Kiểm tra title
    expect(screen.getByTestId('dashboard-title')).toBeInTheDocument();
    expect(screen.getByText('Trang Dashboard')).toBeInTheDocument();
    
    // Kiểm tra các thống kê
    expect(screen.getByText('Tổng người dùng')).toBeInTheDocument();
    expect(screen.getByText('Đơn hàng')).toBeInTheDocument();
    expect(screen.getByText('Doanh thu')).toBeInTheDocument();
    expect(screen.getByText('Nhóm làm việc')).toBeInTheDocument();
    
    // Kiểm tra navigation card
    expect(screen.getByTestId('navigation-card')).toBeInTheDocument();
  });

  it('should display statistics values', () => {
    renderDashboard();
    
    // Kiểm tra các giá trị thống kê
    expect(screen.getByText('1,128')).toBeInTheDocument(); // Tổng người dùng
    expect(screen.getByText('932')).toBeInTheDocument(); // Đơn hàng
    expect(screen.getByText('112,893')).toBeInTheDocument(); // Doanh thu
    expect(screen.getByText('12')).toBeInTheDocument(); // Nhóm làm việc
  });

  it('should navigate to form page when click button', async () => {
    const user = userEvent.setup();
    renderDashboard();

    const formButton = screen.getByTestId('nav-to-form');
    expect(formButton).toBeInTheDocument();
    expect(formButton).toHaveTextContent('Đi đến trang Form');

    await user.click(formButton);
    expect(mockNavigate).toHaveBeenCalledWith('/form');
  });

  it('should navigate to table page when click button', async () => {
    const user = userEvent.setup();
    renderDashboard();

    const tableButton = screen.getByTestId('nav-to-table');
    expect(tableButton).toBeInTheDocument();
    expect(tableButton).toHaveTextContent('Đi đến trang Table');

    await user.click(tableButton);
    expect(mockNavigate).toHaveBeenCalledWith('/table');
  });

  it('should display system information', () => {
    renderDashboard();
    
    expect(screen.getByText('Thông tin hệ thống')).toBeInTheDocument();
    expect(screen.getByText('Đây là trang dashboard demo cho autotest')).toBeInTheDocument();
    expect(screen.getByText('Bạn có thể test các thống kê và điều hướng ở đây')).toBeInTheDocument();
  });
});

