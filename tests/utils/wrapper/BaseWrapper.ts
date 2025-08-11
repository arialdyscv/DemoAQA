import { Page, Locator } from '@playwright/test'
import * as fs from 'fs';
import * as path from 'path';

/**
 * La clase `BaseWrapper` es una clase base para el desarrollo de los test steps
 */
export default class BaseWrapper {

    constructor(private page: Page) { }

    /**
     *Función para navegar una vez en DOM ha cargado
     * @param url - La url donde se estara navegando
    */
    async goto(url: string) {
        await this.page.goto(url, {
            waitUntil: "domcontentloaded"
        });
    }

    /**
    *Función para hacer click en elemento cuando el DOM haya cargado completamente.
    * @param element - Elemento que estara recibiendo el evento
   */
    async implicitClick(element: Locator) {
        await element.waitFor({
            state: "visible",
            timeout: 60 * 1000
        })
        await element.click();
    }

    /**
    *Función para esperar por elemento cuando el DOM haya cargado completamente.
    * @param element - Elemento que estara recibiendo el evento
   */
    async esperaElemento(element: Locator) {
        await element.waitFor({
            state: "visible",
            timeout: 60 * 1000
        })
    }


    async crearArchivoJson(Usuario: string, Rol: string, Solicitud: string, Estado: string) {
        const data = {
            usuario: Usuario,
            rol: Rol,
            solicitud: Solicitud,
            estado: Estado
        };

        // Ruta personalizada: ./output/data/usuario.json
        const rutaSalida = "../siebelv03/tests/utils/test-data/Solicitudes.json"

        // Crear directorio si no existe
        fs.mkdirSync(path.dirname(rutaSalida), { recursive: true });

        // Guardar el archivo JSON
        fs.writeFileSync(rutaSalida, JSON.stringify(data, null, 2));

        fs.writeFileSync(rutaSalida, JSON.stringify(data, null, 2));


    }

    async modificaJsonAnadeSolicitud(Usuario: string, Rol: string, Solicitud: string, Estado: string, TipoSol: string) {

        // Ruta personalizada: ./output/data/usuario.json
        const rutaJson = "../siebelv03/tests/utils/test-data/Solicitudes.json"


        // ✅ Verificar si el archivo existe
        if (!fs.existsSync(rutaJson)) {
            // Crear archivo con JSON vacío o estructura inicial
            const data = {
                usuario: Usuario,
                rol: Rol,
                solicitud: Solicitud,
                estado: Estado
            };
            fs.writeFileSync(rutaJson, JSON.stringify(data, null, 2));
            console.log('Archivo data.json creado.');
        }

        //  Leer el archivo
        const rawData = fs.readFileSync(rutaJson, 'utf-8');
        const jsonData = JSON.parse(rawData);

        //  Añadir etiqueta
        jsonData[TipoSol] = Solicitud;

        // Guardar el archivo JSON
        fs.writeFileSync(rutaJson, JSON.stringify(jsonData, null, 2));

        fs.writeFileSync(rutaJson, JSON.stringify(jsonData, null, 2));


    }


    /**
     * Resalta visualmente un elemento en la página web aplicando un borde rojo y un fondo verde.
     * Útil para depuración visual y demostración de elementos durante las pruebas.
     * 
     * @param locator - El localizador del elemento a resaltar
     * @example
     * // Resaltar un botón para visualización durante pruebas
     * await baseWrapper.highlight(page.getByRole('button', { name: 'Confirmar' }));
     */
    async highlight(locator: Locator) {
        const handle = await locator.elementHandle();
        if (handle) {
            await handle.evaluate(el => {
                el.style.setProperty('border', '3px solid red', 'important');
                el.style.setProperty('background-color', '#71d371ff', 'important');
            });
        }
    }


    /**
     * Elimina el resaltado visual aplicado previamente a un elemento mediante la función highlight.
     * Remueve el borde y el color de fondo aplicados para la depuración visual.
     * 
     * @param locator - El localizador del elemento del cual remover el resaltado
     * @example
     * // Remover el resaltado de un botón después de la prueba visual
     * await baseWrapper.Removehighlight(page.getByRole('button', { name: 'Confirmar' }));
     * 
     * @see highlight - Función complementaria que aplica el resaltado inicial
     */
    async Removehighlight(locator: Locator) {
        const handle = await locator.elementHandle();
        if (handle) {
            await handle.evaluate(el => {
                el.style.removeProperty('border');
                el.style.removeProperty('background-color');
            });
        }
    }



}