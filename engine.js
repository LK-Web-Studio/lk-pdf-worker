const puppeteer = require('puppeteer');
const fs = require('fs');

(async () => {
    // Pegamos o HTML que o seu bot enviou através dos argumentos do GitHub
    const htmlInput = process.env.HTML_CONTENT;
    const fileName = process.env.FILE_NAME || 'relatorio.pdf';

    const browser = await puppeteer.launch({ 
        headless: "new",
        args: ['--no-sandbox'] 
    });
    const page = await browser.newPage();
    
    // Definimos o conteúdo que veio lá do seu Raspberry Pi
    await page.setContent(htmlInput, { waitUntil: 'networkidle0' });
    
    await page.pdf({
        path: fileName,
        printBackground: true,
        width: '1920px',
        height: '1080px'
    });

    await browser.close();
    console.log(`PDF ${fileName} gerado com sucesso.`);
})();