import { Pagination } from 'antd';

export default function UsersPagination({ page, pageSize, total, onChange }) {
  return (
    <Pagination
      style={{ marginTop: 24, textAlign: 'center' }}
      current={page}
      pageSize={pageSize}
      total={total}
      pageSizeOptions={[6, 12, 24]}
      showSizeChanger
      onChange={onChange}
    />
  );
}
