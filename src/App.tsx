import { CustomCursor } from './components/CustomCursor'
import { ParticleField } from './components/ParticleField'
import { SiteHeader } from './components/SiteHeader'
import { useLenis } from './hooks/useLenis'
import { Scene01ColdOpen } from './scenes/Scene01ColdOpen'
import { Scene02Funke } from './scenes/Scene02Funke'
import { Scene03Stack } from './scenes/Scene03Stack'
import { Scene04Portfolio } from './scenes/Scene04Portfolio'
import { Scene05Startup } from './scenes/Scene05Startup'
import { Scene06Reveal } from './scenes/Scene06Reveal'
import { Scene07Kontakt } from './scenes/Scene07Kontakt'

function App() {
  useLenis()

  return (
    <>
      <ParticleField />
      <CustomCursor />
      <SiteHeader />
      <div className="relative z-10">
        <Scene01ColdOpen />
        <Scene02Funke />
        <Scene03Stack />
        <Scene04Portfolio />
        <Scene05Startup />
        <Scene06Reveal />
        <Scene07Kontakt />
      </div>
    </>
  )
}

export default App
