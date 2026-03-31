const { Builder, By, until } = require('selenium-webdriver');
const edge = require('selenium-webdriver/edge');
const fs = require('fs');

describe('Pruebas de Leer Medicamentos', () => {
  let driver;

  beforeAll(async () => {
    console.log('========== INICIANDO PRUEBAS DE LEER ==========');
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

  test('La tabla de medicamentos se carga', async () => {
    console.log('Paso 1: Localizando la tabla de medicamentos');
    let tabla = await driver.findElement(By.id('cuerpoTabla'));
    console.log('Paso 2: Verificando que es visible');
    let visible = await tabla.isDisplayed();
    console.log('Tabla visible: ' + visible);
    
    await driver.sleep(2000);
    
    console.log('Paso 3: Tomando captura de pantalla');
    const screenshot = await driver.takeScreenshot();
    fs.writeFileSync('C:\\Users\\Anderson Agames\\Desktop\\proyecto-automatizacion-CRUD\\screenshots\\leer-tabla.png', screenshot, 'base64');
    console.log('Captura guardada: leer-tabla.png');
    
    expect(visible).toBe(true);
  });

  test('Hay al menos un medicamento en la lista', async () => {
    console.log('Paso 1: Obteniendo el texto de la tabla');
    let texto = await driver.findElement(By.id('cuerpoTabla')).getText();
    console.log('Paso 2: Texto encontrado (primeros 100 caracteres): ' + texto.substring(0, 100));
    console.log('Longitud total: ' + texto.length);
    
    await driver.sleep(2000);
    
    console.log('Paso 3: Tomando captura de pantalla');
    const screenshot = await driver.takeScreenshot();
    fs.writeFileSync('C:\\Users\\Anderson Agames\\Desktop\\proyecto-automatizacion-CRUD\\screenshots\\leer-lista.png', screenshot, 'base64');
    console.log('Captura guardada: leer-lista.png');
    
    expect(texto.length).toBeGreaterThan(0);
  });

  test('Los medicamentos tienen botones de editar y eliminar', async () => {
    console.log('Paso 1: Buscando botones de editar');
    let botonesEditar = await driver.findElements(By.xpath("//button[contains(text(),'Editar')]"));
    console.log('Botones de editar encontrados: ' + botonesEditar.length);
    
    console.log('Paso 2: Buscando botones de eliminar');
    let botonesEliminar = await driver.findElements(By.xpath("//button[contains(text(),'Eliminar')]"));
    console.log('Botones de eliminar encontrados: ' + botonesEliminar.length);
    
    await driver.sleep(2000);
    
    console.log('Paso 3: Tomando captura de pantalla');
    const screenshot = await driver.takeScreenshot();
    fs.writeFileSync('C:\\Users\\Anderson Agames\\Desktop\\proyecto-automatizacion-CRUD\\screenshots\\leer-botones.png', screenshot, 'base64');
    console.log('Captura guardada: leer-botones.png');
    
    expect(botonesEditar.length).toBeGreaterThan(0);
    expect(botonesEliminar.length).toBeGreaterThan(0);
  });
});
