import React from 'react'
import Image from 'next/image'
import coffie2 from "./images/coffie2.jpg"
import coffie3 from "./images/coffie3.jpg"

export default function HomePage() {
  return (
    <div className='p-10'>
      <h1 className='text 4xl font-bold text-green-700 text-center'>
        SAU-Coffie Cafe
      </h1>
      <h3 className='text 2xl font-bold text-green-700 text-center'>
        ยินดีต้อนรับนะครับนะครับ
      </h3>
      <hr className='my-5 mx-20'/>
      <p>
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Ratione maxime fuga voluptas tempore, deleniti voluptatum illum iusto corrupti consequatur tempora.
      </p>
      <hr className='my-5 mx-20'/>
      <Image
      src="/coffie1.jpg"
      alt='กาแฟ1 นะเว้ย'
      width={400}
      height={400}
      className='flex mx-auto'
      />
      <div className='flex my-5 gap-7 justify-center'>
        <Image
          src={coffie2}
          alt='กาแฟ2 นะครับ'
          width={400}
          height={400}
        />
        <Image
          src={coffie3}
          alt='กาแฟ3 นะค่ะ'
          width={400}
          height={400}
        />
        <Image
          src="https://cdn.pixabay.com/photo/2014/08/22/21/25/coffee-424763_640.jpg"
          alt='กาแฟ3 นะค่ะ'
          width={400}
          height={400}
        />
      </div>
      
    </div>
  )
}
