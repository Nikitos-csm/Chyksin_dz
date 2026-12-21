import { Card, Avatar, Space, Typography } from 'antd';
import GenderTag from './GenderTag';

const { Text } = Typography;

export default function UserCard({ user, onClick }) {
  return (
    <Card hoverable onClick={() => onClick(user)}>
      <Space direction="vertical" align="center" style={{ width: '100%' }}>
        <Avatar size={96} src={user.photo} />
        <Text strong>{user.name}</Text>
        <Space><GenderTag gender={user.gender} /><Text>{user.age} лет</Text></Space>
        <Text type="secondary">{user.country}, {user.state}</Text>
        <Text type="secondary" style={{ fontSize: 12 }}>{user.email}</Text>
      </Space>
    </Card>
  );
}
