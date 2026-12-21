import { useMemo, useState } from 'react';
import { Layout, Typography } from 'antd';
import useUsers from './hooks/useUsers';
import Sidebar from './components/Sidebar';
import Filters from './components/Filters';
import ErrorAlert from './components/ErrorAlert';
import UserList from './components/UserList';
import UsersPagination from './components/UsersPagination';
import UserModal from './components/UserModal';

const { Content } = Layout;
const { Title } = Typography;

const initialFilters = { search: '', gender: 'any', country: 'any', sort: 'none' };

export default function App() {
  const { users, loading, error, reload } = useUsers();
  const [draft, setDraft] = useState(initialFilters);
  const [filters, setFilters] = useState(initialFilters);
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(12);
  const [selected, setSelected] = useState(null);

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

  return (
    <Layout style={{ minHeight: '100vh' }}>
      <Sidebar total={filtered.length} />
      <Content style={{ padding: 24 }}>
        <Title level={2}>Пользователи</Title>
        <Filters
          draft={draft} setDraft={setDraft} countries={countries}
          onApply={apply} onReset={reset} onReload={reload}
        />
        {error && <ErrorAlert message={error} onRetry={reload} />}
        <UserList users={pageItems} loading={loading} error={error} onSelect={setSelected} />
        <UsersPagination
          page={page} pageSize={pageSize} total={filtered.length}
          onChange={(p, s) => { setPage(p); setPageSize(s); }}
        />
        <UserModal user={selected} onClose={() => setSelected(null)} />
      </Content>
    </Layout>
  );
}
