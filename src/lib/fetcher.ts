export class FetchError extends Error {
  constructor(
    message: string,
    public status: number,
    public info?: unknown,
  ) {
    super(message)
  }
}

export async function fetcher<T>(url: string): Promise<T> {
  const res = await fetch(url)
  if (!res.ok) {
    const info = await res.json().catch(() => undefined)
    throw new FetchError(`Gagal memuat ${url}`, res.status, info)
  }
  return res.json() as Promise<T>
}

export async function postJson<T>(url: string, body: unknown): Promise<T> {
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  })
  const data = await res.json().catch(() => undefined)
  if (!res.ok) {
    throw new FetchError(data?.message ?? "Permintaan gagal", res.status, data)
  }
  return data as T
}
