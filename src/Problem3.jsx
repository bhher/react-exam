import { useState } from 'react'

/** 3번: 조건부 렌더링 — 로그인 boolean 토글 */
export default function Problem3() {
  const [isLoggedIn, setIsLoggedIn] = useState(false)

  return (
    <div>
      <button
        type="button"
        onClick={() => setIsLoggedIn((v) => !v)}
      >
        {isLoggedIn ? '로그아웃' : '로그인'}
      </button>
      <p style={{ marginTop: 12 }}>
        {isLoggedIn ? '환영합니다' : '로그인이 필요합니다'}
      </p>
    </div>
  )
}
