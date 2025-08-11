import { Given, When, Then } from "@cucumber/cucumber";
import { expect } from "playwright/test";




Given('El usuario navega a la pagina de inicio de sesión', async function () {
    await this.page.goto('https://demoqa.com/books');

})

When('ingresa un nombre de usuario {string} y una contraseña {string}', async function (Username: string, Password: string) {
    await this.page.click('#login');
    await this.page.fill('#userName', Username);
    await this.page.fill('#password', Password);

})

When('hace clic en el botón de inicio de sesión', async function () {
    await this.page.click('#login');
})

Then('Inicia sesión exitosamente', async function () {
    await expect(this.page.locator('#userName-value')).toHaveText('arialdys');
});

Then('No inicia sesión y muestra un mensaje de error', async function () {
    await expect(this.page.locator('#name')).toHaveText('Invalid username or password!');
}); 