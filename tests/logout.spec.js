import { test } from '@playwright/test'
import { LoginPage } from '../pages/login'
import { Logout } from '../pages/logout'
import data from '../utils/logincredentials.json' with { type: 'json' }

test('Logout the application',async({page})=>{
    const username = data.validusername
    const password = data.validpassword
    const login = new LoginPage(page)

    await login.navigateToApplication()
    await login.openLogin()
    await login.enterLoginDetails(username, password)
    await login.submitLogin()

    const logout = new Logout(page)
    await logout.logout()
    await logout.verifyLogout()


})