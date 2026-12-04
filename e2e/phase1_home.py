import asyncio
from playwright.async_api import async_playwright, expect
R=[]
def ok(name, cond): R.append(('PASS' if cond else 'FAIL', name))
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--no-sandbox'])
        ctx=await b.new_context(viewport={'width':1440,'height':900})
        pg=await ctx.new_page(); errs=[]
        pg.on('pageerror', lambda e: errs.append(str(e)))
        pg.on('console', lambda m: errs.append(m.text) if m.type=='error' else None)
        await pg.goto('http://localhost:3100/', wait_until='networkidle')
        ok('single h1', await pg.locator('h1').count()==1)
        # hero
        s0=await pg.locator('[data-slide="0"]').get_attribute('aria-hidden')
        await pg.get_by_label('Next slide').click(); await pg.wait_for_timeout(400)
        ok('hero next', await pg.locator('[data-slide="1"]').get_attribute('aria-hidden')=='false')
        await pg.get_by_label('Show slide 4').click(); await pg.wait_for_timeout(300)
        ok('hero dots', await pg.locator('[data-slide="3"]').get_attribute('aria-hidden')=='false')
        # add to cart
        await pg.get_by_label('Add Avakaya Mango Pickle to cart').click()
        ok('cart badge 1', await pg.get_by_label('Cart, 1 items').count()==1)
        ok('toast', await pg.get_by_text('Avakaya Mango Pickle added to cart').count()>=1)
        await pg.get_by_label('Increase Avakaya Mango Pickle quantity').click()
        ok('cart badge 2', await pg.get_by_label('Cart, 2 items').count()==1)
        await pg.get_by_label('Add Chicken Pickle to cart').click()
        ok('cart badge 3', await pg.get_by_label('Cart, 3 items').count()==1)
        # wishlist
        await pg.get_by_label('Add Gongura Pickle to wishlist').click()
        ok('wishlist pressed', await pg.get_by_label('Remove Gongura Pickle from wishlist').get_attribute('aria-pressed')=='true')
        ok('wishlist count', await pg.get_by_label('Wishlist, 1 items').count()==1)
        # persistence
        await pg.reload(wait_until='networkidle')
        ok('cart persists', await pg.get_by_label('Cart, 3 items').count()==1)
        # search suggestions
        await pg.fill('#site-search','gong'); await pg.wait_for_timeout(200)
        ok('search suggestion', await pg.get_by_role('option', name='Gongura Pickle').count()==1)
        await pg.keyboard.press('Enter'); await pg.wait_for_url('**/shop?q=gong'); await pg.wait_for_load_state('networkidle')
        ok('search page', 'Results for' in await pg.locator('h1').inner_text())
        await pg.goto('http://localhost:3100/', wait_until='networkidle')
        # location
        await pg.get_by_label('Delivery location').first.click()
        dlg=pg.locator('dialog[open]'); ok('location opens', await dlg.count()==1)
        await pg.fill('#pincode','12'); await pg.get_by_role('button', name='Check', exact=True).click()
        ok('pincode validation', await pg.get_by_text('valid 6-digit').count()==1)
        await pg.fill('#pincode','500081'); await pg.get_by_role('button', name='Check', exact=True).click(); await pg.wait_for_timeout(200)
        ok('pincode saved', await pg.get_by_text('Pincode 500081 saved').count()==1)
        await pg.keyboard.press('Escape'); await pg.wait_for_timeout(200)
        ok('dialog closes', await pg.locator('dialog[open]').count()==0)
        ok('header shows pin', await pg.get_by_text('PIN 500081').first.is_visible())
        # check serviceability button
        await pg.get_by_role('button', name='Check Serviceability').click(); await pg.wait_for_timeout(200)
        ok('serviceability opens dialog', await pg.locator('dialog[open]').count()==1)
        await pg.keyboard.press('Escape')
        # FAQ
        q=pg.get_by_role('button', name='How are the batters delivered?')
        await q.click(); ok('faq expands', await q.get_attribute('aria-expanded')=='true')
        await q.focus(); await pg.keyboard.press('Enter'); ok('faq keyboard collapse', await q.get_attribute('aria-expanded')=='false')
        # testimonials
        nxt=pg.get_by_label('Next Customer testimonials')
        ok('testimonial next enabled', await nxt.is_enabled())
        await nxt.click(); await pg.wait_for_timeout(700)
        sl=await pg.evaluate("document.querySelector('[aria-label=\"Customer testimonials items\"]').scrollLeft")
        ok('testimonial scrolled', sl>50)
        # account dropdown
        await pg.get_by_role('button', name='Account').click()
        ok('account menu', await pg.get_by_role('link', name='My Orders').count()==1)
        await pg.keyboard.press('Escape')
        # category card & footer link navigation
        await pg.locator('a[href="/shop/karam-podi"]').first.click(); await pg.wait_for_url('**/shop/karam-podi')
        ok('category route', 'Karam Podi' in await pg.locator('h1').inner_text())
        await pg.goto('http://localhost:3100/', wait_until='networkidle')
        await pg.locator('footer a[href="/pages/privacy-policy"]').click(); await pg.wait_for_url('**/pages/privacy-policy')
        ok('footer route', 'Privacy Policy' in await pg.locator('h1').inner_text())
        await pg.goto('http://localhost:3100/cart', wait_until='networkidle')
        ok('cart page lists', await pg.get_by_text('Subtotal (3 items)').count()==1)
        # all nav + footer links resolve
        await pg.goto('http://localhost:3100/', wait_until='networkidle')
        hrefs=set(await pg.eval_on_selector_all('a[href^="/"]','els=>els.map(e=>e.getAttribute("href").split("#")[0])'))
        bad=[]
        for h in hrefs:
            r=await ctx.request.get('http://localhost:3100'+(h or '/'))
            if r.status>=400: bad.append((h,r.status))
        ok(f'internal links ok ({len(hrefs)})', not bad)
        if bad: print(bad)
        # keyboard: tab reaches search
        ok('no console errors', not errs); print(errs[:5])
        await b.close()
asyncio.run(main())
for r in R: print(*r)
