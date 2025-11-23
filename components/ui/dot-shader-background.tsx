'use client'

import { useMemo, useEffect, useRef } from 'react'
import { Canvas, ThreeEvent, useFrame, useThree } from '@react-three/fiber'
import { shaderMaterial, useTrailTexture } from '@react-three/drei'
import { useTheme } from '../theme-provider'
import * as THREE from 'three'

const DotMaterial = shaderMaterial(
  {
    time: 0,
    resolution: new THREE.Vector2(),
    dotColor: new THREE.Color('#FFFFFF'),
    bgColor: new THREE.Color('#121212'),
    mouseTrail: null,
    render: 0,
    rotation: 0,
    gridSize: 50,
    dotOpacity: 0.05,
    shakeIntensity: 0,
    shakeCenter: new THREE.Vector2(0.5, 0.5)
  },
  /* glsl */ `
    void main() {
      gl_Position = vec4(position.xy, 0.0, 1.0);
    }
  `,
  /* glsl */ `
    uniform float time;
    uniform int render;
    uniform vec2 resolution;
    uniform vec3 dotColor;
    uniform vec3 bgColor;
    uniform sampler2D mouseTrail;
    uniform float shakeIntensity;
    uniform vec2 shakeCenter;
    uniform float rotation;
    uniform float gridSize;
    uniform float dotOpacity;

    vec2 rotate(vec2 uv, float angle) {
        float s = sin(angle);
        float c = cos(angle);
        mat2 rotationMatrix = mat2(c, -s, s, c);
        return rotationMatrix * (uv - 0.5) + 0.5;
    }

    vec2 coverUv(vec2 uv) {
      vec2 s = resolution.xy / max(resolution.x, resolution.y);
      vec2 newUv = (uv - 0.5) * s + 0.5;
      return clamp(newUv, 0.0, 1.0);
    }

    float sdfCircle(vec2 p, float r) {
        return length(p - 0.5) - r;
    }

    void main() {
      vec2 screenUv = gl_FragCoord.xy / resolution;
      vec2 uv = coverUv(screenUv);

      vec2 rotatedUv = rotate(uv, rotation);

      // Create a grid
      vec2 gridUv = fract(rotatedUv * gridSize);
      vec2 gridUvCenterInScreenCoords = rotate((floor(rotatedUv * gridSize) + 0.5) / gridSize, -rotation);

      // Calculate distance from the center of each cell
      float baseDot = sdfCircle(gridUv, 0.25);

      // Screen mask
      float screenMask = smoothstep(0.0, 1.0, 1.0 - uv.y); // 0 at the top, 1 at the bottom
      vec2 centerDisplace = vec2(0.7, 1.1);
      float circleMaskCenter = length(uv - centerDisplace);
      float circleMaskFromCenter = smoothstep(0.5, 1.0, circleMaskCenter);
      
      float combinedMask = screenMask * circleMaskFromCenter;
      float circleAnimatedMask = sin(time * 2.0 + circleMaskCenter * 10.0);

      // Mouse trail effect
      float mouseInfluence = texture2D(mouseTrail, gridUvCenterInScreenCoords).r;

      float scaleInfluence = max(mouseInfluence * 0.5, circleAnimatedMask * 0.3);

      // Create dots with animated scale, influenced by mouse
      float dotSize = min(pow(circleMaskCenter, 2.0) * 0.3, 0.3);

      float distanceToShake = distance(uv, shakeCenter);
      float shakePulse = shakeIntensity * exp(-8.0 * distanceToShake);

      float sdfDot = sdfCircle(gridUv, dotSize * (1.0 + scaleInfluence * 0.5 + shakePulse * 2.0));

      float smoothDot = smoothstep(0.05, 0.0, sdfDot);

      float opacityInfluence = max(mouseInfluence * 50.0, circleAnimatedMask * 0.5);
      float shakeOpacityBoost = pow(shakePulse, 1.5) * 4.0;

      // Mix background color with dot color, using animated opacity to increase visibility
      vec3 composition = mix(bgColor, dotColor, smoothDot * combinedMask * dotOpacity * (1.0 + opacityInfluence + shakeOpacityBoost));

      gl_FragColor = vec4(composition, 1.0);

      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }
  `
)

function Scene() {
  const size = useThree((s) => s.size)
  const viewport = useThree((s) => s.viewport)
  const { theme } = useTheme()

  const rotation = 0
  const gridSize = 100

  const pointerState = useRef({
    x: 0.5,
    y: 0.5,
    time: performance.now(),
    dx: 0,
    dy: 0
  })

  const shakeIntensityRef = useRef(0)
  const shakeCenterRef = useRef(new THREE.Vector2(0.5, 0.5))

  const getThemeColors = () => {
    switch (theme) {
      case 'dark':
        return {
          dotColor: '#4fa3c7', // Slightly blue for dark mode
          bgColor: '#09090b', // Zinc 950
          dotOpacity: 0.05
        }
      case 'light':
        return {
          dotColor: '#0284c7', // Sky 600
          bgColor: '#f8fafc', // Slate 50
          dotOpacity: 0.15
        }
      default:
        return {
          dotColor: '#4fa3c7',
          bgColor: '#09090b',
          dotOpacity: 0.05
        }
    }
  }

  const themeColors = getThemeColors()

  const [trail, onMove] = useTrailTexture({
    size: 512,
    radius: 0.12,
    maxAge: 400,
    interpolate: 1,
    ease: function easeInOutCirc(x) {
      return x < 0.5 ? (1 - Math.sqrt(1 - Math.pow(2 * x, 2))) / 2 : (Math.sqrt(1 - Math.pow(-2 * x + 2, 2)) + 1) / 2
    }
  })

  const dotMaterial = useMemo(() => {
    return new DotMaterial()
  }, [])

  useEffect(() => {
    dotMaterial.uniforms.dotColor.value.setHex(parseInt(themeColors.dotColor.replace('#', ''), 16))
    dotMaterial.uniforms.bgColor.value.setHex(parseInt(themeColors.bgColor.replace('#', ''), 16))
    dotMaterial.uniforms.dotOpacity.value = themeColors.dotOpacity
    dotMaterial.uniforms.shakeCenter.value.copy(shakeCenterRef.current)
    dotMaterial.uniforms.shakeIntensity.value = shakeIntensityRef.current
  }, [theme, dotMaterial, themeColors])

  useFrame((state) => {
    dotMaterial.uniforms.time.value = state.clock.elapsedTime
    shakeIntensityRef.current = Math.max(0, shakeIntensityRef.current - state.clock.getDelta() * 0.8)
    dotMaterial.uniforms.shakeIntensity.value = shakeIntensityRef.current
    dotMaterial.uniforms.shakeCenter.value.copy(shakeCenterRef.current)
  })

  const handlePointerMove = (e: ThreeEvent<PointerEvent>) => {
    onMove(e)

    if (!e.uv) return

    const now = performance.now()
    const dt = Math.max(1, now - pointerState.current.time)
    const dx = e.uv.x - pointerState.current.x
    const dy = e.uv.y - pointerState.current.y
    const velocity = Math.hypot(dx, dy) / dt
    const directionChange = pointerState.current.dx * dx + pointerState.current.dy * dy < 0

    const boost = velocity * (directionChange ? 1400 : 900)
    shakeIntensityRef.current = Math.min(1, shakeIntensityRef.current + boost)

    pointerState.current = { x: e.uv.x, y: e.uv.y, time: now, dx, dy }
    shakeCenterRef.current.set(e.uv.x, e.uv.y)
  }

  const scale = Math.max(viewport.width, viewport.height) / 2

  return (
    <mesh scale={[scale, scale, 1]} onPointerMove={handlePointerMove}>
      <planeGeometry args={[2, 2]} />
      <primitive
        object={dotMaterial}
        resolution={[size.width * viewport.dpr, size.height * viewport.dpr]}
        rotation={rotation}
        gridSize={gridSize}
        mouseTrail={trail}
        render={0}
      />
    </mesh>
  )
}

export const DotScreenShader = () => {
  return (
    <Canvas
      gl={{
        antialias: true,
        powerPreference: 'high-performance',
        outputColorSpace: THREE.SRGBColorSpace,
        toneMapping: THREE.NoToneMapping
      }}>
      <Scene />
    </Canvas>
  )
}
