import React, { useState } from "react";
import Modal from "./Modal";

export default function Transactions() {
  const [transactions, setTransactions] = useState([
    {id:"TXN001", type:"Credit", detail:"Payment Received", status:"Success", amount:"500", date:"2025-08-01", name:"John"},
    {id:"TXN002", type:"Debit", detail:"Bill Payment", status:"Success", amount:"200", date:"2025-08-05", name:"Jane"},
    {id:"TXN003", type:"Credit", detail:"Refund", status:"Pending", amount:"300", date:"2025-08-10", name:"Alice"}
  ]);
  const [showModal, setShowModal] = useState(false);
  const [showBulk, setShowBulk] = useState(false);
  const [form, setForm] = useState({id:"",type:"",detail:"",status:"",amount:"",date:"",name:""});

  const handleChange = e => { setForm({...form,[e.target.name]: e.target.value}); };
  const handleSubmit = e => {
    e.preventDefault();
    setTransactions([...transactions, form]);
    setShowModal(false);
  };

  return (
    <div>
      <div className="header">
        <h2>Transactions</h2>
        <div>
          <button onClick={()=>setShowModal(true)}>Insert Record</button>
          <button onClick={()=>setShowBulk(true)}>Bulk Upload</button>
        </div>
      </div>
      <table>
        <thead><tr><th>ID</th><th>Type</th><th>Detail</th><th>Status</th><th>Amount</th><th>Date</th><th>Name</th></tr></thead>
        <tbody>
          {transactions.map((t,i)=>(
            <tr key={i}>
              <td>{t.id}</td><td>{t.type}</td><td>{t.detail}</td><td>{t.status}</td>
              <td>{t.amount}</td><td>{t.date}</td><td>{t.name}</td>
            </tr>
          ))}
        </tbody>
      </table>

      {showModal && (
        <Modal title="Insert Transaction" onClose={()=>setShowModal(false)}>
          <form onSubmit={handleSubmit}>
            <input name="id" placeholder="Transaction ID" value={form.id} onChange={handleChange}/>
            <input name="type" placeholder="Type" value={form.type} onChange={handleChange}/>
            <input name="detail" placeholder="Detail" value={form.detail} onChange={handleChange}/>
            <input name="status" placeholder="Status" value={form.status} onChange={handleChange}/>
            <input name="amount" placeholder="Amount" value={form.amount} onChange={handleChange}/>
            <input name="date" placeholder="Date" value={form.date} onChange={handleChange}/>
            <input name="name" placeholder="Transaction Name" value={form.name} onChange={handleChange}/>
            <div className="modal-buttons"><button type="submit">Submit</button></div>
          </form>
        </Modal>
      )}

      {showBulk && (
        <Modal title="Bulk Upload" onClose={()=>setShowBulk(false)}>
          <form>
            <select name="user">
              <option>Select User</option>
              <option>John</option>
              <option>Jane</option>
            </select>
            <div className="upload-area"><input type="file" accept=".csv" /></div>
            <div className="modal-buttons"><button type="submit">Upload</button></div>
          </form>
        </Modal>
      )}
    </div>
  );
}
