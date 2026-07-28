// nodejs file system: Watch Operations
// purpose: Watches for file changes .  Node.js এর ফাইল সিস্টেম API এর একটি ফাংশন, যা একটি নির্দিষ্ট ফাইল বা ডিরেক্টরির পরিবর্তন (change) নজরদারি করে।

//যখন ঐ ফাইল বা ফোল্ডারে কিছু পরিবর্তন হয় (যেমন: নতুন ফাইল তৈরি, কোনো ফাইল মুছে ফেলা, ফাইল এডিট করা ইত্যাদি), তখন এটি আপনাকে সেই পরিবর্তনের ইভেন্ট এবং সংশ্লিষ্ট ফাইলের নাম (যদি থাকে) 
//জানিয়ে দেয়।

// Style: callback function 

const fs = require('fs');

fs.watch('home.txt', (eventType, filename) => {
  console.log(`Event type: ${eventType}`);
  if (filename) {
    console.log(`Filename affected: ${filename}`);
  } else {
    console.log('Filename not provided');
  }
});


