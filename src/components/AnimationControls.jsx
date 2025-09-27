function AnimationControls({ isAnimating, animationSpeed, onToggle, onSpeedChange }) {
  const speeds = [
    { value: 'slow', label: '🐌 Slow', duration: '3s' },
    { value: 'normal', label: '🐱 Normal', duration: '2s' },
    { value: 'fast', label: '⚡ Fast', duration: '1s' }
  ]

  return (
    <div className="animation-controls">
      <div className="speed-controls">
        <label htmlFor="speed-select">Dance Speed:</label>
        <div className="speed-buttons">
          {speeds.map((speed) => (
            <button
              key={speed.value}
              className={`speed-button ${animationSpeed === speed.value ? 'active' : ''}`}
              onClick={() => onSpeedChange(speed.value)}
              disabled={!isAnimating}
            >
              {speed.label}
            </button>
          ))}
        </div>
      </div>
      
      <div className="main-controls">
        <button 
          className={`main-control-button ${isAnimating ? 'stop' : 'start'}`}
          onClick={onToggle}
        >
          {isAnimating ? '⏸️ Stop Dancing' : '▶️ Start Dancing'}
        </button>
        
        <div className="status-indicator">
          <span className={`status-dot ${isAnimating ? 'active' : 'inactive'}`}></span>
          <span className="status-text">
            {isAnimating ? `Dancing at ${animationSpeed} speed` : 'Cat is resting'}
          </span>
        </div>
      </div>
    </div>
  )
}

export default AnimationControls