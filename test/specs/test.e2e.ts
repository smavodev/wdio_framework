import { expect } from '@wdio/globals'
import LoginPage from '../../POM/login.page'
import SecurePage from '../../POM/secure.page'

describe('My Login application', () => {
    it('should login with valid credentials', async () => {
        await LoginPage.open()
        await browser.saveScreenshot('./screenshots/1_login_page.png')
        await browser.pause(2000)

        await LoginPage.login('tomsmith', 'SuperSecretPassword!')
        await browser.saveScreenshot('./screenshots/2_secure_page.png')
        await browser.pause(2000)

        await expect(SecurePage.flashAlert).toBeExisting()
        await expect(SecurePage.flashAlert).toHaveText(
            expect.stringContaining('You logged into a secure area!'))
        await expect(SecurePage.flashAlert).toMatchSnapshot('flashAlert')
    })
})

