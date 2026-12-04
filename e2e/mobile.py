import asyncio, re
from playwright.async_api import async_playwright
R=[]
def ok(n,c): R.append(('PASS' if c else 'FAIL', n))
B='http://localhost:3100'
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--no-sandbox'])
        ctx=await b.new_context(viewport={'width':390,'height':844}, is_mobile=True, has_touch=True, device_scale_factor=2)
        pg=await ctx.new_page(); errs=[]
        pg.on('pageerror', lambda e: errs.append(str(e)))
        pg.on('console', lambda m: errs.append(m.text) if m.type=='error' else None)
        await pg.goto(B+'/', wait_until='networkidle')
        # header icons visible & inside viewport
        for lbl in ['Account','Wishlist, 0 items','Cart, 0 items']:
            el=pg.get_by_role('button' if lbl=='Account' else 'link', name=lbl).first
            bb=await el.bounding_box()
            ok(f'header {lbl} visible', bb is not None and bb['x']+bb['width']<=390 and await el.is_visible())
        sb=await pg.locator('#site-search').bounding_box()
        ok('search full width row', sb['width']>250)
        # hero swipe
        sel=lambda: pg.locator('[role=tab][aria-selected=true]').first.get_attribute('aria-label')
        s0=await sel()
        hero=await pg.locator('section[aria-label="Featured collections"]').bounding_box()
        y=hero['y']+150
        await pg.dispatch_event('section[aria-label="Featured collections"]','touchstart',{'touches':[{'identifier':1,'clientX':320,'clientY':y}],'changedTouches':[{'identifier':1,'clientX':320,'clientY':y}]}) if False else None
        await pg.evaluate("""(y)=>{const el=document.querySelector('section[aria-label="Featured collections"]');
          const mk=(x)=>new Touch({identifier:1,target:el,clientX:x,clientY:y});
          el.dispatchEvent(new TouchEvent('touchstart',{bubbles:true,touches:[mk(320)],targetTouches:[mk(320)],changedTouches:[mk(320)]}));
          el.dispatchEvent(new TouchEvent('touchend',{bubbles:true,touches:[],targetTouches:[],changedTouches:[mk(120)]}));}""", y)
        await pg.wait_for_timeout(200)
        ok('hero swipe advances', (await sel())!=s0 and (await sel())=='Show slide 2')
        ok('hero arrows hidden on phone', not await pg.get_by_label('Next slide').is_visible())
        # location bar opens dialog
        await pg.locator('header button[aria-label^="Delivery location"]').last.click(); await pg.wait_for_timeout(200)
        ok('mobile delivery bar opens dialog', await pg.locator('dialog[open]').count()==1)
        await pg.keyboard.press('Escape')
        # add to cart from home carousel
        await pg.get_by_label('Add Avakaya Mango Pickle to cart').tap(); await pg.wait_for_timeout(150)
        ok('tap add to cart', await pg.get_by_label('Cart, 1 items').count()==1)
        # shop: filter drawer
        await pg.goto(B+'/shop', wait_until='networkidle')
        ok('sidebar hidden on phone', not await pg.locator('aside[aria-label="Categories and filters"]').is_visible())
        await pg.get_by_role('button', name=re.compile('^Filters')).tap(); await pg.wait_for_timeout(250)
        dlg=pg.locator('dialog[open][aria-label="Categories and filters"]')
        ok('filter drawer opens', await dlg.count()==1)
        await dlg.get_by_role('checkbox', name=re.compile(r'^Batter,')).check(); await pg.wait_for_timeout(150)
        ok('drawer button shows count', await dlg.get_by_role('button', name='Show 14 products').count()==1)
        await dlg.get_by_role('button', name='Show 14 products').tap(); await pg.wait_for_timeout(250)
        ok('drawer closes + results', await pg.locator('dialog[open]').count()==0 and 'of 14' in await pg.locator('[role=status]').filter(has_text='Showing').inner_text())
        ok('filters badge', await pg.get_by_role('button', name=re.compile(r'^Filters\s*1$')).count()==1)
        chips=await pg.locator('[aria-label="Quick filters"]').bounding_box()
        ok('chips single scroll row', chips['height']<45)
        await pg.get_by_role('button', name=re.compile('^Filters')).tap(); await pg.wait_for_timeout(250)
        await pg.locator('dialog[open] a[href="/shop/karam-podi"]').tap(); await pg.wait_for_url('**/shop/karam-podi'); await pg.wait_for_load_state('networkidle')
        ok('drawer category nav', 'Karam Podi' in await pg.locator('h1').inner_text() and await pg.locator('dialog[open]').count()==0)
        xs=[round((await a.bounding_box())['x']) for a in await pg.locator('main article').all()]
        ok('2-column grid', len(set(xs))==2)
        # PDP
        await pg.goto(B+'/product/avakaya-mango-pickle', wait_until='networkidle')
        th=await pg.get_by_label('View image 2 of 4').bounding_box(); mn=await pg.locator('div.cursor-zoom-in').bounding_box()
        ok('thumbs under main image', th['y']>mn['y']+mn['height'])
        await pg.get_by_label('View image 2 of 4').tap(); ok('thumb tap', await pg.get_by_label('View image 2 of 4').get_attribute('aria-current')=='true')
        await pg.locator('div.cursor-zoom-in').tap(); await pg.wait_for_timeout(250)
        ok('tap opens lightbox', await pg.locator('dialog[open][aria-label$="image viewer"]').count()==1)
        await pg.get_by_label('Close image viewer').tap(); await pg.wait_for_timeout(200)
        bar=pg.locator('div.fixed.bottom-0.z-30')
        ok('sticky bar hidden at top', await bar.get_attribute('aria-hidden')=='true')
        await pg.evaluate('window.scrollTo(0, 1600)'); await pg.wait_for_timeout(500)
        ok('sticky bar shows after scroll', await bar.get_attribute('aria-hidden')=='false')
        await bar.get_by_role('button', name='Add').tap(); await pg.wait_for_timeout(150)
        ok('sticky add works', await pg.get_by_label('Cart, 2 items').count()==1)
        await pg.evaluate('window.scrollTo(0, 0)'); await pg.wait_for_timeout(500)
        ok('sticky bar hides again', await bar.get_attribute('aria-hidden')=='true')
        pk=await pg.locator('[role=radiogroup] label').all()
        boxes=[await x.bounding_box() for x in pk]
        ok('pack sizes one row', len(set(round(bb['y']) for bb in boxes))==1 and all(bb['x']+bb['width']<=390 for bb in boxes))
        await pg.fill('#pdp-pincode','500081'); await pg.get_by_role('button', name='Check', exact=True).tap(); await pg.wait_for_timeout(150)
        ok('pincode on phone', await pg.get_by_text('Pincode 500081 saved').count()==1)
        # cart page
        await pg.goto(B+'/cart', wait_until='networkidle')
        rows=await pg.locator('main li').all()
        rb=[await r.bounding_box() for r in rows]
        ok('cart rows fit', len(rb)>=1 and all(x['x']+x['width']<=390 for x in rb))
        ok('no console errors', not errs); print(errs[:3])
        await ctx.close()
        # overflow sweep
        bad=[]
        for w in [360,390,414,768,1024]:
            c=await b.new_context(viewport={'width':w,'height':900}, is_mobile=w<900, has_touch=w<900)
            pp=await c.new_page()
            for u in ['/','/shop','/shop/non-veg-pickles/fish','/collections/combo-packs','/product/avakaya-mango-pickle','/product/palli-karam-podi','/cart','/wishlist','/account','/pages/about-us']:
                await pp.goto(B+u, wait_until='domcontentloaded'); await pp.wait_for_timeout(250)
                sw=await pp.evaluate('document.documentElement.scrollWidth')
                vis=await pp.evaluate("document.documentElement.scrollWidth - document.documentElement.clientWidth")
                if sw>w or vis>0: bad.append((w,u,sw))
            await c.close()
        ok('no horizontal overflow at 360/390/414/768/1024 (10 pages each)', not bad); print(bad)
        await b.close()
asyncio.run(main())
for r in R: print(*r)
