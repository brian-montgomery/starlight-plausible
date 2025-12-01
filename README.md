# starlight-plausible

[![Pull request checks](https://github.com/jakebellacera/starlight-plausible/actions/workflows/pull-request.yaml/badge.svg)](https://github.com/jakebellacera/starlight-plausible/actions/workflows/pull-request.yaml)

[Plausible](https://plausible.io/) plugin for [Astro Starlight](https://starlight.astro.build/).

## Installation

```
npm install starlight-plausible
```

## Usage

Import the plugin to your Starlight config:

```js
import { defineConfig } from "astro/config";
import astroConfig from "astro-config";

export default defineConfig({
  integrations: [
    starlight({
      plugins: [plausible({ domain: "example.com" })],
    }),
  ],
});
```

## Options

The `plausible` plugin has two options:

| option         | required | description                                                                                                          |
| -------------- | -------- | -------------------------------------------------------------------------------------------------------------------- |
| domain         | ✅       | The domain to use.                                                                                                   |
| enableFeedback | ❌       | If `true`, the feedback widget will be enabled. Events will be triggered with the label: `Feedback: {good \| bad} `. |

## Contributing

Contributors welcome! Please submit an issue or pull request.

## License

See the [LICENSE](LICENSE) for license rights and limitations (MIT).
