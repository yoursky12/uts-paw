import { useEffect, useState } from 'react'
import { KoleksiContext } from './KoleksiContext.js'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000'

export function KoleksiProvider({ children }) {
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    async function muat() {
      try {
        const res = await fetch(`${API_URL}/item`)
        if (!res.ok) throw new Error(`Gagal memuat data (status ${res.status})`)
        setItems(await res.json())
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }
    muat()
  }, [])

  const tambah = async (item) => {
    const res = await fetch(`${API_URL}/item`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        judul: item.judul,
        kategori: item.kategori,
        tanggal: item.tanggal,
        durasi: Number(item.durasi),
        kalori: Number(item.kalori),
      }),
    })
    const data = await res.json()
    if (!res.ok) {
      const pesan = Array.isArray(data.detail)
        ? data.detail.map((d) => `${d.loc?.slice(-1)[0]}: ${d.msg}`).join('; ')
        : data.detail || `Gagal menambah data (status ${res.status})`
      throw new Error(pesan)
    }
    setItems((lama) => [...lama, data])
    return data
  }

  const ubah = async (id, item) => {
    const res = await fetch(`${API_URL}/item/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        judul: item.judul,
        kategori: item.kategori,
        tanggal: item.tanggal,
        durasi: Number(item.durasi),
        kalori: Number(item.kalori),
      }),
    })
    const data = await res.json()
    if (!res.ok) {
      throw new Error(data.detail || `Gagal mengubah data (status ${res.status})`)
    }
    setItems((lama) => lama.map((x) => (String(x.id) === String(id) ? data : x)))
    return data
  }

  const hapus = async (id) => {
    const res = await fetch(`${API_URL}/item/${id}`, { method: 'DELETE' })
    if (!res.ok && res.status !== 204) {
      throw new Error(`Gagal menghapus data (status ${res.status})`)
    }
    setItems((lama) => lama.filter((item) => String(item.id) !== String(id)))
  }

  return (
    <KoleksiContext.Provider value={{ items, loading, error, tambah, ubah, hapus }}>
      {children}
    </KoleksiContext.Provider>
  )
}
