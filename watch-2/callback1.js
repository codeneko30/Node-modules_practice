// nodejs file system: Watch Operations
// porpuse :  মানে হলো, প্রতি নির্দিষ্ট সময় অন্তর অন্তর ফাইলের অবস্থা চেক করে কোনো পরিবর্তন হয়েছে কিনা দেখা। এটি ইভেন্টের অপেক্ষা না করে নিয়মিত ফাইল স্ক্যান করে পরিবর্তন ধরার পদ্ধতি।

// Style: callback function

const fs = require('fs');

fs.watchFile('home.txt', { interval: 1000 }, (curr, prev) => {
  console.log('File changed!');
  console.log(`Previous size: ${prev.size}`);
  console.log(`Current size: ${curr.size}`);
});


