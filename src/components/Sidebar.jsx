import { Layout, Typography } from 'antd';
import { UserOutlined } from '@ant-design/icons';

const { Sider } = Layout;
const { Title, Text } = Typography;

export default function Sidebar({ total }) {
  return (
    <Sider theme="dark" width={220} style={{ padding: 16 }}>
      <Title level={4} style={{ color: '#fff' }}><UserOutlined /> Users</Title>
      <Text style={{ color: '#aaa' }}>Найдено: {total} пользователей</Text>
    </Sider>
  );
}
