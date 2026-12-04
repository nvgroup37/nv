import asyncio, re
from playwright.async_api import async_playwright
R=[]
def ok(n,c): R.append(('PASS' if c else 'FAIL', n))
B='http://localhost:3100'
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--no-sandbox'])
        ctx=await b.new_context(viewport={'width':1440,'height':900}); await ctx.grant_permissions(['clipboard-read','clipboard-write'])
        pg=await ctx.new_page(); errs=[]
        pg.on('pageerror', lambda e: errs.append(str(e)))
        pg.on('console', lambda m: errs.append(m.text) if m.type=='error' else None)
        # routes
        for slug,name in [('avakaya-mango-pickle','Avakaya Mango Pickle'),('gongura-pickle','Gongura Pickle'),('chicken-pickle','Chicken Pickle'),('hyderabad-gravy-sauce','Hyderabad Gravy Sauce'),('tandoori-marinade','Tandoori Marinade'),('sambar-premix','Sambar Premix'),('millet-dosa-batter','Millet Dosa Batter')]:
            r=await pg.goto(f'{B}/product/{slug}', wait_until='networkidle')
            ok(f'route {slug}', r.status==200 and await pg.locator('h1').inner_text()==name)
        r=await pg.goto(B+'/product/not-a-product'); ok('404 unknown product', r.status==404); errs.clear()
        await pg.goto(B+'/product/avakaya-mango-pickle', wait_until='networkidle')
        # breadcrumbs
        crumbs=await pg.locator('nav[aria-label=Breadcrumb] a').all_inner_texts()
        ok('breadcrumbs', crumbs==['Home','Veg Pickles','Mango Pickles'])
        # gallery
        main=pg.locator('section[aria-label$="images"] img').nth(4)
        first=await pg.locator('section[aria-label$="images"] div.cursor-zoom-in img').get_attribute('src')
        await pg.get_by_label('View image 2 of 4').click(); await pg.wait_for_timeout(200)
        second=await pg.locator('section[aria-label$="images"] div.cursor-zoom-in img').get_attribute('src')
        ok('thumbnail changes image', first!=second and 'avakaya-mango-pickle-2' in second)
        ok('thumb current', await pg.get_by_label('View image 2 of 4').get_attribute('aria-current')=='true')
        await pg.get_by_label('Next image').first.click(); await pg.wait_for_timeout(150)
        ok('next arrow', await pg.get_by_label('View image 3 of 4').get_attribute('aria-current')=='true')
        await pg.get_by_label('View image 3 of 4').focus(); await pg.keyboard.press('ArrowRight'); await pg.wait_for_timeout(150)
        ok('keyboard arrow', await pg.get_by_label('View image 4 of 4').get_attribute('aria-current')=='true')
        box=await pg.locator('div.cursor-zoom-in').bounding_box()
        await pg.mouse.move(box['x']+box['width']*0.3, box['y']+box['height']*0.3); await pg.wait_for_timeout(150)
        st=await pg.locator('div.cursor-zoom-in [data-zoom-layer]').get_attribute('style')
        ok('hover zoom', st is not None and 'scale(1.9)' in st)
        await pg.mouse.click(box['x']+box['width']*0.5, box['y']+box['height']*0.6); await pg.wait_for_timeout(250)
        ok('lightbox opens', await pg.locator('dialog[open][aria-label$="image viewer"]').count()==1)
        await pg.keyboard.press('ArrowLeft'); await pg.wait_for_timeout(100)
        ok('lightbox keyboard', '3 / 4' in await pg.locator('dialog[open] p').first.inner_text())
        await pg.keyboard.press('Escape'); await pg.wait_for_timeout(200)
        ok('lightbox closes (Esc)', await pg.locator('dialog[open]').count()==0)
        # variants
        await pg.locator('label:has-text("500 g")').first.click(); await pg.wait_for_timeout(100)
        ok('variant price updates', '₹549' in await pg.locator('main span.sm\\:text-\\[40px\\]').inner_text())
        ok('variant mrp/discount', '8% OFF' in await pg.locator('main').inner_text())
        # quantity
        await pg.get_by_role('button', name='Increase quantity').click(); await pg.get_by_role('button', name='Increase quantity').click()
        ok('qty 3', (await pg.locator('output').first.inner_text())=='3')
        await pg.get_by_role('button', name='Decrease quantity').click()
        ok('qty 2', (await pg.locator('output').first.inner_text())=='2')
        await pg.get_by_role('button', name='Decrease quantity').click()
        ok('qty min 1 disabled', await pg.get_by_role('button', name='Decrease quantity').is_disabled())
        # add to cart w/ variant
        await pg.get_by_role('button', name='Increase quantity').click()
        await pg.get_by_role('button', name='Add to Cart', exact=True).click(); await pg.wait_for_timeout(150)
        ok('cart count 2', await pg.get_by_label('Cart, 2 items').count()==1)
        ok('toast variant', await pg.get_by_text('Avakaya Mango Pickle (500 g) × 2 added to cart').count()>=1)
        await pg.get_by_role('button', name='Add to Cart', exact=True).click(); await pg.wait_for_timeout(150)
        ok('duplicate merges -> 4', await pg.get_by_label('Cart, 4 items').count()==1)
        lines=await pg.evaluate("JSON.parse(localStorage.getItem('nv-cart-v2'))")
        ok('single cart row for variant', len(lines)==1 and lines[0]['variantId']=='avakaya-mango-pickle--500g' and lines[0]['qty']==4)
        await pg.locator('label:has-text("250 g")').first.click()
        await pg.get_by_role('button', name='Add to Cart', exact=True).click(); await pg.wait_for_timeout(150)
        lines=await pg.evaluate("JSON.parse(localStorage.getItem('nv-cart-v2'))")
        ok('different variant = new row', len(lines)==2)
        # wishlist + share
        await pg.get_by_role('button', name='Add to Wishlist').click(); await pg.wait_for_timeout(100)
        ok('wishlist toggled', await pg.get_by_role('button', name='Saved to Wishlist').count()==1 and await pg.get_by_label('Wishlist, 1 items').count()==1)
        await pg.evaluate("delete navigator.share")
        await pg.get_by_role('button', name='Share', exact=True).click(); await pg.wait_for_timeout(200)
        clip=await pg.evaluate("navigator.clipboard.readText()")
        ok('share copies canonical url', clip.endswith('/product/avakaya-mango-pickle') and await pg.get_by_text('Product link copied').count()>=1)
        # delivery
        await pg.fill('#pdp-pincode','1234'); await pg.get_by_role('button', name='Check', exact=True).click(); await pg.wait_for_timeout(100)
        ok('invalid pincode', await pg.get_by_text('valid 6-digit').count()>=1)
        await pg.fill('#pdp-pincode','500081'); await pg.get_by_role('button', name='Check', exact=True).click(); await pg.wait_for_timeout(100)
        ok('not-configured state', await pg.get_by_text("Live delivery checks aren't connected yet").count()==1)
        # tabs
        tabs=await pg.get_by_role('tab').all_inner_texts()
        ok('tabs present', tabs==['Description','Ingredients','Nutrition Info','Storage & Shelf Life','How to Use','Delivery Info','Reviews'])
        await pg.get_by_role('tab', name='Description').focus(); await pg.keyboard.press('ArrowRight')
        ok('tab keyboard', await pg.get_by_role('tab', name='Ingredients').get_attribute('aria-selected')=='true')
        ok('ingredients pending', await pg.get_by_text('confirmed ingredient list').count()==1)
        for t,txt in [('Nutrition Info','Nutritional information will be published'),('Storage & Shelf Life','best-before date'),('How to Use','clean, dry spoon'),('Reviews','No reviews yet')]:
            await pg.get_by_role('tab', name=t).click(); ok(f'tab {t}', await pg.get_by_role('tabpanel').filter(has_text=txt).count()==1)
        # FBT
        total=pg.locator('section[aria-labelledby=fbt-heading] span.text-\\[30px\\]')
        t0=await total.inner_text()
        await pg.get_by_label('Include Gongura Pickle').uncheck(); await pg.wait_for_timeout(100)
        t1=await total.inner_text()
        ok('fbt total recalculates', t0=='₹946' and t1=='₹647')
        await pg.get_by_role('button', name='Add Selected to Cart').click(); await pg.wait_for_timeout(150)
        lines=await pg.evaluate("JSON.parse(localStorage.getItem('nv-cart-v2'))")
        ids=sorted(l['productId'] for l in lines)
        ok('fbt adds only selected', 'gongura-pickle' not in ids and 'nalla-karam-podi' in ids and 'plain-rice-dosa-batter' in ids)
        # FAQ
        q=pg.get_by_role('button', name='What pack sizes are available?'); await q.click()
        ok('product faq', await q.get_attribute('aria-expanded')=='true')
        # related nav + recently viewed
        href=await pg.locator('section[aria-labelledby=related-heading] h3 a').first.get_attribute('href')
        await pg.locator('section[aria-labelledby=related-heading] h3 a').first.click(); await pg.wait_for_url('**'+href); await pg.wait_for_load_state('networkidle')
        ok('related navigates', pg.url.endswith(href) and 'avakaya' not in href)
        ok('recently viewed shows avakaya', await pg.locator('section[aria-labelledby=recent-heading]').get_by_text('Avakaya Mango Pickle').count()>=1)
        # buy now
        await pg.goto(B+'/product/sambar-premix', wait_until='networkidle')
        await pg.get_by_role('button', name='Buy Now').click(); await pg.wait_for_url('**/cart'); await pg.wait_for_load_state('networkidle')
        ok('buy now -> cart with item', await pg.get_by_role('link', name='Sambar Premix').count()==1)
        # batter messaging
        await pg.goto(B+'/product/millet-dosa-batter', wait_until='networkidle')
        ok('batter fresh notice', await pg.get_by_text('Fresh, refrigerated product').count()==1 and await pg.get_by_text('Keep Refrigerated').count()>=1)
        await pg.fill('#pdp-pincode','500081'); await pg.get_by_role('button', name='Check', exact=True).click(); await pg.wait_for_timeout(100)
        ok('batter not-configured mentions chilled', await pg.get_by_text('chilled delivery for fresh batter').count()==1)
        # single-image product has no thumbnails
        ok('single image no thumbs', await pg.get_by_label(re.compile('View image')).count()==0 and await pg.get_by_label('Next image').count()==0)
        # allergen
        await pg.goto(B+'/product/palli-karam-podi', wait_until='networkidle'); await pg.get_by_role('tab', name='Ingredients').click()
        ok('peanut allergen shown', await pg.get_by_text(re.compile('contains peanut')).count()==1)
        # SEO
        await pg.goto(B+'/product/avakaya-mango-pickle', wait_until='networkidle')
        canon=await pg.locator('link[rel=canonical]').get_attribute('href')
        ld=await pg.eval_on_selector_all('script[type="application/ld+json"]','els=>els.map(e=>JSON.parse(e.textContent))')
        prod=[x for x in ld if x.get('@type')=='Product'][0]
        ok('canonical', canon.endswith('/product/avakaya-mango-pickle'))
        ok('product LD has no fabricated offers/ratings', 'offers' not in prod and 'aggregateRating' not in prod and prod['name']=='Avakaya Mango Pickle')
        ok('title', 'Avakaya Mango Pickle' in await pg.title())
        # listing card links to pdp
        await pg.goto(B+'/shop/marinades', wait_until='networkidle')
        await pg.locator('main article h3 a').first.click(); await pg.wait_for_url(re.compile('/product/')); ok('card -> pdp', True)
        ok('no console errors', not errs); print(errs[:4])
        await b.close()
asyncio.run(main())
for r in R: print(*r)
