import {test} from '@playwright/test'
import { LoginPage } from '../pages/login'
import data from '../utils/logincredentials.json' with { type: 'json' }

test('login with valid credentials',async({page})=>{
    const username = data.validusername
    const password = data.validpassword
    const ip = new LoginPage(page)
    await ip.navigateToApplication()
    await ip.openLogin()
    await ip.enterLoginDetails(username, password)
    await ip.submitLogin()
    //await page.waitForTimeout(3000)
    await ip.verifyValidLogin()

})

test.only('login with invalid username and valid password',async({page})=>{
    const username = data.invalidusername
    const password = data.validpassword
    const ip = new LoginPage(page)
    await ip.navigateToApplication()
    await ip.openLogin()
    await ip.enterLoginDetails(username, password)
    const loginAlert = page.waitForEvent('dialog')
    await ip.submitLogin()
    await ip.verifyInvalidLogin(loginAlert, 'User does not exist.')
    
})

test('login with valid username and invalid password',async({page})=>{
    const username = data.validusername
    const password = data.invalidpassword
    const ip = new LoginPage(page)
    await ip.navigateToApplication()
    await ip.openLogin()
    await ip.enterLoginDetails(username, password)
    const loginAlert = page.waitForEvent('dialog', { timeout: 10000 })
    await ip.submitLogin()
    await ip.verifyInvalidLogin(loginAlert, 'Wrong password.')
    
})

test('login with invalid username and invalid password',async({page})=>{
    const username = data.invalidusername
    const password = data.invalidpassword
    const ip = new LoginPage(page)
    await ip.navigateToApplication()
    await ip.openLogin()
    await ip.enterLoginDetails(username, password)
    const loginAlert = page.waitForEvent('dialog')
    await ip.submitLogin()
    await ip.verifyInvalidLogin(loginAlert, 'User does not exist.')
    
})