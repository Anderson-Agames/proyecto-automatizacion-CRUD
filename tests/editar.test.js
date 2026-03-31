const { Builder, By, until } = require('selenium-webdriver');
const edge = require('selenium-webdriver/edge');
const fs = require('fs');

describe('Pruebas de Editar Medicamento', () => {
  let driver;

  beforeAll(async () => {
    console.log('========== INICIANDO PRUEBAS DE EDITAR ==========');
    console.log('Abriendo navegador Edge');
    let options = new edge.Options();
    driver = await new Builder().forBrowser('MicrosoftEdge').setEdgeOptions(options).build();
    await driver.get('http://localhost:3000');
    
    console.log('Haciendo login');
    await driver.findElement(By.id('txtUsuario')).sendKeys('farmacia_salud');
    await driver.sleep(1500);
    await driver.findElement(By.id('txtClave')).sendKeys('20242525');
    await driver.sleep(1500);
    await driver.findElement(By.id('btnLogin')).click();
    await driver.wait(until.elementLocated(By.id('panelApp')), 5000);
    console.log('Login completado');
    await driver.sleep(2000);
  });

  afterAll(async () => {
    console.log('Cerrando navegador');
    await driver.sleep(1000);
    await driver.quit();
    console.log('========== PRUEBAS FINALIZADAS ==========\n');
  });

  test('El boton editar existe', async () => {
    console.log('Paso 1: Buscando todos los botones de editar');
    let botones = await driver.findElements(By.xpath("//button[contains(text(),'Editar')]"));
    console.log('Cantidad de botones encontrados: ' + botones.length);
    
    await driver.sleep(2000);
    
    console.log('Paso 2: Tomando captura de pantalla');
    const screenshot = await driver.takeScreenshot();
    fs.writeFileSync('C:\\Users\\Anderson Agames\\Desktop\\proyecto-automatizacion-CRUD\\screenshots\\editar-existe.png', screenshot, 'base64');
    console.log('Captura guardada: editar-existe.png');
    
    expect(botones.length).toBeGreaterThan(0);
  });

  test('El boton editar es visible', async () => {
    console.log('Paso 1: Seleccionando el primer boton editar');
    let primerBoton = await driver.findElement(By.xpath("//button[contains(text(),'Editar')]"));
    console.log('Paso 2: Verificando si es visible');
    let visible = await primerBoton.isDisplayed();
    console.log('Boton visible: ' + visible);
    
    await driver.sleep(2000);
    
    console.log('Paso 3: Tomando captura de pantalla');
    const screenshot = await driver.takeScreenshot();
    fs.writeFileSync('C:\\Users\\Anderson Agames\\Desktop\\proyecto-automatizacion-CRUD\\screenshots\\editar-visible.png', screenshot, 'base64');
    console.log('Captura guardada: editar-visible.png');
    
    expect(visible).toBe(true);
  });

  test('Cada fila tiene su boton editar', async () => {
    console.log('Paso 1: Contando las filas de la tabla');
    let filas = await driver.findElements(By.css('#cuerpoTabla tr'));
    console.log('Filas encontradas: ' + filas.length);
    
    console.log('Paso 2: Contando los botones de editar');
    let botones = await driver.findElements(By.xpath("//button[contains(text(),'Editar')]"));
    console.log('Botones de editar: ' + botones.length);
    
    console.log('Paso 3: Verificando que cada fila tenga un boton');
    let resultado = filas.length <= botones.length;
    console.log('Cada fila tiene boton: ' + resultado);
    
    await driver.sleep(2000);
    
    console.log('Paso 4: Tomando captura de pantalla');
    const screenshot = await driver.takeScreenshot();
    fs.writeFileSync('C:\\Users\\Anderson Agames\\Desktop\\proyecto-automatizacion-CRUD\\screenshots\\editar-filas.png', screenshot, 'base64');
    console.log('Captura guardada: editar-filas.png');
    
    expect(filas.length).toBeLessThanOrEqual(botones.length);
  });
});
