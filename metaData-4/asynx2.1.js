// Nodejs file system : metadata
// purpose: Changes file permissions
// Style:  asyncronus function with async/await



const fs = require('fs').promises;

async function make() {
    const momo = await fs.chmod('brave.txt',0o777)
    console.log(momo)

}
// remember: এখানে সিনট্যাক্স ঠিক আছে, কিন্তু একটি বাস্তবভিত্তিক ভুল (logical mistake) আছে
make()