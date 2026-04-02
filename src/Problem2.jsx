import { useRef, useState } from 'react'

/** 2번: Todo — 입력·추가, map 목록, 항목별 삭제 */
export default function Problem2() {
  const [text, setText] = useState('')
  const [todos, setTodos] = useState([])
  const nextId = useRef(1)

  const add = () => {
    const t = text.trim()
    if (!t) return
    const id = nextId.current++
    setTodos((prev) => [...prev, { id, label: t }])
    setText('')
  }

  const remove = (id) => {
    setTodos((prev) => prev.filter((item) => item.id !== id))
  }

  return (
    <div>
      <div style={{ display: 'flex', gap: 8, marginBottom: 12 }}>
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="할 일"
        />
        <button type="button" onClick={add}>
          추가
        </button>
      </div>
      <ul style={{ margin: 0, paddingLeft: 20 }}>
        {todos.map((item) => (
          <li key={item.id} style={{ marginBottom: 6 }}>
            {item.label}{' '}
            <button type="button" onClick={() => remove(item.id)}>
              삭제
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}
