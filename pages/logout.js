import { expect } from '@playwright/test'

export class Logout {
    constructor(page) {
        this.page = page
    }

async logout() {
    const logoutbutton = this.page.locator(`//a[@id="logout2"]`)
        await logoutbutton.click()
    }    

async verifyLogout() {
        await expect(this.page).toHaveURL('https://www.demoblaze.com/index.html')
    }

}