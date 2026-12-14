import { expect } from '@playwright/test'

export class SignupPage {
    constructor(page) {
        this.page = page
        this.signupLink = page.locator('#signin2')
    }

    async navigateToApplication() {
        await this.page.goto('https://www.demoblaze.com', {
            waitUntil: 'domcontentloaded',
            timeout: 30000
        })
    }

    async openSignup() {
        await this.signupLink.click()
    }

    async enterSignupDetails(username, password) {
        const dialog = this.page.getByRole('dialog', { name: 'Sign up' })

        await dialog.getByLabel('Username:').fill(username)
        await dialog.getByLabel('Password:').fill(password)
    }

    async submitSignup() {
        const dialog = this.page.getByRole('dialog', { name: 'Sign up' })
        await dialog.getByRole('button', { name: 'Sign up' }).click()
    }

    async closeSignup() {
        const dialog = this.page.getByRole('dialog', { name: 'Sign up' })
        await dialog.getByRole('button', { name: 'Close' }).click()
    }

    async verifyAlreadyExists(signupAlert) {
        const alert = await signupAlert
        expect(alert.type()).toBe('alert')
        expect(alert.message()).toBe('This user already exist.')
        await alert.accept()
    }

    async verifySuccess(signupAlert) {
        const alert = await signupAlert
        expect(alert.type()).toBe('alert')
        expect(alert.message()).toBe('Sign up successful.')
        await alert.accept()
    }

    async verifySignupCancelled() {
        await expect(this.page).toHaveURL('https://www.demoblaze.com/')
    }
}