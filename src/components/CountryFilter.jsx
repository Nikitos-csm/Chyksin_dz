import { Select } from 'antd';

export default function CountryFilter({ value, onChange, countries }) {
  return (
    <Select
      showSearch
      style={{ width: 190 }}
      value={value}
      onChange={onChange}
      options={[
        { value: 'any', label: 'Страна: Любая' },
        ...countries.map((c) => ({ value: c, label: c })),
      ]}
    />
  );
}
