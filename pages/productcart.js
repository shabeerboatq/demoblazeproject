import { expect } from '@playwright/test'
//import data from '../utils/placeorder.json' with { type: 'json' }

export class ProducttoCart {
    constructor(page) {
        this.page = page
    }

    async sortThephone() {
        const sortproduct = this.page.locator(`//a[@onclick="byCat('phone')"]`)
        await sortproduct.click()
    }

    async sortThemonitor() {
        const sortproduct = this.page.locator(`//a[@onclick="byCat('monitor')"]`)
        await sortproduct.click()
    }

    async openCart(){
        const opencart = this.page.locator('//a[@id="cartur"]')
        await opencart.click()
    }

    async placeorder() {
        const button = this.page.getByRole('button', { name: 'Place Order' })
        await button.click()
      
    }

    async name() {
    await this.page.locator('#orderModal #name').fill('shabeer')
    }

    async country(){
        const countrytorder = this.page.locator('//input[@id="country"]')
        await countrytorder.fill("india")
    }

    async city(){
        const citytorder = this.page.locator('//input[@id="city"]')
        await citytorder.fill("trivandrum")

    }

    async creditcard() {
  const modal = this.page.getByRole('dialog', { name: 'Place order' })
  await modal.getByRole('textbox', { name: 'Credit card:' }).fill('1234432156788765')
}

async month() {
  const modal = this.page.getByRole('dialog', { name: 'Place order' })
  await modal.getByRole('textbox', { name: 'Month:' }).fill('july')
}



async year() {
  const modal = this.page.getByRole('dialog', { name: 'Place order' })
  const year = modal.getByRole('textbox', { name: 'Year:' })
  await year.fill("2029")

}

async purchase() {
  const modal = this.page.locator('#orderModal')
  await modal.getByRole('button', { name: 'Purchase' }).click()
}

async purchaseAssertion() {
  await expect(
    this.page.getByRole('heading', { name: 'Thank you for your purchase!' })
  ).toBeVisible()


}

}
