/** @type { import('@storybook/react-webpack5').StorybookConfig } */
const config = {
    stories: [
        "../src/**/*.mdx",
        "../src/components/**/*.stories.@(js|jsx|mjs|ts|tsx)"
    ],
    addons: [
        {
          name: "addon-storybook-sync",
          options: {
            port: Number(process.env.WEBSTORM_ADDON_STORYBOOK_SYNC_PORT) || undefined,
          },
        },
        "@storybook/addon-webpack5-compiler-swc",
        "@storybook/addon-a11y",
        "@storybook/addon-docs",
    ],
    framework: "@storybook/react-webpack5"
};
export default config;