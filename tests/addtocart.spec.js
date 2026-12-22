import { test } from '@playwright/test'
import { LoginPage } from '../pages/login'
import { AddtoCart } from '../pages/addtocart'
import data from '../utils/logincredentials.json' with { type: 'json' }

test('Product added to the Cart', async ({ page }) => {
    const username = data.validusername
    const password = data.validpassword
    const login = new LoginPage(page)

    await login.navigateToApplication()
    await login.openLogin()
    await login.enterLoginDetails(username, password)
    await login.submitLogin()

    const add = new AddtoCart(page)
    await add.selectProduct()

    const productAddedAlert = page.waitForEvent('dialog')
    await add.addToCart()
    await add.confirmationPopup(productAddedAlert)
})
