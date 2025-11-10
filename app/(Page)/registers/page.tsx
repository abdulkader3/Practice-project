import Link from 'next/link'
import React from 'react'

const page = () => {
  return (
    <>


    <h1> hello world</h1>

    <button>
      <Link href={"/login"} > Login </Link>
    </button>
      
    </>
  )
}

export default page
