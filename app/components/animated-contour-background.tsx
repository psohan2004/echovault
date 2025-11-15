'use client'

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'

interface TopographicLayer {
  id: number
  elevation: number
  paths: string[]
  opacity: number
  animationDuration: number
  delay: number
}

export function AnimatedContourBackground() {
  const [windowSize, setWindowSize] = useState({ width: 0, height: 0 })
  const [topographicLayers, setTopographicLayers] = useState<TopographicLayer[]>([])

  // New color palette as requested
  const colors = {
    background: '#080B38',
    backgroundAlt: '#133155',
    accent: '#522377',
    shadows: '#36195B',
    hover: '#254D70',
    contourLines: '#ffffff',
    contourLinesAlt: '#f8f9fa',
    contourLinesSoft: '#e9ecef'
  }

  useEffect(() => {
    // Set initial window size
    const updateSize = () => {
      setWindowSize({
        width: window.innerWidth,
        height: window.innerHeight
      })
    }

    updateSize()
    window.addEventListener('resize', updateSize)
    return () => window.removeEventListener('resize', updateSize)
  }, [])

  useEffect(() => {
    if (windowSize.width === 0) return

    // Generate topographic layers
    const generateTopographicLayers = () => {
      const layers: TopographicLayer[] = []
      const elevations = [100, 200, 300, 400, 500, 600, 700, 800, 900, 1000]
      
      elevations.forEach((elevation, index) => {
        const paths = generateTopographicPaths(elevation, windowSize.width, windowSize.height)
        
        layers.push({
          id: index,
          elevation,
          paths,
          opacity: 0.08 + (index * 0.02), // Gradient opacity from 0.08 to 0.26
          animationDuration: 40 + Math.random() * 30, // 40-70 seconds
          delay: Math.random() * 15 // 0-15 second delay
        })
      })

      setTopographicLayers(layers)
    }

    generateTopographicLayers()
  }, [windowSize])

  // Generate topographic contour paths based on elevation
  const generateTopographicPaths = (elevation: number, screenWidth: number, screenHeight: number) => {
    const paths: string[] = []
    const numContours = 2 + Math.floor(Math.random() * 3) // 2-5 contours per elevation
    
    for (let i = 0; i < numContours; i++) {
      const centerX = (Math.random() * 0.6 + 0.2) * screenWidth // Center 20-80% of screen
      const centerY = (Math.random() * 0.6 + 0.2) * screenHeight // Center 20-80% of screen
      const radiusX = (elevation / 10) + Math.random() * 100 // Variable radius based on elevation
      const radiusY = (elevation / 12) + Math.random() * 80
      
      paths.push(generateOrganicContour(centerX, centerY, radiusX, radiusY, elevation))
    }
    
    return paths
  }

  // Generate organic contour shape with natural variations
  const generateOrganicContour = (centerX: number, centerY: number, radiusX: number, radiusY: number, elevation: number) => {
    const points = []
    const numPoints = 16 + Math.floor(Math.random() * 16) // 16-32 points for smooth organic curves
    
    for (let i = 0; i <= numPoints; i++) {
      const angle = (i / numPoints) * Math.PI * 2
      
      // Add natural variations to create organic shapes
      const noiseScale = elevation / 5000 // Smaller variations for higher elevations
      const noise1 = Math.sin(angle * 3) * noiseScale * 30
      const noise2 = Math.cos(angle * 5) * noiseScale * 20
      const noise3 = Math.sin(angle * 7) * noiseScale * 15
      
      const x = centerX + Math.cos(angle) * (radiusX + noise1 + noise2 + noise3)
      const y = centerY + Math.sin(angle) * (radiusY + noise1 * 0.8 + noise2 * 0.6 + noise3 * 0.4)
      
      points.push({ x, y })
    }

    // Create smooth closed curve using cubic bezier
    let pathData = `M ${points[0].x} ${points[0].y}`
    
    for (let i = 1; i < points.length; i++) {
      const prev = points[i - 1]
      const curr = points[i]
      const next = points[(i + 1) % points.length]
      
      const cp1x = prev.x + (curr.x - prev.x) * 0.4
      const cp1y = prev.y + (curr.y - prev.y) * 0.4
      const cp2x = curr.x - (next.x - curr.x) * 0.4
      const cp2y = curr.y - (next.y - curr.y) * 0.4
      
      pathData += ` C ${cp1x} ${cp1y}, ${cp2x} ${cp2y}, ${curr.x} ${curr.y}`
    }
    
    // Close the path
    const first = points[0]
    const last = points[points.length - 1]
    const cp1x = last.x + (first.x - last.x) * 0.4
    const cp1y = last.y + (first.y - last.y) * 0.4
    const cp2x = first.x - (points[1].x - first.x) * 0.4
    const cp2y = first.y - (points[1].y - first.y) * 0.4
    
    pathData += ` C ${cp1x} ${cp1y}, ${cp2x} ${cp2y}, ${first.x} ${first.y} Z`
    
    return pathData
  }

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {/* Base gradient background with new color palette */}
      <div 
        className="absolute inset-0"
        style={{
          background: `radial-gradient(ellipse at center, ${colors.background} 0%, ${colors.backgroundAlt} 100%)`
        }}
      />
      
      {/* Secondary gradient overlay */}
      <div 
        className="absolute inset-0"
        style={{
          background: `linear-gradient(135deg, ${colors.shadows}30 0%, transparent 50%, ${colors.hover}20 100%)`
        }}
      />
      
      {/* Animated topographic contour lines */}
      <svg
        className="absolute inset-0 w-full h-full"
        viewBox={`0 0 ${windowSize.width} ${windowSize.height}`}
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          {/* Gradient definitions for contour lines */}
          {topographicLayers.map((layer) => (
            <linearGradient
              key={`gradient-${layer.id}`}
              id={`topo-gradient-${layer.id}`}
              x1="0%"
              y1="0%"
              x2="100%"
              y2="100%"
            >
              <stop offset="0%" stopColor={colors.contourLines} stopOpacity="0" />
              <stop offset="25%" stopColor={colors.contourLines} stopOpacity={layer.opacity} />
              <stop offset="75%" stopColor={colors.contourLinesAlt} stopOpacity={layer.opacity * 0.8} />
              <stop offset="100%" stopColor={colors.contourLinesSoft} stopOpacity="0" />
            </linearGradient>
          ))}
          
          {/* Glow filter for contour lines */}
          <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="2" result="coloredBlur"/>
            <feMerge> 
              <feMergeNode in="coloredBlur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
        </defs>
        
        {topographicLayers.map((layer) => (
          <g key={layer.id}>
            {layer.paths.map((path, pathIndex) => (
              <motion.path
                key={`${layer.id}-${pathIndex}`}
                d={path}
                fill="none"
                stroke={`url(#topo-gradient-${layer.id})`}
                strokeWidth="1.5"
                filter="url(#glow)"
                initial={{ 
                  pathLength: 0,
                  opacity: 0
                }}
                animate={{ 
                  pathLength: [0, 1, 1, 0.8, 1],
                  opacity: [0, layer.opacity, layer.opacity * 0.8, layer.opacity, layer.opacity * 0.6],
                  scale: [1, 1.002, 1, 1.001, 1]
                }}
                transition={{
                  duration: layer.animationDuration,
                  delay: layer.delay + (pathIndex * 2),
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
                style={{
                  transformOrigin: 'center',
                  filter: `drop-shadow(0 0 8px ${colors.contourLines}15)`
                }}
              />
            ))}
          </g>
        ))}
      </svg>

      {/* Floating topographic elevation markers */}
      <div className="absolute inset-0">
        {[...Array(8)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full"
            style={{
              background: `radial-gradient(circle, ${colors.accent}20 0%, transparent 60%)`,
              width: `${60 + Math.random() * 100}px`,
              height: `${60 + Math.random() * 100}px`,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            initial={{ 
              scale: 0,
              opacity: 0
            }}
            animate={{ 
              scale: [0, 1.1, 1, 1.05, 1],
              opacity: [0, 0.4, 0.2, 0.3, 0.15],
              x: [0, 20, -15, 25, 0],
              y: [0, -15, 10, -20, 0]
            }}
            transition={{
              duration: 35 + i * 5,
              delay: i * 4,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
        ))}
      </div>

      {/* Depth layers with atmospheric perspective */}
      <motion.div
        className="absolute inset-0"
        initial={{ opacity: 0 }}
        animate={{ opacity: [0, 0.15, 0.08, 0.12, 0] }}
        transition={{
          duration: 45,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        style={{
          background: `radial-gradient(ellipse at 25% 75%, ${colors.hover}25 0%, transparent 70%)`
        }}
      />
      
      <motion.div
        className="absolute inset-0"
        initial={{ opacity: 0 }}
        animate={{ opacity: [0, 0.1, 0.18, 0.08, 0] }}
        transition={{
          duration: 50,
          delay: 8,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        style={{
          background: `radial-gradient(ellipse at 75% 25%, ${colors.shadows}20 0%, transparent 60%)`
        }}
      />

      {/* Subtle flowing elevation lines */}
      <div className="absolute inset-0">
        {[...Array(5)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute h-px"
            style={{
              background: `linear-gradient(to right, transparent, ${colors.contourLines}15, ${colors.contourLinesAlt}25, transparent)`,
              top: `${10 + i * 18}%`,
              left: '-40%',
              width: '180%',
              transform: `rotate(${-2 + i * 0.8}deg)`
            }}
            initial={{ x: '-120%', opacity: 0 }}
            animate={{ 
              x: '120%',
              opacity: [0, 0.4, 0.3, 0.5, 0]
            }}
            transition={{
              duration: 25 + i * 10,
              repeat: Infinity,
              ease: "linear",
              delay: i * 6
            }}
          />
        ))}
      </div>
    </div>
  )
}
