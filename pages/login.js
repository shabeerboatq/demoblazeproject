import { expect } from '@playwright/test'

export class LoginPage {
    constructor(page) {
        this.page = page
        this.loginLink = page.locator('#login2')
    }

    async navigateToApplication() {
        await this.page.goto('https://www.demoblaze.com', {
            waitUntil: 'domcontentloaded',
            timeout: 30000
        })
    }

    async openLogin() {
        await this.loginLink.click()
    }

    async enterLoginDetails(username, password) {
        const dialog = this.page.locator('#logInModal')
        await dialog.locator('#loginusername').fill(username)
        await dialog.locator('#loginpassword').fill(password)
    }

    async submitLogin() {
        const dialog = this.page.getByRole('dialog', { name: 'Log in' })
        await dialog.getByRole('button', { name: 'Log in' }).click()
    }

    async closeLogin() {
        const dialog = this.page.getByRole('dialog', { name: 'Log in' })
        await dialog.getByRole('button', { name: 'Close' }).click()
    }

    async verifyInvalidLogin(loginAlert, expectedMessage) {
        const alert = await loginAlert
        expect(alert.type()).toBe('alert')
        expect(alert.message()).toBe(expectedMessage)
        await alert.accept()
    }

    async verifyValidLogin() {
        await expect(this.page.locator('#nameofuser')).toContainText('Welcome')
    }
}