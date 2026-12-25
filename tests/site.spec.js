import { test, expect } from '@playwright/test'

test.use({channel:'chrome',reducedMotion:'reduce'})
for (let width of [390,1440,320,768,1024]) {
  test('Layout and enquiry at '+width, async ({page},info)=>{
    const errors=[]
    page.on('pageerror',e=>errors.push(e.message))
    await page.setViewportSize({width,height:width<768?800:900})
    await page.goto('http://127.0.0.1:5173')
    await page.waitForSelector('h1')
    await page.evaluate(async()=>{
      await document.fonts.ready
      await Promise.all([...document.images].map(img=>{img.loading='eager';return img.decode()}))
    })
    expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBe(width)
    const assets=await page.evaluate(()=>[...document.images].map(i=>[i.getAttribute('src'),i.parentElement.offsetWidth,i.parentElement.offsetHeight]))
    expect(assets.map(([src])=>src)).toEqual(['Home','CardioStudio','CardioStudio','FreeWeights','MainFloor','FreeWeights','ChalkStation'].map(name=>'/'+name+'.png').concat('/WhatsAppMark.svg'))
    expect(assets.every(([,w,h])=>w>0 && h>0)).toBe(true)
    if([1440,390].includes(width)){
      console.log(assets)
      await page.screenshot({path:info.outputPath('page-'+width+'.png'),fullPage:true})
    }
    const floating = page.locator('.whatsapp')
    const start=await floating.boundingBox()
    if(width<=940){
      await page.getByRole('button',{name:'Open menu'}).click()
      await page.locator('#mobile-menu').getByText('Membership').click()
      await expect(page.locator('#mobile-menu')).toBeHidden()
    }else await page.locator('header').getByText('Join now').click()
    await expect(page).toHaveURL(/#membership$/)
    for (const name of ['Monthly','Quarterly','Annual']) {
      await page.locator('.plan').filter({hasText:name}).click()
      await expect(page).toHaveURL(/#membership$/)
      await expect(page.locator('.plan-details:visible')).toHaveCount(width < 768 ? 1 : 3)
      await expect(page.locator('#details-'+name)).toBeVisible()
    }
    await page.getByRole('link',{name:'Enquire about Annual'}).click()
    await expect(page).toHaveURL(/#contact$/)
    await expect(page.locator('select')).toHaveValue('Annual')
    expect((await floating.boundingBox()).y).toBe(start.y)
    await page.getByLabel('Full name').fill('Demo Visitor')
    await page.getByLabel('Phone number').fill('+91 99999 00000')
    await page.getByText('Send enquiry').click()
    await expect(page.getByRole('dialog')).toContainText('Annual')
    await page.keyboard.press('Escape')
    await page.locator('summary').last().click()
    await expect(page.locator('details').last().locator('p')).toBeVisible()
    await floating.click()
    await expect(page.locator('#contact')).toBeInViewport()
    expect(errors).toEqual([])
  })
}

