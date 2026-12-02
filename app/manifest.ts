import type { MetadataRoute } from 'next'

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'أكاديمية بي سي تي',
    short_name: 'Academy PCT',
    description: 'منصة أكاديمية بي سي تي التعليمية',
    start_url: '/',
    display: 'standalone',
    background_color: '#ffffff',
    theme_color: '#000000',
    icons: [
      {
        src: 'https://flaticon.com',
        sizes: '512x512',
        type: 'image/png',
      },
    ],
  }
}
