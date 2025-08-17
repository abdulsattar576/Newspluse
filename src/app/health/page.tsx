import News from '@/components/News'
import React from 'react'

const page = () => {
  return (
    <div className='pt-16'>
        <News
               
                key="health"
                pageSize={22}
                country="us"
                category="health"
              />
    </div>
  )
}

export default page