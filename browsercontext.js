const {chromium} = require ('playwright');

(async()=>{
    const browser = await chromium.launch ({headless:false});

    const user1context = await browser.newContext();
    const user2context = await browser.newContext();

    const user1page = await user1context.newPage();
    const user2page = await user2context.newPage();

    user1page.goto('http://127.0.0.1:5500/mypage1.html');
    user2page.goto('http://127.0.0.1:5500/mypage2.html');

    await user1page.fill ('#username','sakshi');
    await user1page.waitForTimeout(2000);

    await user2page.fill ('#username','niharika');
    await user2page.waitForTimeout(5000)
})();