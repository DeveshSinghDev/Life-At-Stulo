import { useState } from 'react'
import Life from "./Components/Life"
import Believe from "./Components/Believe"
import Founder from "./Components/Founder"
import Team from "./Components/Team"
import Lifeat from "./Components/Lifeatstulo"
import Stories from "./Components/Stories"
function App(){
  return (
    <div>

    <section>
      <Life />
    </section>
    <section>
    <Believe />
    </section>
    <section>
      <Founder />
    </section>
    <section>
      <Team />
    </section>
    <Lifeat />
    <Stories />
    </div>
  )
}
export default App;