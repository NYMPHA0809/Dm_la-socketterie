import { useState } from "react";
import { registerUser } from "../api/api";

export default function Register() {
  const [name,setName] = useState("");
  const [email,setEmail] = useState("");
  const [password,setPassword] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    const res = await registerUser({ name,email,password });
    console.log(res.data);
  };

  return (
    <div className="p-10 max-w-md mx-auto">
      <h1 className="text-2xl font-bold mb-4">Créer un compte</h1>
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <input type="text" placeholder="Nom" value={name} onChange={e=>setName(e.target.value)} className="border p-2"/>
        <input type="email" placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} className="border p-2"/>
        <input type="password" placeholder="Mot de passe" value={password} onChange={e=>setPassword(e.target.value)} className="border p-2"/>
        <button type="submit" className="bg-green-500 text-white py-2 rounded">S'inscrire</button>
      </form>
    </div>
  );
}
