'use client'

import Upload from './components/upload'
import ResumeView from './components/resume/resumeview'
import Chat from './components/chat'
import { useState } from 'react'

export default function Home() {
  const [resume, setResume] = useState<string | null>(null)

  return (
    <div className="h-screen flex flex-col">
      {/* Header */}
      <div className="h-16 border-b flex items-center justify-between px-6">
        <h1 className="font-semibold text-lg">Resume AI Reviewer</h1>
        <Upload setResume={setResume} />
      </div>

      {/* Layout */}
      <div className="flex flex-1 overflow-hidden">
        {/* Resume */}
        <div className="w-[40%] bg-gray-50 border-r p-4 overflow-y-auto">
          {resume ? <ResumeView resume={resume} /> : <p>Upload resume</p>}
        </div>

        {/* Chat */}
        <div className="w-[60%] flex flex-col">
          {resume && <Chat resume={resume} />}
        </div>
      </div>
    </div>
  )
}