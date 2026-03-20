"use client"

import { useState } from "react"
import axios from "axios"
import { useRouter } from "next/navigation"

export default function Register() {
  const router = useRouter()

  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [role, setRole] = useState("Member")

  const handleRegister = async () => {
    try {
      await axios.post("http://127.0.0.1:8000/api/register/", {
        name,
        email,
        password,
        role
      })

      alert("Registration successful")
      router.push("/login")

    } catch (err) {
      console.log(err.response?.data)
      alert("Registration failed")
    }
  }

  return (
    <div className="flex flex-col items-center justify-center h-screen gap-4">
      <h1 className="text-2xl font-bold">Register</h1>

      <input
        className="border p-2"
        placeholder="Name"
        onChange={(e) => setName(e.target.value)}
      />

      <input
        className="border p-2"
        placeholder="Email"
        onChange={(e) => setEmail(e.target.value)}
      />

      <input
        className="border p-2"
        type="password"
        placeholder="Password"
        onChange={(e) => setPassword(e.target.value)}
      />

      <select
        className="border p-2"
        onChange={(e) => setRole(e.target.value)}
      >
        <option value="Admin">Admin</option>
        <option value="Member">Member</option>
      </select>

      <button
        className="bg-green-500 text-white px-4 py-2"
        onClick={handleRegister}
      >
        Register
      </button>
    </div>
  )
}