import { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import { getAllArticles } from './api/strapi-service/StrapiQueries'

function App() {
  
  const { data, error, isLoading } = useQuery({
    queryKey: ['articles'], 
    queryFn: getAllArticles,
  })
  
  return (
    <>
    <h1>Raw JSON response</h1>
    <pre>
      <code>
        {JSON.stringify(data, null, 2)}
      </code>
    </pre>
    </>
  )
}

export default App
