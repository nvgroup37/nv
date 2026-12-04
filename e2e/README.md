# Browser tests (Playwright, Python)

```bash
pip install playwright && python -m playwright install chromium
npm run build && npx next start -p 3100   # in another terminal
python e2e/phase1_home.py      # 28 checks
python e2e/phase2_shop.py      # 35 checks
python e2e/phase3_product.py   # 53 checks
python e2e/mobile.py           # 28 checks: phone layout, touch, drawer, sticky bar, overflow at 360–1024px
```
