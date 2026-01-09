import { useState, useEffect } from 'react'
import Navbar from './components/Navbar'
import './App.css'

function App() {
  const [todo, setTodo] = useState("")
  const [todos, setTodos] = useState([])
  const [completedTodos, setCompletedTodos] = useState([])
  const [showCompleted, setShowCompleted] = useState(false) // 👈 new state

  // ✅ Load from localStorage
  useEffect(() => {
    try {
      const savedTodos = JSON.parse(localStorage.getItem("todos") || "[]")
      const savedCompleted = JSON.parse(localStorage.getItem("completedTodos") || "[]")
      setTodos(savedTodos)
      setCompletedTodos(savedCompleted)
    } catch (err) {
      console.error("❌ Error loading data:", err)
    }
  }, [])

  // ✅ Save todos
  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos))
  }, [todos])

  // ✅ Save completed todos
  useEffect(() => {
    localStorage.setItem("completedTodos", JSON.stringify(completedTodos))
  }, [completedTodos])

  const handleAdd = () => {
    if (todo.trim() === "") return
    const newTodo = { id: Date.now(), text: todo.trim(), completed: false }
    setTodos([...todos, newTodo])
    setTodo("")
  }

  const handleDelete = (id) => {
    setTodos(todos.filter((t) => t.id !== id))
  }

  const handleEdit = (id) => {
    const text = todos.find((t) => t.id === id)?.text
    const newText = prompt("Edit your todo:", text)
    if (newText && newText.trim() !== "") {
      setTodos(todos.map((t) => (t.id === id ? { ...t, text: newText } : t)))
    }
  }

  const handleCheckbox = (id) => {
    const todoItem = todos.find((t) => t.id === id)
    if (!todoItem) return
    todoItem.completed = true
    setTodos(todos.filter((t) => t.id !== id))
    setCompletedTodos([...completedTodos, todoItem])
  }

  const handleReAdd = (id) => {
    const todoItem = completedTodos.find((t) => t.id === id)
    if (!todoItem) return
    todoItem.completed = false
    setCompletedTodos(completedTodos.filter((t) => t.id !== id))
    setTodos([...todos, todoItem])
  }

  const handleCompletedDelete = (id) => {
    setCompletedTodos(completedTodos.filter((t) => t.id !== id))
  }

  const handleCompletedEdit = (id) => {
    const text = completedTodos.find((t) => t.id === id)?.text
    const newText = prompt("Edit your completed todo:", text)
    if (newText && newText.trim() !== "") {
      setCompletedTodos(completedTodos.map((t) => (t.id === id ? { ...t, text: newText } : t)))
    }
  }

  return (
    <>
      <Navbar />
      <div className="container mx-auto my-5 rounded-xl p-5 bg-violet-100 min-h-[80vh] shadow-lg transition-all duration-300">
        <h1 className='text-3xl font-extrabold text-violet-900 mb-6 text-center tracking-wide drop-shadow-sm'>Your ToDo's</h1>

        {/* ➕ Add Section */}
        <div className='addTodo my-5 bg-white p-5 rounded-xl shadow-md'>
          <h2 className='text-lg font-bold text-violet-800 mb-3'>Add a Todo</h2>
          <div className='flex items-center'>
            <input
              onChange={(e) => setTodo(e.target.value)}
              value={todo}
              type="text"
              placeholder='Write your todo...'
              className='w-1/2 border-2 border-violet-300 focus:border-violet-600 focus:outline-none rounded-md p-2 transition-all duration-200'
            />
            <button
              onClick={handleAdd}
              className='bg-violet-800 hover:bg-violet-950 p-2 py-1 text-sm font-bold text-white rounded-md mx-6 cursor-pointer shadow-md hover:shadow-lg transition-all duration-200'>
              Add
            </button>
          </div>
        </div>

        {/* 🟢 Active Todos */}
        <h2 className='text-lg font-bold text-violet-800 mb-3'>Your Active ToDos</h2>
        <div className='todos space-y-3'>
          {todos.length === 0 && <p className="text-gray-500 italic">No active todos...</p>}
          {todos.map((item) => (
            <div key={item.id} className='todo flex justify-between items-center bg-white p-4 rounded-lg shadow-sm hover:shadow-md transition-all duration-200'>
              <div className='flex items-center gap-3'>
                <input type="checkbox" onChange={() => handleCheckbox(item.id)} />
                <div className='text text-gray-700 font-medium'>{item.text}</div>
              </div>
              <div className='buttons flex'>
                <button onClick={() => handleEdit(item.id)} className='bg-violet-800 hover:bg-violet-950 p-2 py-1 text-sm font-bold text-white rounded-md mx-1 shadow-sm hover:shadow-md transition-all duration-200'>Edit</button>
                <button onClick={() => handleDelete(item.id)} className='bg-red-600 hover:bg-red-700 p-2 py-1 text-sm font-bold text-white rounded-md mx-1 shadow-sm hover:shadow-md transition-all duration-200'>Delete</button>
              </div>
            </div>
          ))}
        </div>

        {/* 🔘 Toggle Completed Section */}
        {completedTodos.length > 0 && (
          <div className='text-center mt-10'>
            <button
              onClick={() => setShowCompleted(!showCompleted)}
              className='bg-green-700 hover:bg-green-800 text-white font-semibold px-4 py-2 rounded-md shadow-md transition-all duration-200'>
              {showCompleted ? "Hide Completed Todos" : "Show Completed Todos"}
            </button>
          </div>
        )}

        {/* ✅ Completed Todos (Hidden/Shown via Button) */}
        {showCompleted && completedTodos.length > 0 && (
          <>
            <h2 className='text-lg font-bold text-green-800 mt-8 mb-3 text-center'>Completed ToDos</h2>
            <div className='todos space-y-3'>
              {completedTodos.map((item) => (
                <div key={item.id} className='todo flex justify-between items-center bg-green-50 p-4 rounded-lg shadow-sm hover:shadow-md transition-all duration-200'>
                  <div className='flex items-center gap-3'>
                    <input type="checkbox" checked readOnly />
                    <div className='text text-gray-500 font-medium line-through'>{item.text}</div>
                  </div>
                  <div className='buttons flex'>
                    <button onClick={() => handleCompletedEdit(item.id)} className='bg-green-600 hover:bg-green-700 p-2 py-1 text-sm font-bold text-white rounded-md mx-1 shadow-sm hover:shadow-md transition-all duration-200'>Edit</button>
                    <button onClick={() => handleReAdd(item.id)} className='bg-violet-800 hover:bg-violet-950 p-2 py-1 text-sm font-bold text-white rounded-md mx-1 shadow-sm hover:shadow-md transition-all duration-200'>Re-Add</button>
                    <button onClick={() => handleCompletedDelete(item.id)} className='bg-red-600 hover:bg-red-700 p-2 py-1 text-sm font-bold text-white rounded-md mx-1 shadow-sm hover:shadow-md transition-all duration-200'>Delete</button>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </>
  )
}

export default App
