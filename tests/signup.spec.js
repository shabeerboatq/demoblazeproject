import {test} from '@playwright/test'
import { SignupPage } from '../pages/signup'
import data from '../utils/signupcredentials.json' with {type: 'json'}

test ('User signup new user', async({page})=>{
    const username = data.validusername
    const password = data.validpassword
    const ip = new SignupPage(page)
    await ip.navigateToApplication()
    await ip.openSignup()
    await ip.enterSignupDetails(username, password)
    const signupAlert = page.waitForEvent('dialog')
    await ip.submitSignup()
    await page.waitForTimeout(3000)
    await ip.verifyAlreadyExists(signupAlert)
    })

test('User signup already registered user', async({page})=>{
    const username = data.validusername
    const password = data.validpassword
    const ip = new SignupPage(page)
    await ip.navigateToApplication()
    await ip.openSignup()
    await ip.enterSignupDetails(username, password)
    const signupAlert = page.waitForEvent('dialog')
    await ip.submitSignup()
    await page.waitForTimeout(3000)
    await ip.verifyAlreadyExists(signupAlert)
    await page.waitForTimeout(3000)
})

test('User cancel after entering sign up details', async({page})=>{
    const ip = new SignupPage(page)
    await ip.navigateToApplication()
    await ip.openSignup()
    await ip.enterSignupDetails(data.validusername, data.invalidpassword)
    await ip.verifySignupCancelled
    await ip.verifySignupCancelled()


})