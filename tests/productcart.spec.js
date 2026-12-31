import { test } from '@playwright/test'
import { LoginPage } from '../pages/login'
import { ProducttoCart } from '../pages/productcart'
import { AddtoCart } from '../pages/addtocart'
import data from '../utils/logincredentials.json' with { type: 'json' }
//import data from '../utils/placeorder.json' with { type: 'json' }

test.only('Phone purchase to cart',async({page})=>{
    const username = data.validusername
    const password = data.validpassword
    const login = new LoginPage(page)

    await login.navigateToApplication()
    await login.openLogin()
    await login.enterLoginDetails(username, password)
    await login.submitLogin()

    const sort = new ProducttoCart(page)
    await sort.sortThephone()

    const add = new AddtoCart(page)
    await add.selectProduct()

    const productAddedAlert = page.waitForEvent('dialog')
    await add.addToCart()
    await add.confirmationPopup(productAddedAlert)

    await sort.openCart()
    await sort.placeorder()

    await sort.name()
    await sort.country()
    await sort.city()
    await sort.creditcard()
    await sort.month()
    await sort.year()
    await sort.purchase()
    await sort.purchaseAssertion()

})

test('Monitor purchase to cart',async({page})=>{
    const username = data.validusername
    const password = data.validpassword
    const login = new LoginPage(page)

    await login.navigateToApplication()
    await login.openLogin()
    await login.enterLoginDetails(username, password)
    await login.submitLogin()

    const sort = new ProducttoCart(page)
    await sort.sortThemonitor()

    const add = new AddtoCart(page)
    await add.selectProduct()

    const productAddedAlert = page.waitForEvent('dialog')
    await add.addToCart()
    await add.confirmationPopup(productAddedAlert)

    await sort.openCart()
    await sort.placeorder()

    await sort.name()
    await sort.country()
    await sort.city()
    await sort.creditcard()
    await sort.month()
    await sort.year()
    await sort.purchase()
   await sort.purchaseAssertion()
    
})