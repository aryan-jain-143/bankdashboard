import React, { useState } from "react";
import Modal from "./Modal";
import { toast } from "react-toastify";

export default function Users() {
  const [users, setUsers] = useState([
    { name: "John Doe", crn: "CRN001", account: "123456", ifsc: "IFSC001", upi: "john@upi", contact: "9876543210", pin: "1234" },
    { name: "Jane Smith", crn: "CRN002", account: "654321", ifsc: "IFSC002", upi: "jane@upi", contact: "9876501234", pin: "5678" }
  ]);

  const [showModal, setShowModal] = useState(false);
  const [editingIndex, setEditingIndex] = useState(null);
  const [form, setForm] = useState({ name: "", crn: "", account: "", ifsc: "", upi: "", contact: "", pin: "", qr: null });

  const handleChange = e => {
    const { name, value, files } = e.target;
    setForm({ ...form, [name]: files ? files[0] : value });
  };

  const handleSubmit = e => {
    e.preventDefault();
    if (editingIndex !== null) {
      const updatedUsers = [...users];
      updatedUsers[editingIndex] = form;
      setUsers(updatedUsers);
      toast.success("User updated successfully ✅");
    } else {
      setUsers([...users, form]);
      toast.success("User added successfully 🎉");
    }
    setShowModal(false);
    setEditingIndex(null);
    setForm({ name: "", crn: "", account: "", ifsc: "", upi: "", contact: "", pin: "", qr: null });
  };

  const handleEdit = index => {
    setEditingIndex(index);
    setForm(users[index]);
    setShowModal(true);
  };

  const handleDelete = index => {
    if (window.confirm("Are you sure you want to delete this user?")) {
      const updatedUsers = users.filter((_, i) => i !== index);
      setUsers(updatedUsers);
      toast.error("User deleted ❌");
    }
  };

  return (
    <div>
      <div className="header">
        <h2>Users</h2>
        <button onClick={() => setShowModal(true)}>Add User</button>
      </div>
      <table>
        <thead>
          <tr><th>Name</th><th>CRN</th><th>Account</th><th>IFSC</th><th>UPI</th><th>Contact</th><th>Actions</th></tr>
        </thead>
        <tbody>
          {users.map((u, i) => (
            <tr key={i}>
              <td>{u.name}</td>
              <td>{u.crn}</td>
              <td>{u.account}</td>
              <td>{u.ifsc}</td>
              <td>{u.upi}</td>
              <td>{u.contact}</td>
              <td className="actions">
                <button onClick={() => handleEdit(i)}>Edit</button>
                <button onClick={() => handleDelete(i)}>Delete</button>
              </td>
            </tr>
          ))}
          {users.length === 0 && <tr><td colSpan="7">No users yet</td></tr>}
        </tbody>
      </table>

      {showModal && (
        <Modal title={editingIndex !== null ? "Edit User" : "Add User"} onClose={() => setShowModal(false)}>
          <form onSubmit={handleSubmit}>
            <input name="name" placeholder="Customer Name" value={form.name} onChange={handleChange} required />
            <input name="crn" placeholder="CRN" value={form.crn} onChange={handleChange} required />
            <input name="account" placeholder="Account No." value={form.account} onChange={handleChange} required />
            <input name="ifsc" placeholder="IFSC Code" value={form.ifsc} onChange={handleChange} required />
            <input name="upi" placeholder="UPI ID" value={form.upi} onChange={handleChange} required />
            <input name="contact" placeholder="Contact No." value={form.contact} onChange={handleChange} required />
            <input name="pin" placeholder="Login PIN" value={form.pin} onChange={handleChange} required />
            <div className="upload-area">
              <input type="file" name="qr" onChange={handleChange} />
            </div>
            <div className="modal-buttons"><button type="submit">{editingIndex !== null ? "Update" : "Submit"}</button></div>
          </form>
        </Modal>
      )}
    </div>
  );
}
