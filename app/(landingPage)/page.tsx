'use client';

import React, { useState } from 'react'
import Header from '@/components/landingPage/header';

const page = () => {
  const [showPublicHome, setShowPublicHome] = useState(true)
  return (
    <div>
      <Header onEnterApp={() => setShowPublicHome(false)} />    
    </div>
  )
}

export default page