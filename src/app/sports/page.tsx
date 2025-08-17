import News from '@/components/News'
import React from 'react'

const page = () => {
  return (
    <div className='pt-16'>
        <News
                 
                key="sports"
                pageSize={22}
                country="us"
                category="sports"/>
    </div>
  )
}

export default page