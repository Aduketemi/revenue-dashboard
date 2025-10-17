import { describe, it, expect, vi, beforeEach } from "vitest"
import { renderHook, waitFor } from "@testing-library/react"
import axios from "axios"
import { useApi } from "../useApi"

vi.mock("axios")

describe("useApi", () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it("returns loading state initially", () => {
    vi.mocked(axios.get).mockImplementation(() => new Promise(() => {}))
    const { result } = renderHook(() => useApi("/test"))

    expect(result.current.loading).toBe(true)
    expect(result.current.data).toBeNull()
    expect(result.current.error).toBeNull()
  })

  it("fetches data successfully", async () => {
    const mockData = { balance: 100 }
    vi.mocked(axios.get).mockResolvedValue({ data: mockData })

    const { result } = renderHook(() => useApi("/test"))

    await waitFor(() => {
      expect(result.current.loading).toBe(false)
    })

    expect(result.current.data).toEqual(mockData)
    expect(result.current.error).toBeNull()
  })

  it("handles errors", async () => {
    const mockError = new Error("API Error")
    vi.mocked(axios.get).mockRejectedValue(mockError)

    const { result } = renderHook(() => useApi("/test"))

    await waitFor(() => {
      expect(result.current.loading).toBe(false)
    })

    expect(result.current.data).toBeNull()
    expect(result.current.error).toBe("API Error")
  })

  it("skips fetch when skip option is true", () => {
    const { result } = renderHook(() => useApi("/test", { skip: true }))

    expect(result.current.loading).toBe(false)
    expect(vi.mocked(axios.get)).not.toHaveBeenCalled()
  })

  it("calls correct endpoint", async () => {
    vi.mocked(axios.get).mockResolvedValue({ data: {} })

    renderHook(() => useApi("/user"))

    await waitFor(() => {
      expect(vi.mocked(axios.get)).toHaveBeenCalledWith("https://fe-task-api.mainstack.io/user")
    })
  })
})
