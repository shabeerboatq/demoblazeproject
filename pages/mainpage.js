import { expect } from "@playwright/test";
export class Mainpage{
    constructor(page){
        this.page=page
        this.signuplink = page.locator('//a[@id="signin2"]')
        this.username = page.locator('//input[@id="sign-username"]')
        this.password = page.locator('//input[@id="sign-password"]')
        this.signupbutton = page.getByText('Sign up')
        this.close = page.getByText('Close')
        this.loginlink = page.locator('//a[@id="login2"]')
        this.loginusername = page.locator('//input[@id="loginusername"]')
        this.loginpassword = page.locator('//input[@id="loginpassword"]')
    }

    async navigatetoapplication(){
        await this.page.goto('https://www.demoblaze.com', {waitUntil: 'domcontentloaded',timeout: 30000})
        }

    async signupnavigation(){
        await this.signuplink.click()
        }

    async loginnavigation(){
        await this.loginlink.click()
        }

    async signupdata(usernamevalue, passwordvalue){
        const dialog = this.page.getByRole('dialog', { name: 'Sign up' })
        await dialog.getByLabel('Username:').fill(usernamevalue)
        await dialog.getByLabel('Password:').fill(passwordvalue)
        }

    async signup() {
        const dialog = this.page.getByRole('dialog', { name: 'Sign up' })
        await dialog.getByRole('button', { name: 'Sign up' }).click()
        }

    async closeSignup() {
        const dialog = this.page.getByRole('dialog', { name: 'Sign up' })
        await dialog.locator('.modal-footer').getByRole('button', { name: 'Close' }).click()
        }

    async loginup() {
        const dialog = this.page.getByRole('dialog', { name: 'Log in' });
        await dialog.getByRole('button', { name: 'Log in' }).click();
        }

    async closelogin() {
        const dialog = this.page.getByRole('dialog', { name: 'Sign up' })
        await dialog.locator('.modal-footer').getByRole('button', { name: 'Close' }).click()
        }

    async logindata(usernamevalue, passwordvalue) {
        await this.loginusername.fill(usernamevalue)
        await this.loginpassword.fill(passwordvalue)
        }

    async loginup() {
        await this.page.locator('#logInModal').getByRole('button', { name: 'Log in' }).click()
        }

    async verifysignupassertion(){
        const alert = await signupalert
        expect(alert.type()).toBe('alert')
        expect(alert.message()).toBe('Sign up successful.')
        await alert.accept()
        }

    async verifysignupalreadyexistassertion(signupAlert) {
        const alert = await signupAlert
        expect(alert.type()).toBe('alert')
        expect(alert.message()).toBe('This user already exist.')
        await alert.accept()
        }

    async verifysignupcancelassersion(){
        await expect(this.page).toHaveURL('https://www.demoblaze.com/')
        }

    async verifyinvalidloginassersion(loginalert, expectedMessage){
        const alert = await loginalert
        expect(alert.type()).toBe('alert')
        expect(alert.message()).toBe(expectedMessage)
        await alert.accept()
        }

    async verifyvalidloginassertion(){
        await expect(this.page.locator('#nameofuser')).toContainText('Welcome')
        }
}