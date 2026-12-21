import { Modal, Button, Row, Col, Space, Typography } from 'antd';
import GenderTag from './GenderTag';

const { Text } = Typography;

export default function UserModal({ user, onClose }) {
  return (
    <Modal
      open={!!user}
      onCancel={onClose}
      title={user?.name}
      footer={<Button type="primary" onClick={onClose}>Закрыть</Button>}
    >
      {user && (
        <Row gutter={16}>
          <Col span={9}>
            <img src={user.photo} alt={user.name} style={{ width: '100%', borderRadius: 8 }} />
          </Col>
          <Col span={15}>
            <Space direction="vertical">
              <Space><GenderTag gender={user.gender} /><Text>{user.age} лет</Text></Space>
              <Text>✉ {user.email}</Text>
              <Text>☎ {user.phone}</Text>
              <Text>📱 {user.cell}</Text>
              <Text>📍 {user.address}</Text>
              <Text>Регистрация: {user.registered}</Text>
            </Space>
          </Col>
        </Row>
      )}
    </Modal>
  );
}
