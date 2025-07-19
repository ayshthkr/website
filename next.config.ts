import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
	/* config options here */
	async rewrites() {
		return {
			beforeFiles: [
				{
					source: '/resume.pdf',
					destination:
						'https://privatestorer.blob.core.windows.net/resumes/Ayush_Thakur_TnP_Resume.pdf',
				},
			],
		};
	},
};

export default nextConfig;
