import React from 'react'
import { Kanit, Krub } from "next/font/google"
import localFont from "next/font/local"

const highem = localFont({
  src: "./../fonts/High Empathy.ttf",
})

const kanit = Kanit({
  subsets: ["latin"],  
  weight: ["400"]
});

const krub = Krub({
  subsets: ["latin"],  
  weight: ["500"]
});

export default function Page() {
  return (
    <div>
        <h1>About Page</h1>
        <h3 className={kanit.className}>เกี่ยวกับ</h3>
        <h3 className={krub.className}>สวัสดีครับน้อง</h3>
        <hr />
        <p className={highem.className}>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Facere beatae eligendi fugit, ipsa reiciendis voluptates omnis quae exercitationem rerum praesentium?</p>
    </div>
  )
}
