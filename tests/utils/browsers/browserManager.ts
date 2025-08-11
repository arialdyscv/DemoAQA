import { chromium, LaunchOptions } from '@playwright/test'

const browserOptions: LaunchOptions = {
    headless: false
}

export const helperBrowser = () => {

    const browserType = process.env.BROWSER;

    switch (browserType) {
        case "chrome":
            chromium.launch(browserOptions);

        case "firefox":
            chromium.launch(browserOptions);
            break;

    }

}