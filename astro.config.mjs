import { defineConfig, fontProviders } from 'astro/config';
import vercel from '@astrojs/vercel';
import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
	site: 'https://portafolio.emacuello.dev',
	adapter: vercel({
		webAnalytics: { enabled: true },
	}),
	fonts: [
		{
			provider: fontProviders.local(),
			name: 'Mona Sans',
			cssVariable: '--font-mona',
			fallbacks: ['Segoe UI', 'system-ui', 'sans-serif'],
			options: {
				variants: [
					{
						src: ['./src/assets/fonts/mona-sans.woff2'],
						weight: '200 900',
						stretch: '75% 125%',
						style: 'normal',
					},
				],
			},
		},
	],
	vite: {
		plugins: [tailwindcss()],
	},
});
