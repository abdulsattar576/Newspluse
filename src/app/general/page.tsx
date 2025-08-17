import News from '@/components/News'
import React from 'react'

const page = () => {
  return (
    <div className='pt-16'>
        <News
               
                key="general"
                pageSize={22}
                country="us"
                category="general"
              />
    </div>
  )
}

export default page