"use client"

import { useEffect, useState } from "react"
import axios from "axios"

export default function Dashboard() {
  const [userId, setUserId] = useState("")
  const [teamName, setTeamName] = useState("")
  const [teamId, setTeamId] = useState("")

  const [memberId, setMemberId] = useState("")
  const [title, setTitle] = useState("")
  const [assignedTo, setAssignedTo] = useState("")

  const [taskId, setTaskId] = useState("")
  const [activities, setActivities] = useState([])

  useEffect(() => {
    const id = localStorage.getItem("user_id")
    if (!id) {
      alert("Please login first")
      window.location.href = "/login"
    } else {
      setUserId(id)
    }
  }, [])

  // 🔹 Create Team
  const createTeam = async () => {
    try {
      const res = await axios.post("http://127.0.0.1:8000/api/create-team/", {
        user_id: userId,
        team_name: teamName
      })

      setTeamId(res.data.team_id)
      alert("Team created")

    } catch (err) {
      console.log(err.response?.data)
      alert("Error creating team")
    }
  }

  // 🔹 Add Member
  const addMember = async () => {
    try {
      await axios.post("http://127.0.0.1:8000/api/add-member/", {
        user_id: userId,
        team_id: teamId,
        member_id: memberId
      })

      alert("Member added")

    } catch (err) {
      console.log(err.response?.data)
      alert("Error adding member")
    }
  }

  // 🔹 Create Task
  const createTask = async () => {
    console.log("TEAM ID:", teamId)
    console.log("TITLE:", title)
    console.log("ASSIGNED TO:", assignedTo)

    try {
      await axios.post("http://127.0.0.1:8000/api/create-task/", {
        title: title,
        description: "default task",
        team_id: teamId,
        assigned_to: assignedTo
      })

      alert("Task created")

    } catch (err) {
      console.log(err.response?.data)
      alert("Error creating task")
    }
  }

  const getActivity = async () => {
  try {
    const res = await axios.get(
      `http://127.0.0.1:8000/api/activity/${taskId}/`
    )
    setActivities(res.data)

  } catch (err) {
    console.log(err.response?.data)
    alert("Error fetching activity")
  }
}
  

  return (
    
    <div className="p-10">
      <h1 className="text-2xl font-bold mb-4">Dashboard</h1>

      <p>User ID: {userId}</p>

      {/* Create Team */}
      <div className="mt-5">
        <h2 className="text-xl">Create Team</h2>

        <input
          className="border p-2 mt-2"
          placeholder="Team Name"
          onChange={(e) => setTeamName(e.target.value)}
        />

        <button
          className="bg-blue-500 text-white px-4 py-2 ml-2"
          onClick={createTeam}
        >
          Create
        </button>

        {teamId && <p className="mt-2">Team ID: {teamId}</p>}
      </div>

      {/* Add Member */}
      <div className="mt-5">
        <h2 className="text-xl">Add Member</h2>

        <input
          className="border p-2 mt-2"
          placeholder="Member User ID"
          onChange={(e) => setMemberId(e.target.value)}
        />

        <button
          className="bg-green-500 text-white px-4 py-2 ml-2"
          onClick={addMember}
        >
          Add
        </button>
      </div>

      {/* Create Task */}
      <div className="mt-5">
        <h2 className="text-xl">Create Task</h2>

        <input
          className="border p-2 mt-2"
          placeholder="Task Title"
          onChange={(e) => setTitle(e.target.value)}
        />

        <input
          className="border p-2 mt-2 ml-2"
          placeholder="Assign To (User ID)"
          onChange={(e) => setAssignedTo(e.target.value)}
        />

        <button
          className="bg-purple-500 text-white px-4 py-2 ml-2"
          onClick={createTask}
        >
          Create Task
        </button>
      </div>

      {/* View Activity */}
      <div className="mt-5">
        <h2 className="text-xl">View Activity</h2>

        <input
          className="border p-2 mt-2"
          placeholder="Enter Task ID"
          onChange={(e) => setTaskId(e.target.value)}
        />

        <button
          className="bg-yellow-500 text-white px-4 py-2 ml-2"
          onClick={getActivity}
        >
          Get Activity
        </button>

        <div className="mt-3">
          {activities.map((a, i) => (
            <div key={i} className="border p-2 mt-2">
              <p><b>{a.action}</b></p>
              <p>{a.message}</p>
              <p className="text-sm">{a.time}</p>
            </div>
          ))}
        </div>
      </div>
      
    </div>

      
  )
}