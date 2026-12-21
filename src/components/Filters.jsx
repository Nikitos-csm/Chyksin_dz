import { Button, Space } from 'antd';
import { ReloadOutlined } from '@ant-design/icons';
import SearchInput from './SearchInput';
import GenderFilter from './GenderFilter';
import CountryFilter from './CountryFilter';
import AgeSort from './AgeSort';

export default function Filters({ draft, setDraft, countries, onApply, onReset, onReload }) {
  const set = (key) => (value) => setDraft({ ...draft, [key]: value });

  return (
    <Space wrap style={{ marginBottom: 16 }}>
      <SearchInput value={draft.search} onChange={set('search')} onEnter={onApply} />
      <GenderFilter value={draft.gender} onChange={set('gender')} />
      <CountryFilter value={draft.country} onChange={set('country')} countries={countries} />
      <AgeSort value={draft.sort} onChange={set('sort')} />
      <Button icon={<ReloadOutlined />} onClick={onReset}>Сбросить</Button>
      <Button type="primary" onClick={onApply}>Применить</Button>
      <Button icon={<ReloadOutlined />} onClick={onReload} title="Обновить данные" />
    </Space>
  );
}
