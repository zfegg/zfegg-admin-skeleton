import { type FC, useState } from 'react'
import { PageContainer, ProCard } from '@ant-design/pro-components'
import { Button, Space } from 'antd'
import {
  DeleteButton,
  FormDrawer,
  Table,
  useDataSource,
  valueEnumToOptions,
} from '@zfegg/admin-data-source-components'
import type { ColumnType } from '@zfegg/admin-data-source-components'
import { EditOutlined } from '@ant-design/icons'
import type { Book } from '../models/book'
import { statusEnum } from '@/modules/book/constants'

const BooksV2: FC = () => {
  const dataSource = useDataSource<Book>('book/v2/books')
  const [visible, setVisible] = useState(false)
  const [itemId, setItemId] = useState<number>()

  const columns: ColumnType<Book>[] = [
    {
      dataIndex: 'name',
      filterable: true,
    },
    {
      dataIndex: 'barcode',
      filterable: true,
    },
    {
      dataIndex: 'created_at',
      filterable: true,
    },
    {
      dataIndex: 'status',
      filterable: true,
      valueEnum: statusEnum,
    },
    {
      title: '操作',
      key: 'actions',
      render: (_, row) => {
        return (
          <Space>
            <Button
              size="small"
              onClick={() => {
                setItemId(row.id)
                setVisible(true)
              }}
              type="primary"
              icon={<EditOutlined />}
            />
            <DeleteButton dataSource={dataSource} item={row} />
          </Space>
        )
      },
    },
  ]

  return (
    <PageContainer
      extra={[
        <Button
          key="add"
          type="primary"
          onClick={() => {
            setVisible(true)
            setItemId(undefined)
          }}
        >
          新增
        </Button>,
      ]}
    >
      <ProCard>
        <Table
          size="small"
          columns={columns}
          dataSource={dataSource}
        />
      </ProCard>
      <FormDrawer
        visible={visible}
        itemId={itemId}
        onClose={() => {
          setVisible(false)
        }}
        dataSource={dataSource}
        uiProps={{
          status: {
            enumOptions: valueEnumToOptions(statusEnum),
          },
        }}
      />
    </PageContainer>
  )
}

export default BooksV2
