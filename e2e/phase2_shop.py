import asyncio, re
from playwright.async_api import async_playwright
R=[]
def ok(n,c): R.append(('PASS' if c else 'FAIL', n))
B='http://localhost:3100'
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--no-sandbox'])
        ctx=await b.new_context(viewport={'width':1440,'height':900})
        pg=await ctx.new_page(); errs=[]
        pg.on('pageerror', lambda e: errs.append(str(e)))
        pg.on('console', lambda m: errs.append(m.text) if m.type=='error' else None)
        status=lambda: pg.locator('[role=status]').filter(has_text=re.compile('Showing|No products')).first.inner_text()
        await pg.goto(B+'/shop', wait_until='networkidle')
        ok('initial count', 'Showing 1 - 24 of 75' in await status())
        ok('24 cards', await pg.locator('main article').count()==24)
        # chip
        await pg.get_by_role('button', name='Non-Veg', exact=True).click(); await pg.wait_for_timeout(150)
        ok('chip non-veg 10', 'of 10' in await status())
        ok('chip in url', 'chip=non-veg' in pg.url)
        await pg.get_by_role('button', name='All', exact=True).click()
        # checkbox filters
        await pg.get_by_role('checkbox', name=re.compile(r'^Pickle,')).check(); await pg.wait_for_timeout(100)
        ok('type pickle 17', 'of 17' in await status())
        await pg.get_by_role('checkbox', name=re.compile(r'^Vegetarian,')).check(); await pg.wait_for_timeout(100)
        ok('pickle+veg 7', 'of 7' in await status())
        ok('url has type+diet', 'type=pickle' in pg.url and 'diet=vegetarian' in pg.url)
        await pg.reload(wait_until='networkidle')
        ok('refresh keeps filters', 'of 7' in await status() and await pg.get_by_role('checkbox', name=re.compile(r'^Pickle,')).is_checked())
        # sort
        await pg.get_by_label('Sort by').select_option('price-desc'); await pg.wait_for_timeout(150)
        prices=[int(x.replace('₹','').replace(',','')) for x in await pg.locator('main article p span.text-\\[18px\\]').all_inner_texts()]
        ok('sort price desc', prices==sorted(prices, reverse=True) and len(prices)==7)
        # remove pill + clear all
        await pg.get_by_label('Remove filter Vegetarian').click(); await pg.wait_for_timeout(100)
        ok('remove pill', 'of 17' in await status())
        await pg.get_by_role('button', name='Clear all', exact=True).click(); await pg.wait_for_timeout(100)
        ok('clear all', 'of 75' in await status() and 'type=' not in pg.url)
        # pagination + back
        await pg.get_by_label('Page 2').click(); await pg.wait_for_timeout(300)
        ok('page 2', 'Showing 25 - 48 of 75' in await status() and 'page=2' in pg.url)
        await pg.go_back(); await pg.wait_for_timeout(300)
        ok('back to page 1', 'Showing 1 - 24' in await status())
        await pg.get_by_label('Page 4').click(); await pg.wait_for_timeout(300)
        ok('page 4 last', 'Showing 73 - 75 of 75' in await status() and await pg.locator('main article').count()==3)
        # list view
        await pg.get_by_label('List view').click(); await pg.wait_for_timeout(150)
        ok('list view', 'view=list' in pg.url)
        await pg.get_by_label('Grid view').click()
        # price slider keyboard
        await pg.goto(B+'/shop', wait_until='networkidle')
        mx=pg.get_by_label('Maximum price'); await mx.focus()
        for _ in range(12): await pg.keyboard.press('ArrowLeft')
        await pg.wait_for_timeout(150)
        ok('price slider filters', 'max=' in pg.url and 'of 75' not in await status())
        # add to cart from listing
        await pg.goto(B+'/shop/idli-dosa-batters', wait_until='networkidle')
        ok('batters 14', 'of 14' in await status())
        await pg.get_by_label('Add Ragi Idli Batter to cart').click()
        ok('header cart 1', await pg.get_by_label('Cart, 1 items').count()==1)
        await pg.get_by_label('Add Millet Dosa Batter to wishlist').click()
        ok('wishlist 1', await pg.get_by_label('Wishlist, 1 items').count()==1)
        # sidebar expand + subcategory nav
        await pg.goto(B+'/shop', wait_until='networkidle')
        exp=pg.get_by_label('Expand Non-Veg Pickles subcategories'); await exp.click()
        ok('sidebar expands', await pg.get_by_label('Collapse Non-Veg Pickles subcategories').get_attribute('aria-expanded')=='true')
        await pg.locator('aside a[href="/shop/non-veg-pickles/fish"]').click(); await pg.wait_for_url('**/shop/non-veg-pickles/fish'); await pg.wait_for_load_state('networkidle')
        ok('fish subcategory 5', 'of 5' in await status() and 'Fish' in await pg.locator('h1').inner_text())
        ok('nav active state', await pg.locator('nav[aria-label="Product categories"] a[aria-current=page]').inner_text()=='Non-Veg Pickles')
        # header search keyboard
        await pg.fill('#site-search','biryani'); await pg.wait_for_timeout(300)
        ok('suggestions biryani', await pg.get_by_role('option').filter(has_text='Biryani Marinade').count()==2)
        await pg.keyboard.press('ArrowDown'); await pg.keyboard.press('Enter')
        await pg.wait_for_url(re.compile(r'/shop\?q=')); await pg.wait_for_load_state('networkidle')
        ok('search keyboard select', 'Hyderabad Biryani Marinade' in pg.url.replace('+',' ').replace('%20',' '))
        await pg.fill('#site-search','mango'); await pg.keyboard.press('Enter'); await pg.wait_for_url('**/shop?q=mango'); await pg.wait_for_load_state('networkidle')
        ok('search mango 2', 'of 2' in await status())
        await pg.fill('#site-search','qwxyz'); await pg.keyboard.press('Enter'); await pg.wait_for_url('**/shop?q=qwxyz'); await pg.wait_for_load_state('networkidle')
        ok('no results state', await pg.get_by_text('No results for').count()==1)
        await pg.get_by_role('button', name='Clear search & filters').click(); await pg.wait_for_timeout(200)
        ok('clear search', 'of 75' in await status())
        # banner CTA
        await pg.goto(B+'/shop', wait_until='networkidle')
        await pg.get_by_role('link', name=re.compile('Combo Packs')).click(); await pg.wait_for_url('**/collections/combo-packs')
        ok('combo banner -> empty state', await pg.get_by_text('Combo packs are being put together').count()==1)
        await pg.goto(B+'/shop', wait_until='networkidle')
        await pg.get_by_role('link', name=re.compile('Flat 10% OFF')).click(); await pg.wait_for_url('**/collections/offers'); await pg.wait_for_load_state('networkidle')
        ok('offers collection', 'of ' in await status())
        # redirects
        for old,new in [('/products','/shop'),('/category/marinades','/shop/marinades'),('/offers','/collections/offers'),('/search?q=x','/shop')]:
            await pg.goto(B+old, wait_until='networkidle'); ok(f'redirect {old}', new in pg.url)
        # all links on shop resolve
        await pg.goto(B+'/shop', wait_until='networkidle')
        hrefs=set(await pg.eval_on_selector_all('a[href^="/"]','els=>els.map(e=>e.getAttribute("href").split("#")[0])'))
        bad=[(h,(await ctx.request.get(B+h)).status) for h in hrefs]
        bad=[x for x in bad if x[1]>=400]
        ok(f'shop links ok ({len(hrefs)})', not bad); print(bad)
        ok('no console errors', not errs); print(errs[:4])
        await b.close()
asyncio.run(main())
for r in R: print(*r)
