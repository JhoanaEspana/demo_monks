import type { StorybookConfig } from '@storybook/nextjs'
import path from 'path'

const config: StorybookConfig = {
    stories: ['../src/**/*.stories.@(js|jsx|mjs|ts|tsx)'],
    addons: [
        '@storybook/addon-links',
        '@storybook/addon-essentials',
        '@storybook/addon-interactions',
    ],
    framework: {
        name: '@storybook/nextjs',
        options: {},
    },
    staticDirs: ['../public'],
    typescript: {
        check: false,
        reactDocgen: 'react-docgen-typescript',
        reactDocgenTypescriptOptions: {
            shouldExtractLiteralValuesFromEnum: true,
            propFilter: (prop) =>
                prop.parent ? !/node_modules/.test(prop.parent.fileName) : true,
        },
    },
    webpackFinal: async (config) => {
        if (config.resolve) {
            config.resolve.alias = {
                ...config.resolve.alias,
                '@': path.resolve(__dirname, '../src'),
                'next/link': path.resolve(__dirname, './mocks/next-link.js'),
                'next/image': path.resolve(__dirname, './mocks/next-image.js'),
            }
        }

        const originalTap = config.plugins?.find?.((p: any) => p?.tap)
        if (originalTap && originalTap.tap) {
            const originalTapMethod = originalTap.tap
            originalTap.tap = function (...args: any[]) {
                try {
                    return originalTapMethod.apply(this, args)
                } catch (e: any) {
                    if (e?.message?.includes('tap')) {
                        // Silenciar el error de tap
                        return
                    }
                    throw e
                }
            }
        }

        return config
    },
}

export default config
