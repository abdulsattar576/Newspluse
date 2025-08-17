import News from '@/components/News'
import React from 'react'

const page = () => {
  return (
    <div className='pt-16'>
        <News
         key="business"
                pageSize={22}
                country="us"
                category="business"
        />
    </div>
  )
}

export default page