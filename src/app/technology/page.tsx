import News from '@/components/News'
import React from 'react'

const page = () => {
  return (
    <div className='pt-16'>
         <News
                
                key="technology"
                pageSize={22}
                country="us"
                category="technology"
              />
    </div>
  )
}

export default page