const { Builder, By, until } = require('selenium-webdriver');
const edge = require('selenium-webdriver/edge');
const fs = require('fs');

describe('Pruebas de Crear Medicamento', () => {
  let driver;

  beforeAll(async () => {
    console.log('========== INICIANDO PRUEBAS DE CREAR ==========');
    console.log('Abriendo navegador Edge');
    let options = new edge.Options();
    driver = await new Builder().forBrowser('MicrosoftEdge').setEdgeOptions(options).build();
    await driver.get('http://localhost:3000');
    
    console.log('Haciendo login primero');
    await driver.findElement(By.id('txtUsuario')).sendKeys('farmacia_salud');
    await driver.sleep(1500);
    await driver.findElement(By.id('txtClave')).sendKeys('20242525');
    await driver.sleep(1500);
    await driver.findElement(By.id('btnLogin')).click();
    await driver.wait(until.elementLocated(By.id('panelApp')), 5000);
    console.log('Login completado');
    await driver.sleep(1500);
  });

  afterAll(async () => {
    console.log('Cerrando navegador');
    await driver.sleep(1000);
    await driver.quit();
    console.log('========== PRUEBAS FINALIZADAS ==========\n');
  });

  test('Crear medicamento valido', async () => {
    console.log('Paso 1: Escribiendo nombre: Aspirina');
    await driver.findElement(By.id('nombreMed')).sendKeys('Aspirina');
    await driver.sleep(2500);
    
    console.log('Paso 2: Escribiendo precio: 250');
    await driver.findElement(By.id('precioMed')).sendKeys('250');
    await driver.sleep(2500);
    
    console.log('Paso 3: Escribiendo stock: 80');
    await driver.findElement(By.id('stockMed')).sendKeys('80');
    await driver.sleep(2500);
    
    console.log('Paso 4: Haciendo clic en boton guardar');
    await driver.findElement(By.id('btnAgregar')).click();
    await driver.sleep(3000);
    
    console.log('Paso 5: Verificando que aparecio en la tabla');
    let tabla = await driver.findElement(By.id('cuerpoTabla')).getText();
    console.log('Contenido de la tabla: ' + tabla.substring(0, 100));
    
    console.log('Paso 6: Tomando captura de pantalla');
    const screenshot = await driver.takeScreenshot();
    fs.writeFileSync('C:\\Users\\Anderson Agames\\Desktop\\proyecto-automatizacion-CRUD\\screenshots\\crear-valido.png', screenshot, 'base64');
    console.log('Captura guardada: crear-valido.png');
    
    expect(tabla).toContain('Aspirina');
  });

  test('Crear con nombre muy corto', async () => {
    console.log('Paso 1: Escribiendo nombre corto: Pa (solo 2 letras)');
    await driver.findElement(By.id('nombreMed')).sendKeys('Pa');
    await driver.sleep(2000);
    
    console.log('Paso 2: Escribiendo precio: 100');
    await driver.findElement(By.id('precioMed')).sendKeys('100');
    await driver.sleep(2000);
    
    console.log('Paso 3: Escribiendo stock: 10');
    await driver.findElement(By.id('stockMed')).sendKeys('10');
    await driver.sleep(2000);
    
    console.log('Paso 4: Haciendo clic en guardar');
    await driver.findElement(By.id('btnAgregar')).click();
    await driver.sleep(3000);
    
    console.log('Paso 5: Leyendo mensaje de error');
    let error = await driver.findElement(By.id('errorForm')).getText();
    console.log('Error: ' + error);
    
    console.log('Paso 6: Tomando captura de pantalla');
    const screenshot = await driver.takeScreenshot();
    fs.writeFileSync('C:\\Users\\Anderson Agames\\Desktop\\proyecto-automatizacion-CRUD\\screenshots\\crear-corto.png', screenshot, 'base64');
    console.log('Captura guardada: crear-corto.png');
    
    expect(error).toContain('3 letras');
  });

  test('Crear con precio negativo', async () => {
    console.log('Paso 1: Escribiendo nombre: Ibuprofeno');
    await driver.findElement(By.id('nombreMed')).sendKeys('Ibuprofeno');
    await driver.sleep(2000);
    
    console.log('Paso 2: Escribiendo precio negativo: -50');
    await driver.findElement(By.id('precioMed')).sendKeys('-50');
    await driver.sleep(2000);
    
    console.log('Paso 3: Escribiendo stock: 20');
    await driver.findElement(By.id('stockMed')).sendKeys('20');
    await driver.sleep(2000);
    
    console.log('Paso 4: Haciendo clic en guardar');
    await driver.findElement(By.id('btnAgregar')).click();
    await driver.sleep(3000);
    
    console.log('Paso 5: Leyendo mensaje de error');
    let error = await driver.findElement(By.id('errorForm')).getText();
    console.log('Error: ' + error);
    
    console.log('Paso 6: Tomando captura de pantalla');
    const screenshot = await driver.takeScreenshot();
    fs.writeFileSync('C:\\Users\\Anderson Agames\\Desktop\\proyecto-automatizacion-CRUD\\screenshots\\crear-negativo.png', screenshot, 'base64');
    console.log('Captura guardada: crear-negativo.png');
    
    expect(error).toContain('mayor a 0');
  });
});
