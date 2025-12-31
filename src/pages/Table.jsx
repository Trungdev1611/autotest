import { useState } from 'react';
import { Table, Card, Input, Button, Space, Tag, message } from 'antd';
import { SearchOutlined, ReloadOutlined } from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';

const TablePage = () => {
  const [searchText, setSearchText] = useState('');
  const navigate = useNavigate();

  // Sample data
  const [dataSource, setDataSource] = useState([
    {
      key: '1',
      id: '001',
      name: 'Nguyễn Văn A',
      email: 'nguyenvana@example.com',
      status: 'active',
      role: 'Admin',
    },
    {
      key: '2',
      id: '002',
      name: 'Trần Thị B',
      email: 'tranthib@example.com',
      status: 'active',
      role: 'User',
    },
    {
      key: '3',
      id: '003',
      name: 'Lê Văn C',
      email: 'levanc@example.com',
      status: 'inactive',
      role: 'User',
    },
    {
      key: '4',
      id: '004',
      name: 'Phạm Thị D',
      email: 'phamthid@example.com',
      status: 'active',
      role: 'Manager',
    },
    {
      key: '5',
      id: '005',
      name: 'Hoàng Văn E',
      email: 'hoangvane@example.com',
      status: 'inactive',
      role: 'User',
    },
  ]);

  const columns = [
    {
      title: 'ID',
      dataIndex: 'id',
      key: 'id',
      sorter: (a, b) => a.id.localeCompare(b.id),
    },
    {
      title: 'Tên',
      dataIndex: 'name',
      key: 'name',
      sorter: (a, b) => a.name.localeCompare(b.name),
    },
    {
      title: 'Email',
      dataIndex: 'email',
      key: 'email',
    },
    {
      title: 'Trạng thái',
      dataIndex: 'status',
      key: 'status',
      render: (status) => (
        <Tag color={status === 'active' ? 'green' : 'red'}>
          {status === 'active' ? 'Hoạt động' : 'Không hoạt động'}
        </Tag>
      ),
    },
    {
      title: 'Vai trò',
      dataIndex: 'role',
      key: 'role',
    },
    {
      title: 'Hành động',
      key: 'action',
      render: (_, record) => (
        <Space size="middle">
          <Button 
            type="link" 
            onClick={() => message.info(`Xem chi tiết: ${record.name}`)}
            data-testid={`view-${record.key}`}
          >
            Xem
          </Button>
          <Button 
            type="link" 
            danger
            onClick={() => message.warning(`Xóa: ${record.name}`)}
            data-testid={`delete-${record.key}`}
          >
            Xóa
          </Button>
        </Space>
      ),
    },
  ];

  const filteredData = dataSource.filter(item =>
    item.name.toLowerCase().includes(searchText.toLowerCase()) ||
    item.email.toLowerCase().includes(searchText.toLowerCase())
  );

  const handleRefresh = () => {
    message.success('Đã làm mới dữ liệu!');
    setSearchText('');
  };

  return (
    <div style={{ padding: '24px' }}>
      <Card 
        title={<h2>Trang Table - Quản lý người dùng</h2>}
        data-testid="table-page"
      >
        <div style={{ marginBottom: 16, display: 'flex', justifyContent: 'space-between' }}>
          <Input
            placeholder="Tìm kiếm theo tên hoặc email"
            prefix={<SearchOutlined />}
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            style={{ width: 300 }}
            data-testid="search-input"
          />
          <Space>
            <Button 
              icon={<ReloadOutlined />} 
              onClick={handleRefresh}
              data-testid="refresh-button"
            >
              Làm mới
            </Button>
            <Button 
              onClick={() => navigate('/dashboard')}
              data-testid="back-button"
            >
              Quay lại
            </Button>
          </Space>
        </div>
        
        <Table
          columns={columns}
          dataSource={filteredData}
          pagination={{ pageSize: 5 }}
          data-testid="user-table"
        />
      </Card>
    </div>
  );
};

export default TablePage;

