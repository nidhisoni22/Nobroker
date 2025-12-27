export class Homepage{
    constructor(page){
        this.page=page;
        this.menuButton=page.getByText('Menu');
        this.PaintAndClean=page.locator('#main-menu').getByText('Painting & Cleaning');
        this.city= page.locator('div').filter({ hasText: /^Pune$/ })
        //locator chaining .

    }
     
    async openPaintAndClean() {
        await this.menuButton.click();
        await this.PaintAndClean.click();
        await this.city.first().click();
      }
}
