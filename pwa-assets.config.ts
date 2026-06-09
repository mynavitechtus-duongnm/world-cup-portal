import {
  createAppleSplashScreens,
  defineConfig,
  minimal2023Preset,
} from '@vite-pwa/assets-generator/config'

export default defineConfig({
  headLinkOptions: {
    preset: '2023'
  },
  preset: {
    ...minimal2023Preset,
    appleSplashScreens: createAppleSplashScreens({
      padding: 0.3,
      resizeOptions: {
        background: '#060908',
        fit: 'contain'
      },
      darkResizeOptions: {
        background: '#060908'
      },
      linkMediaOptions: {
        log: true
      }
    })
  },
  images: [
    'public/favicon.svg'
  ]
})
