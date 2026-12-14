import {test,expect} from '@playwright/test'
import { Mainpage } from '../pages/mainpage'
import data from '../utils/signupcredentials.json' with {type: 'json'}

test ('User signup new user', async({page})=>{
    const usernamevalue = data.validusername
    const passwordvalue = data.validpassword
    const ip = new Mainpage(page)
    await ip.navigatetoapplication()
    await ip.signupnavigation()
    await ip.signupdata(usernamevalue, passwordvalue)
    const signupalert = page.waitForEvent('dialog')
    await ip.signup()
    await page.waitForTimeout(3000)
    await ip.verifysignupalreadyexistassertion(signupAlert)
        

})

test('User signup already registered user', async({page})=>{
    const usernamevalue = data.validusername
    const passwordvalue = data.validpassword
    const ip = new Mainpage(page)
    await ip.navigatetoapplication()
    await ip.signupnavigation()
    await ip.signupdata(usernamevalue, passwordvalue)
    const signupalert = page.waitForEvent('dialog')
    await ip.signup()
    await page.waitForTimeout(3000)
    await ip.verifysignupalreadyexistassertion(signupalert)
    await page.waitForTimeout(3000)
})

test('User cancel after entering sign up details', async({page})=>{
    const ip = new Mainpage(page)
    await ip.navigatetoapplication()
    await ip.signupnavigation()
    await ip.signupdata(data.validusername, data.validpassword)
    await ip.closeSignup()
    await ip.verifysignupcancelassersion()


})