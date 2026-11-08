import Hero from './components/hero/Hero'
import StarSerpent from './components/StarSerpent'
import StarCursor from './components/StarCursor'
import Portfolio from './components/sections/Portfolio'
import IndividualVideos from './components/sections/IndividualVideos'
import VideoCollections from './components/sections/VideoCollections'
import Story from './components/sections/Story'
import Beliefs from './components/sections/Beliefs'
import Services from './components/sections/Services'
import Process from './components/sections/Process'
import BeforeAI from './components/sections/BeforeAI'
import Contact from './components/sections/Contact'

function App() {
  return (
    <>
      <StarSerpent />
      <StarCursor />
      <Hero />
      <Portfolio />
      <IndividualVideos />
      <VideoCollections />
      <Story />
      <Beliefs />
      <Services />
      <Process />
      <BeforeAI />
      <Contact />
    </>
  )
}

export default App
