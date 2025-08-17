import News from '@/components/News'
import React from 'react'

const page = () => {
  return (
    <div className='pt-16'>
        <News
             
                key="entertainment"
                pageSize={22}
                country="us"
                category="entertainment"
              />
    </div>
  )
}

export default page