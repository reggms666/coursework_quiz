import { useState } from 'react'

import type { ScoreRecord } from '../types'
import './Scoreboard.css'

export const Scoreboard = ({ records }: { records: ScoreRecord[] }) => {
  const [filter, setFilter] = useState<string>('all')

  const uniqueQuizzes = Array.from(new Set(records.map(r => r.quizTitle)))

  const filteredRecords = filter === 'all' 
    ? records 
    : records.filter(r => r.quizTitle === filter)

  return (
    <div>
      <div className="scoreboard-filter">
        <label htmlFor="quiz-filter">Фильтр по викторине:</label>
        <select 
          id="quiz-filter" 
          value={filter} 
          onChange={(e) => setFilter(e.target.value)}
        >
          <option value="all">Все викторины</option>
          {uniqueQuizzes.map(title => (
            <option key={title} value={title}>{title}</option>
          ))}
        </select>
      </div>

      {filteredRecords.length === 0 ? (
        <p className="empty">Пока нет рекордов для этой викторины. Станьте первым!</p>
      ) : (
        <table className="scoreboard">
          <thead>
            <tr>
              <th>#</th>
              <th>Игрок</th>
              <th>Викторина</th>
              <th>Счет</th>
              <th>Дата</th>
            </tr>
          </thead>
          <tbody>
            {filteredRecords.sort((a, b) => b.score - a.score).map((r, i) => (
              <tr key={r.id}>
                <td>{i + 1}</td>
                <td>{r.player}</td>
                <td>{r.quizTitle}</td>
                <td className="score">{r.score}</td>
                <td>{r.date}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  )
}