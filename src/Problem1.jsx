import { useState } from 'react'

/** 1번: 상태 관리 + 입력폼 — 이름·나이, 버튼 클릭 시 출력, 빈 값 시 안내 */
export default function Problem1() {
  const [name, setName] = useState('')
  const [age, setAge] = useState('')
  const [output, setOutput] = useState(null)

  const handleClick = () => {
    const n = name.trim()
    const a = age.trim()
    if (!n || !a) {
      setOutput({ type: 'error', text: '값을 입력하세요' })
      return
    }
    setOutput({ type: 'ok', name: n, age: a })
  }

  return (
    <div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8, maxWidth: 280 }}>
        <label>
          이름{' '}
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="이름"
          />
        </label>
        <label>
          나이{' '}
          <input
            type="text"
            inputMode="numeric"
            value={age}
            onChange={(e) => setAge(e.target.value)}
            placeholder="나이"
          />
        </label>
        <button type="button" onClick={handleClick}>
          확인
        </button>
      </div>
      <div style={{ marginTop: 16 }}>
        {output?.type === 'error' && <p>{output.text}</p>}
        {output?.type === 'ok' && (
          <>
            <p>이름: {output.name}</p>
            <p>나이: {output.age}</p>
          </>
        )}
      </div>
    </div>
  )
}
