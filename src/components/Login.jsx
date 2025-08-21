import React, { useState } from "react";

export default function Login({ onLogin }) {
  const [mobile,setMobile]=useState("");
  const [password,setPassword]=useState("");
  
  const handleSubmit=e=>{
    e.preventDefault();
    if(mobile&&password) onLogin();
    else alert("Enter details");
  };

  return (
    <div style={{display:"flex",height:"100vh"}}>
      <div style={{flex:1,background:"url(https://picsum.photos/1000/1200) center/cover"}}></div>
      <div style={{flex:1,display:"flex",justifyContent:"center",alignItems:"center",background:"#f8fafc"}}>
        <form style={{background:"white",padding:"2rem",borderRadius:"12px",boxShadow:"0 4px 12px rgba(0,0,0,0.1)"}} onSubmit={handleSubmit}>
          <h2 style={{textAlign:"center",color:"#2563eb"}}>Login</h2>
          <input type="text" placeholder="Mobile Number" value={mobile} onChange={e=>setMobile(e.target.value)} style={{margin:"10px 0",padding:"10px",width:"100%",borderRadius:"8px",border:"1px solid #ccc"}}/>
          <input type="password" placeholder="Password" value={password} onChange={e=>setPassword(e.target.value)} style={{margin:"10px 0",padding:"10px",width:"100%",borderRadius:"8px",border:"1px solid #ccc"}}/>
          <button type="submit" style={{width:"100%",padding:"10px",background:"#2563eb",color:"white",border:"none",borderRadius:"8px"}}>Login</button>
        </form>
      </div>
    </div>
  );
}
