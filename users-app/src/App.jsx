import { useEffect, useMemo, useState } from 'react';
import {
  Layout, Input, Select, Button, Card, Avatar, Tag, Row, Col,
  Pagination, Modal, Spin, Alert, Space, Typography, Empty,
} from 'antd';
import { SearchOutlined, ReloadOutlined, UserOutlined } from '@ant-design/icons';

const { Sider, Content } = Layout;
const { Title, Text } = Typography;

const API_URL = 'https://randomuser.me/api/?results=100&seed=users&nat=us,ca,de,gb,fr,es';
const initialFilters = { search: '', gender: 'any', country: 'any', sort: 'none' };

export default function App() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [draft, setDraft] = useState(initialFilters);
  const [filters, setFilters] = useState(initialFilters);
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(12);
  const [selected, setSelected] = useState(null);

  const loadUsers = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(API_URL);
      if (!res.ok) throw new Error(`Ошибка запроса: ${res.status}`);
      const data = await res.json();
      setUsers(data.results.map((u) => ({
        id: u.login.uuid,
        name: `${u.name.first} ${u.name.last}`,
        gender: u.gender,
        age: u.dob.age,
        email: u.email,
        phone: u.phone,
        cell: u.cell,
        country: u.location.country,
        state: u.location.state,
        address: `${u.location.street.number} ${u.location.street.name}, ${u.location.city}, ${u.location.state}, ${u.location.postcode}, ${u.location.country}`,
        registered: new Date(u.registered.date).toLocaleDateString('ru-RU'),
        photo: u.picture.large,
      })));
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { loadUsers(); }, []);

  const countries = useMemo(() => [...new Set(users.map((u) => u.country))].sort(), [users]);

  const filtered = useMemo(() => {
    const q = filters.search.trim().toLowerCase();
    let list = users.filter((u) =>
      (!q || u.name.toLowerCase().includes(q) || u.email.toLowerCase().includes(q)) &&
      (filters.gender === 'any' || u.gender === filters.gender) &&
      (filters.country === 'any' || u.country === filters.country)
    );
    if (filters.sort === 'asc') list = [...list].sort((a, b) => a.age - b.age);
    if (filters.sort === 'desc') list = [...list].sort((a, b) => b.age - a.age);
    return list;
  }, [users, filters]);

  const pageItems = filtered.slice((page - 1) * pageSize, page * pageSize);
  const apply = () => { setFilters(draft); setPage(1); };
  const reset = () => { setDraft(initialFilters); setFilters(initialFilters); setPage(1); };
  const genderTag = (g) => g === 'female' ? <Tag color="magenta">Женщина</Tag> : <Tag color="blue">Мужчина</Tag>;

  return (
    <Layout style={{ minHeight: '100vh' }}>
      <Sider theme="dark" width={220} style={{ padding: 16 }}>
        <Title level={4} style={{ color: '#fff' }}><UserOutlined /> Users</Title>
        <Text style={{ color: '#aaa' }}>Найдено: {filtered.length} пользователей</Text>
      </Sider>
      <Content style={{ padding: 24 }}>
        <Title level={2}>Пользователи</Title>
        <Space wrap style={{ marginBottom: 16 }}>
          <Input style={{ width: 260 }} prefix={<SearchOutlined />} placeholder="Поиск по имени или email..."
            value={draft.search} onChange={(e) => setDraft({ ...draft, search: e.target.value })} onPressEnter={apply} />
          <Select style={{ width: 150 }} value={draft.gender} onChange={(v) => setDraft({ ...draft, gender: v })}
            options={[{ value: 'any', label: 'Пол: Любой' }, { value: 'male', label: 'Мужчина' }, { value: 'female', label: 'Женщина' }]} />
          <Select showSearch style={{ width: 190 }} value={draft.country} onChange={(v) => setDraft({ ...draft, country: v })}
            options={[{ value: 'any', label: 'Страна: Любая' }, ...countries.map((c) => ({ value: c, label: c }))]} />
          <Select style={{ width: 210 }} value={draft.sort} onChange={(v) => setDraft({ ...draft, sort: v })}
            options={[{ value: 'none', label: 'Возраст: без сортировки' }, { value: 'asc', label: 'Возраст: по возрастанию' }, { value: 'desc', label: 'Возраст: по убыванию' }]} />
          <Button icon={<ReloadOutlined />} onClick={reset}>Сбросить</Button>
          <Button type="primary" onClick={apply}>Применить</Button>
          <Button icon={<ReloadOutlined />} onClick={loadUsers} title="Обновить данные" />
        </Space>

        {error && (
          <Alert type="error" showIcon style={{ marginBottom: 16 }} message="Не удалось загрузить данные" description={error}
            action={<Button size="small" onClick={loadUsers}>Повторить</Button>} />
        )}

        <Spin spinning={loading}>
          {!loading && !error && filtered.length === 0 && <Empty description="Ничего не найдено" />}
          <Row gutter={[16, 16]}>
            {pageItems.map((u) => (
              <Col key={u.id} xs={24} sm={12} md={8} xl={6}>
                <Card hoverable onClick={() => setSelected(u)}>
                  <Space direction="vertical" align="center" style={{ width: '100%' }}>
                    <Avatar size={96} src={u.photo} />
                    <Text strong>{u.name}</Text>
                    <Space>{genderTag(u.gender)}<Text>{u.age} лет</Text></Space>
                    <Text type="secondary">{u.country}, {u.state}</Text>
                    <Text type="secondary" style={{ fontSize: 12 }}>{u.email}</Text>
                  </Space>
                </Card>
              </Col>
            ))}
          </Row>
        </Spin>

        <Pagination style={{ marginTop: 24, textAlign: 'center' }} current={page} pageSize={pageSize}
          total={filtered.length} pageSizeOptions={[6, 12, 24]} showSizeChanger
          onChange={(p, s) => { setPage(p); setPageSize(s); }} />

        <Modal open={!!selected} onCancel={() => setSelected(null)} title={selected?.name}
          footer={<Button type="primary" onClick={() => setSelected(null)}>Закрыть</Button>}>
          {selected && (
            <Row gutter={16}>
              <Col span={9}><img src={selected.photo} alt={selected.name} style={{ width: '100%', borderRadius: 8 }} /></Col>
              <Col span={15}>
                <Space direction="vertical">
                  <Space>{genderTag(selected.gender)}<Text>{selected.age} лет</Text></Space>
                  <Text>✉ {selected.email}</Text>
                  <Text>☎ {selected.phone}</Text>
                  <Text>📱 {selected.cell}</Text>
                  <Text>📍 {selected.address}</Text>
                  <Text>Регистрация: {selected.registered}</Text>
                </Space>
              </Col>
            </Row>
          )}
        </Modal>
      </Content>
    </Layout>
  );
}
