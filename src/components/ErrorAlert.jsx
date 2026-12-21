import { Alert, Button } from 'antd';

export default function ErrorAlert({ message, onRetry }) {
  return (
    <Alert
      type="error"
      showIcon
      style={{ marginBottom: 16 }}
      message="Не удалось загрузить данные"
      description={message}
      action={<Button size="small" onClick={onRetry}>Повторить</Button>}
    />
  );
}
