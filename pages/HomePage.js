// pages/HomePage.js
class HomePage {
    constructor(page) {
        this.page = page;
        this.logo = page.locator('//img[@src="/documents/10710/4049264/logo.svg?v2"]');
        this.sporeniButton = page.locator('(//a[text()="Spoření"])[1]');
    }

    async goto() {
        await this.page.goto('https://www.csob.cz/');
    }

    async clickSporeni() {
        await this.sporeniButton.click();
    }
}

module.exports = { HomePage };
