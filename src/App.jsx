import Problem1 from './Problem1.jsx'
import Problem2 from './Problem2.jsx'
import Problem3 from './Problem3.jsx'
import Problem4 from './Problem4.jsx'
import './App.css'

export default function App() {
  return (
    <div className="app">
      <h1>React 작업형 평가 — 참고 정답 (4문항)</h1>

      <section className="block">
        <h2>1번 — 상태 관리 + 입력폼</h2>
        <Problem1 />
      </section>

      <section className="block">
        <h2>2번 — 리스트 렌더링 + 삭제</h2>
        <Problem2 />
      </section>

      <section className="block">
        <h2>3번 — 조건부 렌더링 (로그인)</h2>
        <Problem3 />
      </section>

      <section className="block">
        <h2>4번 — 컴포넌트 분리 + props</h2>
        <Problem4 />
      </section>
    </div>
  )
}
