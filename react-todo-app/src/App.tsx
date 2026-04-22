import { useState } from 'react'
import './App.css'

function App() {
  const [todo, setTodo] = useState<any>([]);
  const [query, setQuery] = useState('');

  const addItemToList = (e) => {
    e.preventDefault();
    if (!query) return;
    if (todo.some(item => item.text.toLowerCase() === query.toLowerCase())) return;
    setTodo([...todo, { text: query, completed: false }]);
    setQuery('');
  }

  return (
    <>
      <section id="center">
        <div className="todo-app">
          <h1>To Do List</h1>
          <form onSubmit={addItemToList} action={"false"}>
            <input type="text" placeholder="Add a todo" value={query} onChange={(e) => setQuery(e.target.value)} />
            <button type="submit">Add</button>
          </form>
          <ul>
            {todo.length === 0 && (
              <p className="empty-state">No todos yet — add one above!</p>
            )}
            {todo.map(item => {
              return (
                <li key={item.text} className={item.completed ? 'completed-item' : ''}>
                  {item.completed ? <span>Done</span> : <span>Pending</span>}
                  <span>{item.text}</span>
                  <input type="checkbox" checked={item.completed} name="completed" onChange={() => {
                    setTodo(todo.map(t => t.text === item.text ? { ...t, completed: !t.completed } : t));
                  }}/>
                </li>
              )
            })}
          </ul>
        </div>
      </section>
    </>
  )
}

export default App
