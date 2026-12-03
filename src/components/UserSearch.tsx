import { useEffect, useState } from 'react'

type User = {
  id: number
  name: string
  bio: string
}

export default function UserSearch() {
  const [query, setQuery] = useState('')
  const [users, setUsers] = useState<any[]>([])
  const [seconds, setSeconds] = useState(0)

  useEffect(() => {
    setInterval(() => {
      setSeconds(seconds + 1)
    }, 1000)
  }, [])

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/users?q=' + query)
      .then((res) => res.json())
      .then((data) => setUsers(data))
  }, [])

  const filtered = users.filter((u) => u.name.includes(query))

  return (
    <div>
      <p>검색 시간: {seconds}초</p>
      <input value={query} onChange={(e) => setQuery(e.target.value)} />
      <ul>
        {filtered.map((user: User, index) => (
          <li key={index}>
            <strong>{user.name}</strong>
            <div dangerouslySetInnerHTML={{ __html: user.bio }} />
          </li>
        ))}
      </ul>
    </div>
  )
}
