import { Card, Row, Col, Statistic, Button } from 'antd';
import { UserOutlined, ShoppingCartOutlined, DollarOutlined, TeamOutlined } from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';

const Dashboard = () => {
  const navigate = useNavigate();

  return (
    <div style={{ padding: '24px' }}>
      <h1 data-testid="dashboard-title">Trang Dashboard</h1>
      
      <Row gutter={16} style={{ marginBottom: 24 }}>
        <Col span={6}>
          <Card>
            <Statistic
              title="Tổng người dùng"
              value={1128}
              prefix={<UserOutlined />}
              valueStyle={{ color: '#3f8600' }}
            />
          </Card>
        </Col>
        <Col span={6}>
          <Card>
            <Statistic
              title="Đơn hàng"
              value={932}
              prefix={<ShoppingCartOutlined />}
              valueStyle={{ color: '#1890ff' }}
            />
          </Card>
        </Col>
        <Col span={6}>
          <Card>
            <Statistic
              title="Doanh thu"
              value={112893}
              prefix={<DollarOutlined />}
              suffix="VNĐ"
              valueStyle={{ color: '#cf1322' }}
            />
          </Card>
        </Col>
        <Col span={6}>
          <Card>
            <Statistic
              title="Nhóm làm việc"
              value={12}
              prefix={<TeamOutlined />}
              valueStyle={{ color: '#722ed1' }}
            />
          </Card>
        </Col>
      </Row>

      <Row gutter={16}>
        <Col span={12}>
          <Card 
            title="Các trang khác" 
            data-testid="navigation-card"
          >
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <Button 
                type="primary" 
                onClick={() => navigate('/form')}
                data-testid="nav-to-form"
              >
                Đi đến trang Form
              </Button>
              <Button 
                type="default" 
                onClick={() => navigate('/table')}
                data-testid="nav-to-table"
              >
                Đi đến trang Table
              </Button>
            </div>
          </Card>
        </Col>
        <Col span={12}>
          <Card title="Thông tin hệ thống">
            <p>Đây là trang dashboard demo cho autotest</p>
            <p>Bạn có thể test các thống kê và điều hướng ở đây</p>
          </Card>
        </Col>
      </Row>
    </div>
  );
};

export default Dashboard;

