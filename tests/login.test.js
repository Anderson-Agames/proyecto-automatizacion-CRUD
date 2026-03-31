const { Builder, By, until } = require('selenium-webdriver');
const edge = require('selenium-webdriver/edge');
const fs = require('fs');

describe('Pruebas de Login', () => {
  let driver;

  beforeEach(async () => {
    console.log('========== INICIANDO NUEVA PRUEBA ==========');
    console.log('Abriendo navegador Edge');
    let options = new edge.Options();
    driver = await new Builder().forBrowser('MicrosoftEdge').setEdgeOptions(options).build();
    await driver.get('http://localhost:3000');
    console.log('Pagina cargada');
    await driver.sleep(1000);
  });

  afterEach(async () => {
    console.log('Cerrando navegador');
    await driver.sleep(1000);
    await driver.quit();
    console.log('========== PRUEBA FINALIZADA ==========\n');
  });

  test('Login con usuario y contrasena correctos', async () => {
    console.log('Paso 1: Escribiendo usuario: farmacia_salud');
    await driver.findElement(By.id('txtUsuario')).sendKeys('farmacia_salud');
    await driver.sleep(2500);
    
    console.log('Paso 2: Escribiendo contrasena: 20242525');
    await driver.findElement(By.id('txtClave')).sendKeys('20242525');
    await driver.sleep(2500);
    
    console.log('Paso 3: Haciendo clic en boton ingresar');
    await driver.findElement(By.id('btnLogin')).click();
    await driver.sleep(3000);
    
    console.log('Paso 4: Esperando que cargue el panel principal');
    await driver.wait(until.elementLocated(By.id('panelApp')), 5000);
    let panel = await driver.findElement(By.id('panelApp'));
    let visible = await panel.isDisplayed();
    
    console.log('Paso 5: Tomando captura de pantalla');
    const screenshot = await driver.takeScreenshot();
    fs.writeFileSync('C:\\Users\\Anderson Agames\\Desktop\\proyecto-automatizacion-CRUD\\screenshots\\login-correcto.png', screenshot, 'base64');
    console.log('Captura guardada: login-correcto.png');
    
    expect(visible).toBe(true);
  });

  test('Login con contrasena incorrecta', async () => {
    console.log('Paso 1: Escribiendo usuario correcto: farmacia_salud');
    await driver.findElement(By.id('txtUsuario')).sendKeys('farmacia_salud');
    await driver.sleep(2000);
    
    console.log('Paso 2: Escribiendo contrasena incorrecta: 12345');
    await driver.findElement(By.id('txtClave')).sendKeys('12345');
    await driver.sleep(2000);
    
    console.log('Paso 3: Haciendo clic en boton ingresar');
    await driver.findElement(By.id('btnLogin')).click();
    await driver.sleep(3000);
    
    console.log('Paso 4: Leyendo mensaje de error');
    let error = await driver.findElement(By.id('errorLogin')).getText();
    console.log('Mensaje de error: ' + error);
    
    console.log('Paso 5: Tomando captura de pantalla');
    const screenshot = await driver.takeScreenshot();
    fs.writeFileSync('C:\\Users\\Anderson Agames\\Desktop\\proyecto-automatizacion-CRUD\\screenshots\\login-error.png', screenshot, 'base64');
    console.log('Captura guardada: login-error.png');
    
    expect(error).toContain('incorrectos');
  });

  test('Login con campos vacios', async () => {
    console.log('Paso 1: Haciendo clic en ingresar sin escribir nada');
    await driver.findElement(By.id('btnLogin')).click();
    await driver.sleep(3000);
    
    console.log('Paso 2: Leyendo mensaje de error');
    let error = await driver.findElement(By.id('errorLogin')).getText();
    console.log('Mensaje de error: ' + error);
    
    console.log('Paso 3: Tomando captura de pantalla');
    const screenshot = await driver.takeScreenshot();
    fs.writeFileSync('C:\\Users\\Anderson Agames\\Desktop\\proyecto-automatizacion-CRUD\\screenshots\\login-vacio.png', screenshot, 'base64');
    console.log('Captura guardada: login-vacio.png');
    
    expect(error).toContain('incorrectos');
  });
});
