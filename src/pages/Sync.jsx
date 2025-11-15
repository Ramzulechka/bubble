import { useAtom } from 'jotai'
import React, { useState } from 'react'
import { addAtom, dataAtom, deleteUserAtom, editAtom } from '../atoms/todo';
import { Modal, Select, Input, Card, Button, Space, Flex } from 'antd';

const Sync = () => {
  const [data] = useAtom(dataAtom);

  const [, deleteUser] = useAtom(deleteUserAtom);
  const [, addUser] = useAtom(addAtom);
  const [, editUser] = useAtom(editAtom);

  const [newName, setNewName] = useState("");
  const [newAge, setNewAge] = useState("");
  const [newStatus, setNewStatus] = useState(false);
  const [openAdd, setOpenAdd] = useState(false);

  const handleAdd = () => {
    addUser({
      id: Date.now(),
      name: newName,
      age: newAge,
      status: newStatus
    });
    setNewName("");
    setNewAge("");
    setNewStatus(false);
    setOpenAdd(false);
  };

  const [openEdit, setOpenEdit] = useState(false);
  const [editName, setEditName] = useState("");
  const [editAge, setEditAge] = useState("");
  const [editStatus, setEditStatus] = useState(false);
  const [editId, setEditId] = useState(null);

  const handleEdit = () => {
    editUser({
      id: editId,
      name: editName,
      age: editAge,
      status: editStatus
    });
    setOpenEdit(false);
    setEditId(null);
    setEditName("");
    setEditAge("");
    setEditStatus(false);
  };

  const [openInfo, setOpenInfo] = useState(false);
  const [infoId, setInfoId] = useState(null);

  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState(null);

  const filterData = data.filter((user) => {
    if (selected === 'active') return user.status === true;
    if (selected === 'inactive') return user.status === false;
    return true;
  })

  return (
    <>
      <Flex vertical align='center' gap={20} style={{ marginTop: 20 }}>
        <Button type="primary" onClick={() => setOpenAdd(true)}>Add User</Button>

        <Input
          placeholder="Search by name"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{ width: 300 }}
        />

        <Select
          style={{ width: 300 }}
          defaultValue="all"
          onChange={(value) => setSelected(value)}
          options={[
            { value: 'all', label: 'All' },
            { value: 'active', label: 'Active' },
            { value: 'inactive', label: 'Inactive' }
          ]}
        />
      </Flex>

      <div style={{
        maxWidth: 1300,
        margin: '30px auto',
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))',
        gap: '20px'
      }}>

        {filterData
          .filter((user) => user.name.toLowerCase().includes(search.toLowerCase()))
          .map((e) => (
            <Card
              key={e.id}
              hoverable
              style={{ borderRadius: 10 }}
              title={e.name}
              extra={<span style={{ color: e.status ? 'green' : 'red' }}>{e.status ? "Active" : "Inactive"}</span>}
            >
              <p><b>Age:</b> {e.age}</p>

              <Space style={{ marginTop: 10 }}>
                <Button danger onClick={() => deleteUser(e.id)}>Delete</Button>

                <Button
                  type="default"
                  onClick={() => {
                    setOpenEdit(true);
                    setEditId(e.id);
                    setEditName(e.name);
                    setEditAge(e.age);
                    setEditStatus(e.status);
                  }}
                >
                  Edit
                </Button>

                <Button
                  type="primary"
                  onClick={() => {
                    setOpenInfo(true);
                    setInfoId(e);
                  }}
                >
                  Info
                </Button>

              </Space>
            </Card>
          ))}
      </div>

      {/* Add Modal */}
      <Modal
        title="Add User"
        open={openAdd}
        onOk={handleAdd}
        onCancel={() => setOpenAdd(false)}
      >
        <Space direction="vertical" style={{ width: '100%' }}>
          <Input placeholder='Name' value={newName} onChange={(e) => setNewName(e.target.value)} />
          <Input placeholder='Age' value={newAge} onChange={(e) => setNewAge(e.target.value)} />
          <Select
            value={newStatus}
            onChange={(v) => setNewStatus(v)}
            options={[
              { value: true, label: 'Active' },
              { value: false, label: 'Inactive' }
            ]}
          />
        </Space>
      </Modal>

      {/* Edit Modal */}
      <Modal
        title="Edit User"
        open={openEdit}
        onOk={handleEdit}
        onCancel={() => setOpenEdit(false)}
      >
        <Space direction='vertical' style={{ width: '100%' }}>
          <Input placeholder='Name' value={editName} onChange={(e) => setEditName(e.target.value)} />
          <Input placeholder='Age' value={editAge} onChange={(e) => setEditAge(e.target.value)} />
          <Select
            value={editStatus}
            onChange={(v) => setEditStatus(v)}
            options={[
              { value: true, label: 'Active' },
              { value: false, label: 'Inactive' }
            ]}
          />
        </Space>
      </Modal>

      {/* Info Modal */}
      <Modal
        title="User Info"
        open={openInfo}
        footer={null}
        onCancel={() => setOpenInfo(false)}
      >
        {infoId && (
          <Space direction="vertical">
            <h2>{infoId.name}</h2>
            <p><b>Age:</b> {infoId.age}</p>
            <p style={{ color: infoId.status ? "green" : "red" }}>
              {infoId.status ? "Active" : "Inactive"}
            </p>
          </Space>
        )}
      </Modal>
    </>
  )
}

export default Sync
