import { Select } from 'antd';

export default function GenderFilter({ value, onChange }) {
  return (
    <Select
      style={{ width: 150 }}
      value={value}
      onChange={onChange}
      options={[
        { value: 'any', label: 'Пол: Любой' },
        { value: 'male', label: 'Мужчина' },
        { value: 'female', label: 'Женщина' },
      ]}
    />
  );
}
