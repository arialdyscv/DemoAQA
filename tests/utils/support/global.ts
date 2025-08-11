import { Page, BrowserContext, Browser } from 'playwright/test';
import { IWorldOptions, setWorldConstructor, World } from '@cucumber/cucumber';


export class Global extends World {
  browser!: Browser;
  context!: BrowserContext;
  page!: Page;
  container: Record<string, any> = {};



  constructor(options: IWorldOptions) {
    super(options);

  }

  async adjuntaEvidencia(filePath: string, mimeType = 'image/png') {
    const fs = await import('fs/promises');
    const buffer = await fs.readFile(filePath);
    await this.attach(buffer, mimeType);
  }

}

setWorldConstructor(Global);
