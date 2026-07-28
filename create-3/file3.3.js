

const fs = require('fs/promises');

async function makeTxt() {
    const news = await fs.writeFile('polo.txt', 'hello bangladesh')
    // remember: it is undefind
    console.log(news)

}
makeTxt()