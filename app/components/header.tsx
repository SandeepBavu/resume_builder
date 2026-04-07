'use client'
import { Button } from '@/app/components/button'
import React from 'react'
import { Container } from 'react-bootstrap'

function HeaderNav() {
  return (
    <div>
        <Container className='mx-auto'>
            <div className='mainsection shadow-sm'>
            <div className='leftsection'>
                <h4><a href="">Resume AI Reviewer</a></h4>
            </div>
            <div className='rightsection'>
                    <input type="file" id="fileUpload" className="hidden" />
      <label htmlFor="fileUpload">
        <Button className='uploadresume' asChild>
          <span>Upload Resume</span>
        </Button>
      </label>
            </div>
</div>
        </Container>
        </div>
  )
}

export default HeaderNav