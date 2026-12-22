import { expect } from '@playwright/test'

export class AddtoCart {
    constructor(page) {
        this.page = page
    }
async selectProduct() {
    const selectproduct = this.page.locator('//a[@class="hrefch"]').first()
    await selectproduct.click()
}

async addToCart() {
    const addtocart = this.page.locator('//a[@class="btn btn-success btn-lg"]')
    await addtocart.click()
}
async confirmationPopup(productAddedAlert) {
    const alert = await productAddedAlert
    await alert.accept()
}

}



