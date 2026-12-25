import { test, expect } from '@playwright/test'

test.use({ channel: 'chrome', reducedMotion: 'no-preference' })

for (const width of [390, 1440]) {
  test('Scroll depth and live motion preference at ' + width, async ({ page }) => {
    await page.setViewportSize({ width, height: 800 })
    await page.goto('http://127.0.0.1:5173')
    await page.waitForSelector('.photo')
    await page.evaluate(() => document.fonts.ready)
    const button = page.locator('.whatsapp')
    const initialPosition = await button.boundingBox()
    const height = await page.evaluate(() => document.documentElement.scrollHeight)
    const scroll = y => page.evaluate(top => window.scrollTo({ top, behavior: 'instant' }), y)

    const hero = page.locator('.intro')
    await hero.evaluate(el => Promise.all(el.getAnimations().map(a => a.finished)))
    const initialY = (await hero.boundingBox()).y
    await page.mouse.move(width / 2, 400)
    await page.mouse.wheel(0, 200)
    await expect.poll(() => page.evaluate(() => scrollY)).toBeGreaterThan(0)
    expect(await page.evaluate(() => scrollY)).toBeLessThan(200)
    await expect.poll(() => page.evaluate(() => scrollY)).toBe(200)
    // Rounded scrollY can reach the target before Lenis stops writing positions.
    await expect(page.locator('html')).not.toHaveClass(/lenis-scrolling/)
    await expect.poll(async () => Math.round(initialY - (await hero.boundingBox()).y)).toBe(90)
    expect((await page.locator('.hero-photo img').boundingBox()).width).toBe(width)
    for (const photo of await page.locator('.photo').all()) {
      const { top, size } = await photo.evaluate(el => {
        // Measure the layout position independently of the perspective transform.
        let top = 0
        for (let item = el; item; item = item.offsetParent) top += item.offsetTop
        return { top, size: el.offsetWidth }
      })
      const ratio = async () => (await photo.boundingBox()).width / size
      await scroll(top - 750)
      await expect.poll(ratio).toBeLessThan(.97)
      await scroll(top - 230)
      await expect.poll(ratio).toBeCloseTo(1, 2)
      await scroll(top - 750)
      await expect.poll(ratio).toBeLessThan(.97)
    }

    expect(await button.boundingBox()).toEqual(initialPosition)
    expect(await page.evaluate(() => document.documentElement.scrollHeight)).toBe(height)
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width)
    await page.emulateMedia({ reducedMotion: 'reduce' })
    await expect(page.locator('html')).toHaveCSS('scroll-behavior', 'auto')
    for (const node of await page.locator('.photo, .hero-photo img').all()) {
      await expect(node).toHaveCSS('transform', 'none')
      await expect(node).toHaveCSS('opacity', '1')
    }
    await expect(page.locator('.awaiting-entry, html.lenis')).toHaveCount(0)
    await expect(hero).toHaveCSS('translate', 'none')
    await page.emulateMedia({ reducedMotion: 'no-preference' })
    await expect(page.locator('html.lenis')).toHaveCount(1)
    await page.locator('.plan').last().click()
    await page.getByRole('link',{name:'Enquire about Annual'}).click()
    await expect(page.locator('select')).toHaveValue('Annual')
    await expect(page.locator('#contact')).toBeInViewport()
  })
}

