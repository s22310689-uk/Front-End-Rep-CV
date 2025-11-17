import { useState } from 'react'
import './App.css'
import * as Component from './Components'


function App() {
  const [count, setCount] = useState(0)

  return (
  <div className="flex h-screen">

    {/* Sidebar */}
    <aside className="w-64 bg-gray-900 text-white p-4">
      <Component.Profile_heading />
      <Component.Heading_1 properties="mt-4 text-xl/7 font-semibold tracking-tight text-white" text="Contact Info" />

      <Component.Icon properties={"mt-1 size-6"} img_src={"Icons/smartphone-call.png"}/>
      <Component.paragraph text="+62-824-6784-7981" properties="ml-8 -mt-6.5"></Component.paragraph>

      <Component.Icon properties={"mt-2 size-6"} img_src={"Icons/mail.png"}/>
      <Component.paragraph text="joshuatulangi06@gmail.com" properties="text-sm ml-8 -mt-6"></Component.paragraph>

      <Component.Heading_1 properties="bg-white mt-10 text-xl/7 font-semibold tracking-tight text-center text-gray-900" text="H O B B I E S" />
      <Component.Icon properties={"mt-2 ml-10 size-15"} img_src={"Icons/games.png"}/>
      <Component.Icon properties={"-mt-15 ml-30 size-15"} img_src={"Icons/admin.png"}/>
      <Component.Icon properties={"-mt-2 ml-20 size-15"} img_src={"Icons/code.png"}/>

    </aside>    

    <main className="flex-1 bg-gray-400 p-8">
    {/* Example: Use your components */}
    <Component.Heading_1 text="About me" properties="w-75 block pl-10 bg-gray-900 rounded-xl text-3xl font-bold text-indigo-400"/>
    
    <Component.paragraph text=
    "I'm a college student studying in an Adventist University of Klabat" 
    properties="mt-2 text-1sm"/>
    <Component.paragraph text="located in Manado. I have an interest of tweaking things. I love" properties="-mt-1 text-1sm"/>
    <Component.paragraph text="gaming, and programming, and messing with the terminal" properties="-mt-1 text-1sm"/>

    <Component.Heading_1 text="Education" properties="mt-20 w-75 block pl-10 bg-gray-900 rounded-xl text-3xl font-bold text-indigo-400"/>
    <Component.Icon properties={" bg-gray-900 mt-6 ml-2 size-11.5 rounded-2xl"} img_src={"Icons/mortarboard.png"}/>
    <Component.paragraph text="Student in University of Klabat, Manado" properties="font-bold -mt-9  ml-18 text-sm"/>
    
    <Component.Heading_1 text="Skills" properties="mt-20 w-75 block pl-10 bg-gray-900 rounded-xl text-3xl font-bold text-indigo-400"/>
    
    <p className="text-sm mt-5">
  <span className="text-sm font-bold">MySQL.</span><span className='block'> Able to design tables, write basic queries, manage databases, and perform CRUD operations.</span>
</p>

<p className="text-sm mt-1">
  <span className="text-sm font-bold">Excel.</span><span className='block'> Experienced with formulas, data organization, filtering, and creating basic charts for analysis.</span>
</p>

<p className="text-sm mt-1">
  <span className=" font-bold">Word.</span><span className='block'> Skilled in formatting documents, creating reports, using styles, and preparing professional layouts.</span>
</p>



  </main>
    

  </div>
  )
}

export default App
