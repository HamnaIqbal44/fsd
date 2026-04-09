import React from 'react'
import Navbar from '../components/Navbar'
import Carousal from '../components/Carousal'
import Jumbotron from '../components/Jumbotron'
import Cards from '../components/Cards'
import Progress from '../components/progress'
import Accordian from '../components/Accordian'
import Footer from '../components/Footer'

const Home = () => {
  return (
    <>
    <Navbar/>
    <Carousal/>
    <Jumbotron/>
    <Cards/>
    <Progress/>
    <Accordian/>
    <Footer/>
    </>
  )
}

export default Home