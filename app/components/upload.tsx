'use client'

export default function Upload({ setResume }: any) {
 const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
  const file = e.target.files?.[0]
  if (!file) return

  const formData = new FormData()
  formData.append('file', file)

  try {
    const res = await fetch('/api/parse', {
      method: 'POST',
      body: formData,
    })

    // ✅ check before parsing JSON
    if (!res.ok) {
      throw new Error('Failed to parse resume')
    }

    const text = await res.text()

    // ✅ handle empty response
    if (!text) {
      throw new Error('Empty response from server')
    }

    const data = JSON.parse(text)

    setResume(data.text)
  } catch (err) {
    console.error(err)
    alert('Upload failed. Check API.')
  }
}

  return (
    <input type="file" onChange={handleUpload} />
  )
}


