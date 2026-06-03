const fs=require('fs');
const path=require('path');
const sizeOf = require('image-size').imageSize;
const dataDir=path.join(__dirname,'data');
if(!fs.existsSync(dataDir)){
  console.error('data directory not found!');
  process.exit(1);
}
const groups=[];
const groupFolders=fs.readdirSync(dataDir).filter(f=>fs.statSync(path.join(dataDir,f)).isDirectory());
groupFolders.forEach(groupName=>{
  const groupPath=path.join(dataDir,groupName);
  const itemFolders=fs.readdirSync(groupPath).filter(f=>fs.statSync(path.join(groupPath,f)).isDirectory());
  const groupItems=[];
  itemFolders.forEach(itemName=>{
    const itemPath=path.join(groupPath,itemName);
    const files=fs.readdirSync(itemPath);
    const txtFile=files.find(f=>f.endsWith('.txt'));
    const jpgFile=files.find(f=>f.endsWith('.jpg')||f.endsWith('.jpeg'));
    const pngFile=files.find(f=>f.endsWith('.png'));
    const mp4File=files.find(f=>f.endsWith('.mp4'));
    let desc='';
    if(txtFile){
      desc=fs.readFileSync(path.join(itemPath,txtFile),'utf8').trim();
    }
    let imgUrl='';
    if(jpgFile){
      imgUrl=`data/${groupName}/${itemName}/${jpgFile}`;
    }else if(pngFile){
      imgUrl=`data/${groupName}/${itemName}/${pngFile}`;
    }
    let vidUrl='';
    if(mp4File){
      vidUrl=`data/${groupName}/${itemName}/${mp4File}`;
    }
    if(imgUrl!==''){
      let dimensions = { width: 500, height: 800 };
      try {
        const absoluteImgPath = path.join(__dirname, imgUrl);
        dimensions = sizeOf(fs.readFileSync(absoluteImgPath));
      } catch(e) {
        console.warn('Could not read dimensions for:', imgUrl, e.message);
      }

      const materialObj = {
        image: { url: imgUrl, width: dimensions.width, height: dimensions.height },
        thumbnail: { url: imgUrl, width: dimensions.width, height: dimensions.height },
        video: vidUrl ? { url: vidUrl } : ''
      };
      groupItems.push({title:groupName,description:desc,material:[materialObj]});
    }
  });
  if(groupItems.length>0){
    groups.push(groupItems);
  }
});
const finalObj={data:groups};
fs.writeFileSync(path.join(__dirname,'data.json'),JSON.stringify(finalObj,null,2),'utf8');
console.log('Generated data.json successfully.');
