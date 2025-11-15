import { Fragment, useEffect, useState } from "react";
import { Dialog, Transition } from "@headlessui/react";
import { useAtom } from "jotai";
import { addAtom, dataAtom, deleteAtom, getAtom, editAtom } from "../atoms/todos";

export default function AsyncWithModal() {
  const [data] = useAtom(dataAtom);
  const [, getUsers] = useAtom(getAtom); 
  const [, addUser] = useAtom(addAtom);
  const [, deleteUsers] = useAtom(deleteAtom);
  const [, editUser] = useAtom(editAtom);

  const [isAddOpen, setIsAddOpen] = useState(false);
  const [isEditOpen, setIsEditOpen] = useState(false);

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [avatar, setAvatar] = useState("");
  const [status, setStatus] = useState(true);
  const [editId, setEditId] = useState(null);

  useEffect(() => {
    getUsers();
  },[]);

  const handleAdd = () => {
    addUser({ name, phone, avatar, status });
    resetForm();
    setIsAddOpen(false);
  };

  const handleEdit = () => {
    editUser({ id: editId, name, phone, avatar, status });
    resetForm();
    setIsEditOpen(false);
  };

  const resetForm = () => {
    setName("");
    setPhone("");
    setAvatar("");
    setStatus(true);
    setEditId(null);
  };

  const openEditModal = (user) => {
    setName(user.name);
    setPhone(user.phone);
    setAvatar(user.avatar);
    setStatus(user.status);
    setEditId(user.id);
    setIsEditOpen(true);
  };
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState(null);
  
  const filterData = data.filter((user) => {
    if (selected === 'active') return user.status === true;
    if (selected === 'inactive') return user.status === false;
    return true;
  })

  return (
    <>
<main className="p-6 bg-gray-50 min-h-screen">
  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
    <button
      className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white shadow-md hover:bg-indigo-500 transition"
      onClick={() => setIsAddOpen(true)}
    >
      Add User
    </button>
    <div className="flex flex-col sm:flex-row gap-3">
      <input
        type="text"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Search by name..."
        className="border border-gray-300 rounded-lg px-3 py-2 shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-400"
      />
      <select
        value={selected}
        onChange={(e) => setSelected(e.target.value)}
        className="border border-gray-300 rounded-lg px-3 py-2 shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-400"
      >
        <option value="all">All</option>
        <option value="active">Active</option>
        <option value="inactive">Inactive</option>
      </select>
    </div>
  </div>

  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
    {filterData
      .filter((user) => user.name.toLowerCase().includes(search.toLowerCase()))
      .map((e) => (
        <div
          key={e.id}
          className="flex flex-col items-center gap-3 p-5 border border-gray-200 rounded-xl shadow-lg bg-white hover:shadow-2xl transition"
        >
          <h1 className="text-xl font-semibold text-gray-800">{e.name}</h1>
          {e.avatar && (
            <img
              className="w-24 h-24 rounded-full object-cover border-2 border-gray-200 shadow-sm"
              src={e.avatar}
              alt=""
            />
          )}
          <p className="text-gray-600">{e.phone}</p>
          <p className={e.status ? "text-green-600 font-medium" : "text-red-600 font-medium"}>
            {e.status ? "Active" : "Inactive"}
          </p>
          <div className="flex items-center gap-2 mt-2">
            <button
              className="px-4 py-1 bg-red-500 text-white rounded-lg hover:bg-red-600 transition"
              onClick={() => deleteUsers(e.id)}
            >
              Delete
            </button>
            <button
              className="px-4 py-1 bg-yellow-400 text-white rounded-lg hover:bg-yellow-500 transition"
              onClick={() => openEditModal(e)}
            >
              Edit
            </button>
          </div>
        </div>
      ))}
  </div>
</main>


      {/* Add Modal */}
      <Transition appear show={isAddOpen} as={Fragment}>
        <Dialog as="div" className="relative z-10" onClose={() => setIsAddOpen(false)}>
          <Transition.Child
            as={Fragment}
            enter="ease-out duration-300"
            enterFrom="opacity-0"
            enterTo="opacity-100"
            leave="ease-in duration-200"
            leaveFrom="opacity-100"
            leaveTo="opacity-0"
          >
            <div className="fixed inset-0 bg-black bg-opacity-30" />
          </Transition.Child>
          <div className="fixed inset-0 overflow-y-auto">
            <div className="flex min-h-full items-center justify-center p-4 text-center">
              <Transition.Child
                as={Fragment}
                enter="ease-out duration-300"
                enterFrom="opacity-0 scale-95"
                enterTo="opacity-100 scale-100"
                leave="ease-in duration-200"
                leaveFrom="opacity-100 scale-100"
                leaveTo="opacity-0 scale-95"
              >
                <Dialog.Panel className="w-full max-w-md transform overflow-hidden rounded-2xl bg-white p-6 text-left shadow-xl transition-all">
                  <Dialog.Title className="text-lg font-medium text-gray-900 mb-4">Add User</Dialog.Title>
                  <div className="flex flex-col gap-3">
                    <input type="text" placeholder="Name" value={name} onChange={(e) => setName(e.target.value)} className="border p-2 rounded" />
                    <input type="text" placeholder="Phone" value={phone} onChange={(e) => setPhone(e.target.value)} className="border p-2 rounded" />
                    <input type="text" placeholder="Avatar URL" value={avatar} onChange={(e) => setAvatar(e.target.value)} className="border p-2 rounded" />
                    <select value={status} onChange={(e) => setStatus(e.target.value === "true")} className="border p-2 rounded">
                      <option value="true">Active</option>
                      <option value="false">Inactive</option>
                    </select>
                  </div>
                  <div className="mt-4 flex justify-end gap-2">
                    <button className="px-4 py-2 bg-gray-200 rounded" onClick={() => setIsAddOpen(false)}>Cancel</button>
                    <button className="px-4 py-2 bg-blue-500 text-white rounded" onClick={handleAdd}>Add</button>
                  </div>
                </Dialog.Panel>
              </Transition.Child>
            </div>
          </div>
        </Dialog>
      </Transition>

      {/* Edit Modal */}
      <Transition appear show={isEditOpen} as={Fragment}>
        <Dialog as="div" className="relative z-10" onClose={() => setIsEditOpen(false)}>
          <Transition.Child
            as={Fragment}
            enter="ease-out duration-300"
            enterFrom="opacity-0"
            enterTo="opacity-100"
            leave="ease-in duration-200"
            leaveFrom="opacity-100"
            leaveTo="opacity-0"
          >
            <div className="fixed inset-0 bg-black bg-opacity-30" />
          </Transition.Child>
          <div className="fixed inset-0 overflow-y-auto">
            <div className="flex min-h-full items-center justify-center p-4 text-center">
              <Transition.Child
                as={Fragment}
                enter="ease-out duration-300"
                enterFrom="opacity-0 scale-95"
                enterTo="opacity-100 scale-100"
                leave="ease-in duration-200"
                leaveFrom="opacity-100 scale-100"
                leaveTo="opacity-0 scale-95"
              >
                <Dialog.Panel className="w-full max-w-md transform overflow-hidden rounded-2xl bg-white p-6 text-left shadow-xl transition-all">
                  <Dialog.Title className="text-lg font-medium text-gray-900 mb-4">Edit User</Dialog.Title>
                  <div className="flex flex-col gap-3">
                    <input type="text" placeholder="Name" value={name} onChange={(e) => setName(e.target.value)} className="border p-2 rounded" />
                    <input type="text" placeholder="Phone" value={phone} onChange={(e) => setPhone(e.target.value)} className="border p-2 rounded" />
                    <input type="text" placeholder="Avatar URL" value={avatar} onChange={(e) => setAvatar(e.target.value)} className="border p-2 rounded" />
                    <select value={status} onChange={(e) => setStatus(e.target.value === "true")} className="border p-2 rounded">
                      <option value="true">Active</option>
                      <option value="false">Inactive</option>
                    </select>
                  </div>
                  <div className="mt-4 flex justify-end gap-2">
                    <button className="px-4 py-2 bg-gray-200 rounded" onClick={() => setIsEditOpen(false)}>Cancel</button>
                    <button className="px-4 py-2 bg-blue-500 text-white rounded" onClick={handleEdit}>Save</button>
                  </div>
                </Dialog.Panel>
              </Transition.Child>
            </div>
          </div>
        </Dialog>
      </Transition>
    </>
  );
}
