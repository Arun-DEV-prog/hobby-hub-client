import React from 'react'
import FeaturedGroups from '../components/FeaturedGroups'
import WhyJoin from '../components/WhyJoin'
import CommunityHighlight from '../components/CommunityHighlight'
import IntroSection from '../components/IntroSection'

const Home = () => {
  return (
    <div>
      <IntroSection />
        <FeaturedGroups />
        <WhyJoin />
        <CommunityHighlight />
    </div>
  )
}

export default Home
