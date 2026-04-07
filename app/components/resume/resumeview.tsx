'use client'

type Props = {
  resume: string
}

export default function ResumeView({ resume }: Props) {
  return (
     <div className="space-y-4">
      <h2 className="text-xl font-semibold">Parsed Resume</h2>
      <p className="text-sm text-gray-600 whitespace-pre-wrap">
        {resume}
      </p>
    </div>
  )
}