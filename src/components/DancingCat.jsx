import catSvg from '../assets/images/cat.svg'
import { useAnimation } from '../hooks/useAnimation'
import AnimationControls from './AnimationControls'
import '../styles/animations.css'

function DancingCat() {
  const { 
    isAnimating, 
    animationSpeed, 
    toggleAnimation, 
    changeSpeed 
  } = useAnimation()

  const getAnimationClass = () => {
    if (!isAnimating) return ''
    return `dancing dancing-${animationSpeed}`
  }

  return (
    <div className="dancing-cat-container">
      <div className={`cat-wrapper ${getAnimationClass()}`}>
        <img 
          src={catSvg} 
          alt="Dancing Cat" 
          className="cat-image"
          style={{
            animationDuration: isAnimating ? 
              animationSpeed === 'slow' ? '3s' : 
              animationSpeed === 'fast' ? '1s' : '2s' 
              : undefined
          }}
        />
      </div>
      
      <AnimationControls
        isAnimating={isAnimating}
        animationSpeed={animationSpeed}
        onToggle={toggleAnimation}
        onSpeedChange={changeSpeed}
      />
    </div>
  )
}

export default DancingCat