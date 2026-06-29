const fs = require('fs');
const path = require('path');
const filePath = path.join(__dirname, 'src', 'data', 'workers.json');
const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));
const photos = [
  'https://images.pexels.com/photos/1704488/pexels-photo-1704488.jpeg?auto=compress&cs=tinysrgb&h=750&w=1260',
  'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&h=750&w=1260',
  'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&h=750&w=1260',
  'https://images.pexels.com/photos/935969/pexels-photo-935969.jpeg?auto=compress&cs=tinysrgb&h=750&w=1260',
  'https://images.pexels.com/photos/733872/pexels-photo-733872.jpeg?auto=compress&cs=tinysrgb&h=750&w=1260',
  'https://images.pexels.com/photos/2322460/pexels-photo-2322460.jpeg?auto=compress&cs=tinysrgb&h=750&w=1260'
];

if (!Array.isArray(data)) {
  throw new Error('Expected workers.json to contain an array');
}

data.forEach((worker, index) => {
  if (typeof worker.startingPrice === 'number') {
    worker.startingPrice = Math.round(worker.startingPrice / 100) * 100;
  }
  worker.photo = photos[index % photos.length];
});

fs.writeFileSync(filePath, JSON.stringify(data, null, 2) + '\n', 'utf8');
console.log('Updated', data.length, 'worker entries in', filePath);
