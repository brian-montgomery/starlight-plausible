import type { StarlightPlugin } from "@astrojs/starlight/types";

interface PluginOptions {
  /** Plausible domain */
  domain: string;
  /** Enable feedback widget */
  enableFeedback?: boolean;
}

export const plausible = (options: PluginOptions): StarlightPlugin => {
  const { domain, enableFeedback } = options;

  return {
    name: "starlight-plausible",
    hooks: {
      "config:setup": ({ config, updateConfig }) => {
        let components = {
          ...config.components,
          Search: "starlight-plausible/components/Search.astro",
        };

        if (enableFeedback) {
          components = {
            ...components,
            Footer: "starlight-plausible/components/FeedbackWidget.astro",
          };
        }

        updateConfig({
          components,
          head: [
            // put this first
            {
              tag: "script",
              attrs: {
                src: "https://plausible.io/js/plausible.js",
                "data-domain": domain,
                defer: true,
              },
            },
            ...(config?.head ?? []),
          ],
        });
      },
    },
  };
};
