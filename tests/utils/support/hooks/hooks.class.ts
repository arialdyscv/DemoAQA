// support/hooks/hooks.class.ts
import { Before, After, setDefaultTimeout } from '@cucumber/cucumber';
import { chromium } from 'playwright';
import { Global } from '../global';


export class Hooks {
  constructor() {
    this.registerHooks();
  }


  registerHooks() {
    setDefaultTimeout(60 * 5000)

    Before(async function (this: Global) {
      this.browser = await chromium.launch({
        headless: false,
        args: [
          '--start-maximized',
          '--disable-gpu',
          '--no-sandbox',
          '--disable-dev-shm-usage'
        ]
      });

      const context = await this.browser.newContext({
        ignoreHTTPSErrors: true,  // Ignora los errores de certificado
        viewport: { width: 1920, height: 1080 },  // Full HD resolution
        deviceScaleFactor: 1,
        isMobile: false,
        hasTouch: false,
        javaScriptEnabled: true
      });

      // Configurar timeouts más largos para operaciones de red
      context.setDefaultTimeout(60000);
      context.setDefaultNavigationTimeout(60000);

      this.page = await context.newPage();

      // Configurar el tamaño de la ventana del navegador
      await this.page.setViewportSize({
        width: 1920,
        height: 1080
      });

    });


    After(async function ({ pickle }) {

      await this.page?.close();
      await this.context?.close();
      await this.browser?.close();
    });


  }
}
