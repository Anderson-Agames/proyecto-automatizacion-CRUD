const { Builder, By, until } = require('selenium-webdriver');
const edge = require('selenium-webdriver/edge');
const fs = require('fs');

describe('Pruebas de Eliminar Medicamento', () => {
  let driver;

  beforeAll(async () => {
    console.log('========== INICIANDO PRUEBAS DE ELIMINAR ==========');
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

  test('El boton eliminar existe', async () => {
    console.log('Paso 1: Buscando todos los botones de eliminar');
    let botones = await driver.findElements(By.xpath("//button[contains(text(),'Eliminar')]"));
    console.log('Cantidad de botones encontrados: ' + botones.length);
    
    await driver.sleep(2000);
    
    console.log('Paso 2: Tomando captura de pantalla');
    const screenshot = await driver.takeScreenshot();
    fs.writeFileSync('C:\\Users\\Anderson Agames\\Desktop\\proyecto-automatizacion-CRUD\\screenshots\\eliminar-existe.png', screenshot, 'base64');
    console.log('Captura guardada: eliminar-existe.png');
    
    expect(botones.length).toBeGreaterThan(0);
  });

  test('El boton eliminar es visible', async () => {
    console.log('Paso 1: Seleccionando el primer boton eliminar');
    let primerBoton = await driver.findElement(By.xpath("//button[contains(text(),'Eliminar')]"));
    console.log('Paso 2: Verificando si es visible');
    let visible = await primerBoton.isDisplayed();
    console.log('Boton visible: ' + visible);
    
    await driver.sleep(2000);
    
    console.log('Paso 3: Tomando captura de pantalla');
    const screenshot = await driver.takeScreenshot();
    fs.writeFileSync('C:\\Users\\Anderson Agames\\Desktop\\proyecto-automatizacion-CRUD\\screenshots\\eliminar-visible.png', screenshot, 'base64');
    console.log('Captura guardada: eliminar-visible.png');
    
    expect(visible).toBe(true);
  });

  test('Hay al menos un medicamento para eliminar', async () => {
    console.log('Paso 1: Obteniendo el contenido de la tabla');
    let texto = await driver.findElement(By.id('cuerpoTabla')).getText();
    console.log('Longitud del texto encontrado: ' + texto.length + ' caracteres');
    
    let hayContenido = texto.length > 0;
    console.log('Hay medicamentos en la lista: ' + hayContenido);
    
    await driver.sleep(2000);
    
    console.log('Paso 2: Tomando captura de pantalla');
    const screenshot = await driver.takeScreenshot();
    fs.writeFileSync('C:\\Users\\Anderson Agames\\Desktop\\proyecto-automatizacion-CRUD\\screenshots\\eliminar-contenido.png', screenshot, 'base64');
    console.log('Captura guardada: eliminar-contenido.png');
    
    expect(texto.length).toBeGreaterThan(0);
  });
});
