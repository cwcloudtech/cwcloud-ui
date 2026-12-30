# CWCloud CE Web UI

This is the web console of the **CWCloud Community Edition (CE)**. It also exists in Enterprise Edition (EE).

You'll find more documentation on https://www.cwcloud.tech, for both editions: each page is tagged [CE](https://www.cwcloud.tech/docs/tags/ce) and/or [EE](https://www.cwcloud.tech/docs/tags/ee).

## Git mirrors

* Main mirror: https://gitness.cwcloud.tech/oss/cwcloud/cwcloud-ui.git
* Github mirror: https://github.com/cwcloudtech/cwcloud-ui.git
* Gitlab mirror: https://gitlab.com/cwcloudtech/cwcloud-ui.git

## Getting started

In order to work on localhost:

```shell
cp .env.dist .env
```

Replace the values inside the `.env`, then:

Use the following values:

```shell
REACT_APP_CWCLOUD_UI_LABEL="CWCLOUD Platform"
REACT_APP_CWCLOUD_UI_URL="cloud.comwork.io"
REACT_APP_APIURL="http://localhost:8000"
REACT_APP_EMAIL="\${APP_EMAIL}"
REACT_APP_APIVERSION="v1"
REACT_APP_DOCURL="https://doc.cloud.comwork.io/docs"
REACT_APP_STRIPE_PUBLIC_KEY="whatever"
REACT_APP_EXTERNAL_LOGO=""
REACT_APP_MATOMO_URL="https://matomo.whatever.com"
REACT_APP_MATOMO_SITE_ID="12345"
REACT_APP_PRICE_UNIT="€"
REACT_APP_SEO_TITLE="CWCLOUD Platform"
REACT_APP_SEO_DESCRIPTION="CWCLOUD Platform"
REACT_APP_SEO_KEYWORDS="CWCLOUD Platform"
GENERATE_SOURCEMAP=false
REACT_APP_DISABLE_PAYMENT_FEATURE=false
REACT_APP_DISABLE_STRIPE_FEATURE=false
REACT_APP_DISABLE_PAYMENT_BUTTON=false
REACT_APP_VERSION=3.0.0
REACT_APP_GOOGLE_CLIENT_ID=""
REACT_APP_GITHUB_CLIENT_ID=""
REACT_APP_REDIRECT_URL=""
REACT_APP_ENABLE_AUTHENTICATION_PASSWORD=true
REACT_APP_ENABLE_REGISTRATION=true
REACT_APP_CONVERSATION_HISTORY_LIMIT=7
```

Then:

```shell
docker-compose -f docker-compose-local.yml up --build -d
```

Or if you have Node.js installed on your local machine you can install dependencies and run the project using the following commands:

```shell
npm i -g pnpm
pnpm install
pnpm run start
```

You'll be able to see the web console on http://localhost:3000

## Using a local API (fullstack dev)

You can use a localhost version of this API following the `README.md` of this repository: https://github.com/cwcloudtech/cwcloud-api

And updating this environment variable: `REACT_APP_APIURL=http://localhost:8000`

* Login: `sre-devops@comwork.io`
* Password: `cloud456` (if you are using an online backend API the password is `Cloud.456`)

## Web cli

The "Web cli" entry of the sidebar opens a terminal which runs [cwc](https://gitness.cwcloud.tech/oss/cwcloud/cwc), compiled to WebAssembly, with the account of the connected user. The docker build downloads the release of `cwc` set in `cli.yaml` and checks its checksum: the GitOps bump rule of `cwc` writes this version at each release. The terminal is upgraded in production with the next version of the console.

`cwc tui` takes the whole screen of this terminal: `src/utils/terminalGrid.ts` reads what it writes, and `tui/browser.go` of `cwc` says what the page gives to it (the object `terminal` of `cwc.worker.ts`).

To have it with `pnpm run start`:

```shell
docker build --target web_cli --output public/web-cli .
```

## Unit testing

For unit tests we are using `Jest`. To run unit tests you can run the following command:

```shell
pnpm run test
```

## Project architecture

```shell
├── src
│ └── assets
│ └── Components
│     ├── AllowCookiesFooter
│     ├── BlocklyWorkspace
│     ├── Cards
│     ├── Charts
│     ├── ChaMessage
│     ├── CollapsibleContent
│     ├── CustomIcon
│     ├── DragDropList
│     ├── Dropdown
│     ├── EditorBox
│     ├── Kubernetes
│     ├── LoadingButton
│     ├── LoadingComponent
│     ├── LoadingSpinner
│     ├── Modal
│     ├── ServiceNotAvailable
│     ├── Sidebar
│     ├── SidebarMenuItem
│     ├── SuggestionsAutoComplete
│     ├── Table
│     ├── TicketReply
│ └── Context
│ └── Hooks
│ └── Pages
│     ├── Dashboard
│     ├── Public
│ └── Tests
│ └── Themes
│ └── utils
│ └── App.tsx
│ └── index.tsx
│ └── reportWebVitals.ts
│ └── setupTests.ts
```

