import News from '@/components/News'
import React from 'react'

const page = () => {
  return (
    <div className='pt-16'>
        <News
                 
                key="science"
                pageSize={22}
                country="us"
                category="science"
              />
    </div>
  )
}

export default page