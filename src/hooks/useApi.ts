"use client"

import { useState, useEffect } from "react"
import axios from "axios"

const API_BASE_URL = "https://fe-task-api.mainstack.io"

interface UseApiOptions {
  skip?: boolean
}

export function useApi<T>(endpoint: string, options?: UseApiOptions) {
  const [data, setData] = useState<T | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (options?.skip) {
      setLoading(false)
      return
    }

    const fetchData = async () => {
      try {
        setLoading(true)
        const response = await axios.get(`${API_BASE_URL}${endpoint}`)
        setData(response.data)
        setError(null)
      } catch (err) {
        setError(err instanceof Error ? err.message : "An error occurred")
        setData(null)
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [endpoint, options?.skip])

  return { data, loading, error }
}
