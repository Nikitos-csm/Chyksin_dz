import { Select } from 'antd';

export default function AgeSort({ value, onChange }) {
  return (
    <Select
      style={{ width: 210 }}
      value={value}
      onChange={onChange}
      options={[
        { value: 'none', label: 'Возраст: без сортировки' },
        { value: 'asc', label: 'Возраст: по возрастанию' },
        { value: 'desc', label: 'Возраст: по убыванию' },
      ]}
    />
  );
}
