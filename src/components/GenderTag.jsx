import { Tag } from 'antd';

export default function GenderTag({ gender }) {
  return gender === 'female'
    ? <Tag color="magenta">Женщина</Tag>
    : <Tag color="blue">Мужчина</Tag>;
}
