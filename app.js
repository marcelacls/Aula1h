const playwright = require('playwright');

async function rodandoTeste() {
    const navegadorPadrao = await playwright.chromium.launch({ headless: false });

    const contexto = await navegadorPadrao.newContext();
    const pagina = await contexto.newPage();

    await pagina.goto('https://sp.senac.br/');

    await pagina.getByRole('link', { name: 'Meu Senac' }).click();

    await pagina.getByRole('textbox', { name: 'E-mail ou CPF' }).click();
    await pagina.getByRole('textbox', { name: 'E-mail ou CPF' }).fill('higor.vmorais');

    await pagina.getByRole('textbox', { name: 'Senha' }).click();
    await pagina.getByRole('textbox', { name: 'Senha' }).fill('');

    await pagina.getByRole('button', { name: 'Entrar' }).click();

    await pagina.pause();

    await navegadorPadrao.close();
}

rodandoTeste();