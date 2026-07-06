import React from 'react'
import Gallery from './_componenets/Gallery'
import myimages from '@/data/gallery.json'
const page = () => {
  return (
    <div>
      Hello Page
      <Gallery images={myimages} />
    </div>
  )
}

export default page
