import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import starlightThemeNova from 'starlight-theme-nova';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import starlightThemeSix from '@six-tech/starlight-theme-six';
import ciscoLang from './src/grammars/ios.tmLanguage.json' with { type: 'json' };

export default defineConfig({
	site: 'https://sistemiquinta.zanardimichael.it',
	base: '/',

	markdown: {
		remarkPlugins: [remarkMath],
		rehypePlugins: [rehypeKatex],
	},

	integrations: [
		starlight({
			title: 'Sistemi e Reti - Quinta',
			expressiveCode: {
				defaultProps: {
					overridesByLang: {
						'cisco,ios': { frame: 'terminal' },
					},
				},
				shiki: {
					langs: [
						{
							...ciscoLang,
							name: 'cisco',
							aliases: ['ios'],
						},
					],
				},
			},
			logo: {
				src: '/public/favicon.svg',
			},
			favicon: '/favicon.svg',
			customCss: [
				'./src/katex.min.css',
				'./src/custom.css',
			],
			description: 'Dispensa',
			social: [
				{ icon: 'github', label: 'GitHub', href: 'https://github.com/zanardimichael' }
			],

			plugins: [
				starlightThemeSix({}),
			],

			head: [
				{
					tag: 'script',
					content: `
                        function initProgressBar() {
                            let bar = document.getElementById('scroll-progress');
                            if (!bar) {
                                bar = document.createElement('div');
                                bar.id = 'scroll-progress';
                                bar.style.position = 'fixed';
                                bar.style.top = '0';
                                bar.style.left = '0';
                                bar.style.height = '4px';
                                bar.style.backgroundColor = 'var(--sl-color-accent)'; 
                                bar.style.zIndex = '9999';
                                bar.style.width = '0%';
                                bar.style.transition = 'width 0.1s ease-out';
                                document.body.appendChild(bar);
                            }
                            
                            window.addEventListener('scroll', () => {
                                const winScroll = document.documentElement.scrollTop || document.body.scrollTop;
                                const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
                                if (height > 0) {
                                    const scrolled = (winScroll / height) * 100;
                                    bar.style.width = scrolled + '%';
                                } else {
                                    bar.style.width = '0%';
                                }
                            });
                        }
                        
                        document.addEventListener('DOMContentLoaded', initProgressBar);
                    `
				}
			],

			sidebar: [
				{
					label: 'Corso di Sistemi e Reti',
					items: [
						{
							label: 'Introduzione al Corso',
							link: '/lezioni/',
						},
						{
							label: 'Teoria',
							items: [
								{
									label: 'VLAN',
									autogenerate: { directory: 'lezioni/teoria/vlan' },
									collapsed: true,
								},
							]
						},
						{
							label: 'Laboratorio I - VLAN',
							autogenerate: { directory: 'lezioni/cisco' },
							collapsed: true,
						},
						{
							label: 'Laboratorio II - HSRP',
							autogenerate: { directory: 'lezioni/hsrp' },
							collapsed: true,
						},
					]
				},
			],
		}),
	],
});