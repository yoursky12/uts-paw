import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import useKoleksi from '../hooks/useKoleksi.js'
import './Tambah.css'

const AWAL = { judul: '', kategori: 'Kardio', tanggal: '', durasi: '', kalori: '' }

export default function Tambah() {
  const { tambah } = useKoleksi()
  const navigate = useNavigate()
  const [form, setForm] = useState(AWAL)
  const [galat, setGalat] = useState('')

  const ubah = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const simpan = async (e) => {
    e.preventDefault()
    setGalat('')
    if (form.judul.trim().length < 3) {
      setGalat('Judul wajib diisi, minimal 3 karakter.')
      return
    }
    if (!form.tanggal) {
      setGalat('Tanggal wajib diisi.')
      return
    }
    if (!form.durasi || Number(form.durasi) <= 0) {
      setGalat('Durasi wajib diisi lebih dari 0 menit.')
      return
    }
    try {
      await tambah({
        ...form,
        judul: form.judul.trim(),
        kalori: form.kalori === '' ? 0 : Number(form.kalori),
      })
      navigate('/koleksi')
    } catch (err) {
      setGalat(err.message)
    }
  }

  return (
    <form className="formulir" onSubmit={simpan} noValidate>
      <h1>Tambah Jurnal latihan Olahraga</h1>

      <label htmlFor="judul">Judul</label>
      <input id="judul" name="judul" value={form.judul} onChange={ubah} />
      {galat && <p role="alert">{galat}</p>}

      <label htmlFor="kategori">Kategori</label>
      <select id="kategori" name="kategori" value={form.kategori} onChange={ubah}>
        <option>Kardio</option>
        <option>Permainan</option>
        <option>Kelenturan</option>
        <option>Kekuatan</option>
      </select>

      <label htmlFor="tanggal">Tanggal</label>
      <input id="tanggal" name="tanggal" type="date" value={form.tanggal} onChange={ubah} />

      <label htmlFor="durasi">Durasi (menit)</label>
      <input id="durasi" name="durasi" type="number" value={form.durasi} onChange={ubah} />

      <label htmlFor="kalori">Kalori Terbakar</label>
      <input id="kalori" name="kalori" type="number" value={form.kalori} onChange={ubah} />

      <button type="submit">Simpan</button>
    </form>
  )
}
