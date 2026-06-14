import { useState } from 'react'

import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Card from './components/Card'

function App() {


  return (
    <>
      <Navbar />
      <div
        className="Cards"
        style={{
        
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          margin: "100px",
         
        }}
      >
        <Card
          title="Hello There!"
          desc="Lorem ipsum dolor sit amet consectetur adipisicing elit. Enim, ipsam quia! Ad odit neque natus, fugiat veniam rerum voluptatum"
          btn="Wanna start?"
        />
        <Card
          title="My Name is Saraa! how are you?"
          desc="tetur adipisicing elit. Enim, ipsam quia! Ad odit neque natus, fugiat veniam rerum voluptatum voluptatem commodi reprehenderit itaque libero laborum deleniti, sed inventore nihil maxime necessitatibus ullam ipsa accusantium optio vero earum aliquam laudantium hic." btn="Get started now!"
        />
        <Card  title="code with sara" desc="You wanna be a pro web developer? dont wait for right time,this is your right time" btn="Dont think twice!"/>
      </div>

      <Footer />
    </>
  );
}

export default App
