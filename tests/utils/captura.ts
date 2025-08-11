import { Page } from '@playwright/test';
import { mkdir } from 'fs/promises';
import { dirname } from 'path';
import { writeFileSync, existsSync } from 'fs';

/*
* @param filename Nombre del archivo (ej: 'error_login.png')
 * @returns Ruta del archivo guardado
 */
/**
 * Toma una captura de pantalla de forma segura sin afectar el estado de la página.
 * 
 * @param page Instancia de Playwright Page
 * @param filename Nombre del archivo (ej: 'error_login.png')
 * @returns Promise<Buffer> Buffer con la imagen capturada
 */
export async function tomarCaptura(page: Page, filename: string): Promise<Buffer> {
  try {
    // Esperar a que la página esté realmente lista
    await page.waitForLoadState('networkidle', { timeout: 5000 }).catch(() => { });

    // Tomar la captura con configuración específica para evitar problemas con PDFs
    const buffer = await page.screenshot({
      type: 'png',
      timeout: 5000,
      animations: 'disabled', // Deshabilitar animaciones
      scale: 'device', // Mantener la escala del dispositivo
    });

    return buffer;
  } catch (error) {
    console.error('Error al tomar captura:', error);
    throw error;
  }
}