import {test,expect} from '@playwright/test'
import { Mainpage } from '../pages/mainpage'
import data from '../utils/signupcredentials.json' with {type: 'json'}

test('login with valid credentials',async({page})=>{
    const usernamevalue = data.validusername
    const passwordvalue = data.validpassword
    const ip = new Mainpage(page)
    await ip.navigatetoapplication()
    await ip.loginnavigation()
    await ip.logindata(usernamevalue, passwordvalue)
    await ip.loginup()
    await page.waitForTimeout(3000)
    await ip.verifyvalidloginassertion()

})

test('login with invalid username and valid password',async({page})=>{
    const usernamevalue = data.invalidusername
    const passwordvalue = data.validpassword
    const ip = new Mainpage(page)
    await ip.navigatetoapplication()
    await ip.loginnavigation()
    await ip.logindata(usernamevalue, passwordvalue)
    const loginalert = page.waitForEvent('dialog')
    await ip.loginup()
    await ip.verifyinvalidloginassersion(loginalert, 'User does not exist.')
    
})

test('login with valid username and invalid password',async({page})=>{
    const usernamevalue = data.validusername
    const passwordvalue = data.invalidpassword
    const ip = new Mainpage(page)
    await ip.navigatetoapplication()
    await ip.loginnavigation()
    await ip.logindata(usernamevalue, passwordvalue)
    const loginalert = page.waitForEvent('dialog', { timeout: 10000 })
    await ip.loginup()
    await ip.verifyinvalidloginassersion(loginalert, 'Wrong password.')
    
})

test('login with invalid username and invalid password',async({page})=>{
    const usernamevalue = data.invalidusername
    const passwordvalue = data.invalidpassword
    const ip = new Mainpage(page)
    await ip.navigatetoapplication()
    await ip.loginnavigation()
    await ip.logindata(usernamevalue, passwordvalue)
    const loginalert = page.waitForEvent('dialog')
    await ip.loginup()
    await ip.verifyinvalidloginassersion(loginalert, 'User does not exist.')
    
})