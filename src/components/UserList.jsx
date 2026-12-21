import { Row, Col, Spin, Empty } from 'antd';
import UserCard from './UserCard';

export default function UserList({ users, loading, error, onSelect }) {
  return (
    <Spin spinning={loading}>
      {!loading && !error && users.length === 0 && <Empty description="Ничего не найдено" />}
      <Row gutter={[16, 16]}>
        {users.map((u) => (
          <Col key={u.id} xs={24} sm={12} md={8} xl={6}>
            <UserCard user={u} onClick={onSelect} />
          </Col>
        ))}
      </Row>
    </Spin>
  );
}
