/* Original pixel-art sprite library. No external or existing game assets. */
window.PixelArt = (() => {
  const INK='#604330', DARK='#735239', CREAM='#f9eacd', WHITE='#f9ecd0';
  const rect=(c,x,y,w,h,col)=>{c.fillStyle=col;c.fillRect(Math.round(x),Math.round(y),Math.max(0,Math.round(w)),Math.max(0,Math.round(h)))};
  function line(c,x0,y0,x1,y1,col,size=1){
    x0=Math.round(x0);y0=Math.round(y0);x1=Math.round(x1);y1=Math.round(y1);
    let dx=Math.abs(x1-x0),sx=x0<x1?1:-1,dy=-Math.abs(y1-y0),sy=y0<y1?1:-1,err=dx+dy;
    while(true){rect(c,x0,y0,size,size,col);if(x0===x1&&y0===y1)break;const e2=2*err;if(e2>=dy){err+=dy;x0+=sx}if(e2<=dx){err+=dx;y0+=sy}}
  }
  function poly(c,pts,col){
    let minY=Math.floor(Math.min(...pts.map(p=>p[1]))),maxY=Math.ceil(Math.max(...pts.map(p=>p[1])));
    for(let y=minY;y<=maxY;y++){
      let xs=[];for(let i=0,j=pts.length-1;i<pts.length;j=i++){
        const [xi,yi]=pts[i],[xj,yj]=pts[j];
        if((yi>y)!=(yj>y))xs.push(xi+(y-yi)*(xj-xi)/(yj-yi));
      }
      xs.sort((a,b)=>a-b);for(let i=0;i+1<xs.length;i+=2)rect(c,Math.ceil(xs[i]),y,Math.floor(xs[i+1])-Math.ceil(xs[i])+1,1,col);
    }
  }
  function disk(c,x,y,r,col){
    for(let yy=-r;yy<=r;yy++){const xx=Math.floor(Math.sqrt(r*r-yy*yy));rect(c,x-xx,y+yy,xx*2+1,1,col)}
  }
  function outline(c,x,y,w,h,col,edge=INK,highlight=null){
    rect(c,x,y,w,h,edge);rect(c,x+1,y+1,w-2,h-2,col);if(highlight){rect(c,x+1,y+1,w-2,1,highlight);rect(c,x+1,y+1,1,h-2,highlight)}
  }
  function bevel(c,x,y,w,h,col,edge=INK,hi='#f8ebce',sh='#a57b59'){
    rect(c,x+2,y,w-4,h,edge);rect(c,x,y+2,w,h-4,edge);rect(c,x+1,y+2,w-2,h-4,col);rect(c,x+2,y+1,w-4,h-2,col);rect(c,x+2,y+1,w-4,1,hi);rect(c,x+1,y+3,1,h-6,hi);rect(c,x+2,y+h-2,w-4,1,sh);rect(c,x+w-2,y+3,1,h-6,sh);
  }
  function sign(c,x,y,w,h,base='#ecdbbe',label='',color=INK){
    outline(c,x,y,w,h,base,color,'#faecd0');
    if(label){c.font='bold 7px monospace';c.textAlign='center';c.textBaseline='middle';c.fillStyle=color;c.fillText(label,x+w/2,Math.round(y+h/2));}
  }
  function shadow(c,x,y,w){rect(c,x+4,y,w-8,2,'#4c62544a');rect(c,x,y+2,w,2,'#4c62542a')}
  function platform(c,x,y,w,col='#c4a887'){
    outline(c,x,y,w,7,col,INK,'#e4d1b3');rect(c,x+3,y+5,w-6,1,'#9f734e');rect(c,x+6,y+7,w-12,2,'#45685e55')
  }
  function monitor(c,x,y,w,h,body='#a27956',screen='#5a402f'){
    bevel(c,x,y,w,h,body,INK,'#eadbbe','#866041');rect(c,x+3,y+3,w-6,h-7,screen);rect(c,x+4,y+4,w-8,1,'#b49775');rect(c,x+w-5,y+h-3,2,1,'#b4d5ac')
  }
  function wire(c,points,col,size=1){for(let i=1;i<points.length;i++)line(c,...points[i-1],...points[i],col,size)}
  function plant(c,x,y){outline(c,x-6,y-8,12,8,'#c1876b','#714932','#dead8e');line(c,x,y-8,x,y-26,'#77583a',2);poly(c,[[x,y-18],[x-8,y-22],[x-10,y-17],[x-2,y-14]],'#ab8960');poly(c,[[x,y-23],[x+8,y-26],[x+8,y-20],[x+1,y-18]],'#bc9f77');poly(c,[[x,y-15],[x+9,y-18],[x+7,y-13],[x+1,y-11]],'#8d6842')}
  function bars(c,x,y,w,h,cols=['#a2c3a5','#ceb79d','#dbb589']){
    let bh=[.42,.68,.51,.84,.62,.94];for(let i=0;i<6;i++){let bw=Math.max(2,Math.floor(w/7));let v=Math.floor(h*bh[i]);rect(c,x+i*(bw+1),y+h-v,bw,v,cols[i%cols.length])}
  }
  function wheel(c,x,y,r=9){disk(c,x,y,r,'#5e402f');disk(c,x,y,r-2,'#7d573c');disk(c,x,y,r-5,'#d9c4a6');rect(c,x-1,y-r+4,3,r*2-7,'#b38e6d');rect(c,x-r+4,y-1,r*2-7,3,'#b38e6d')}
  function sprite(w,h,fn){const a=document.createElement('canvas');a.width=w;a.height=h;const c=a.getContext('2d');c.imageSmoothingEnabled=false;fn(c);return a}
  function stationADAS(c){
    // Car testing bay with a distinct ADAS car, roof camera, and vision terminal.
    shadow(c,5,117,166);platform(c,6,113,164,'#c1a787');
    outline(c,13,15,150,84,'#e3d2b5','#9f7551','#f4e7cb');
    rect(c,17,19,142,5,'#c8b08f');rect(c,17,27,142,58,'#f2e5c8');
    rect(c,22,29,8,65,'#c3a988');rect(c,148,29,8,65,'#c3a988');
    sign(c,37,11,102,13,'#b1926f','VISION TEST BAY');
    // road surface and car
    outline(c,16,94,142,19,'#bfa180','#9c704b');for(let i=18;i<154;i+=23)rect(c,i,103,13,2,'#efdfbf');
    poly(c,[[23,85],[30,75],[47,72],[63,54],[101,54],[119,71],[137,75],[146,86],[146,99],[23,99]],INK);
    poly(c,[[26,85],[33,78],[50,76],[65,58],[99,58],[116,74],[136,78],[143,87],[143,96],[26,96]],'#92ae9e');
    poly(c,[[58,73],[69,61],[83,61],[83,73]],'#e2d2b6');poly(c,[[87,61],[98,61],[110,73],[87,73]],'#cebb9e');
    rect(c,27,84,113,3,'#d6c3a4');rect(c,27,92,116,4,'#976e4b');line(c,86,77,86,93,'#886444');rect(c,91,79,10,2,'#825f41');
    rect(c,139,83,5,5,'#f3dfae');rect(c,24,85,4,5,'#c68672');wheel(c,51,98,11);wheel(c,120,98,11);
    bevel(c,78,49,17,7,'#e8d6b9',INK,'#fff','#b3906e');rect(c,90,51,4,3,'#634934');rect(c,82,47,4,2,'#8f6746');
    // Scan terminal behind the car at left.
    monitor(c,33,32,37,27,'#bd9f7e','#573f2e');rect(c,37,37,13,10,'#7b8c80');outline(c,39,39,9,6,'#7b8c80','#cfbc98');outline(c,53,41,11,9,'#654834','#d3c0a5');rect(c,37,51,26,1,'#a2bea0');
    outline(c,46,59,6,11,'#956a47');outline(c,38,69,23,3,'#b79775');
    // right sensor rack
    outline(c,130,37,13,22,'#b79675');rect(c,133,40,7,3,'#e6d5b7');rect(c,133,48,7,3,'#a4c4a1');rect(c,133,53,3,3,'#e6c28b');
  }
  function stationBaby(c){
    // Empty child seat, load sensor and camera on a warm-coloured test rig.
    shadow(c,4,117,158);platform(c,5,112,156,'#dcc6a7');
    outline(c,11,16,144,95,'#e6ceae','#a97f5a','#f8e8c9');
    rect(c,15,22,136,65,'#f6e5c7');rect(c,15,22,136,5,'#d4b28e');rect(c,18,31,6,73,'#bd9975');rect(c,143,31,6,73,'#bd9975');
    sign(c,43,12,84,13,'#dcb896','SEAT MONITOR');
    // Load cell platform and child seat silhouette, empty.
    bevel(c,26,99,89,11,'#bc9a78',INK,'#eedec0','#996c48');
    outline(c,43,90,61,13,'#a37b59',INK,'#dbc7a8');rect(c,47,103,53,3,'#9e714d');
    poly(c,[[38,83],[35,61],[44,39],[56,34],[73,35],[82,46],[87,68],[103,75],[109,89],[102,97],[47,96]],INK);
    poly(c,[[41,82],[39,61],[47,42],[57,38],[72,39],[78,49],[84,71],[101,78],[105,89],[100,93],[49,93]],'#ae7160');
    poly(c,[[46,81],[44,60],[50,47],[59,43],[70,45],[75,54],[78,76],[96,82],[98,88],[51,88]],'#dbab94');
    poly(c,[[51,78],[49,61],[55,50],[64,48],[69,53],[70,73],[82,82],[94,84],[94,88],[53,88]],'#eac4a8');
    wire(c,[[57,48],[60,69],[69,79],[88,82]],'#8c593c',2);rect(c,63,72,8,7,'#895e40');rect(c,65,73,4,3,'#e7c49b');rect(c,43,90,56,2,'#e6bba0');
    // camera boom / display
    outline(c,122,45,5,54,'#b08a67');outline(c,113,99,24,8,'#c0a07e');
    outline(c,106,42,24,10,'#ecdabd');rect(c,107,44,8,6,'#694b34');rect(c,109,45,4,4,'#9fb2b1');wire(c,[[129,47],[136,47],[136,65]],'#805c3e');
    monitor(c,112,67,29,25,'#c7ab8a','#5c422f');rect(c,116,72,19,12,'#556b5b');rect(c,119,75,13,2,'#d9c69f');rect(c,119,80,7,2,'#deb582');rect(c,124,93,5,8,'#b58f6b');
    rect(c,28,106,10,2,'#eacc9f');rect(c,111,106,4,2,'#a2c598');
  }
  function stationSLS(c){
    shadow(c,4,117,166);platform(c,5,112,163,'#c7a983');
    // Workshop frame and service bench
    outline(c,11,17,151,95,'#e7d4b5','#a37851','#f7e9cb');rect(c,15,24,143,68,'#f2e3c5');rect(c,15,24,143,4,'#c7aa83');
    sign(c,44,12,88,13,'#c2a47c','SMART LOGGING');
    outline(c,17,32,7,76,'#c6a883');outline(c,149,32,7,76,'#c6a883');
    // Kiosk terminal with face enrollment UI and card reader.
    bevel(c,30,32,55,79,'#876040',INK,'#decbab','#6d4d35');bevel(c,34,37,47,49,'#ecdcbe',INK,'#fff','#b08b66');
    rect(c,38,42,39,33,'#5b4130');rect(c,39,43,37,4,'#758974');
    disk(c,57,56,6,'#ceb695');poly(c,[[47,69],[47,64],[51,61],[63,61],[67,64],[67,69]],'#c4a987');
    outline(c,49,49,17,19,'#244d5050','#9fc6a1');rect(c,50,50,15,1,'#e8d8b5');rect(c,40,77,34,4,'#cbb190');
    outline(c,42,91,31,12,'#674a33');rect(c,47,96,21,2,'#c9b48f');rect(c,35,105,44,4,'#7a573b');
    outline(c,51,27,13,6,'#d4bd9c');rect(c,55,29,5,3,'#5b4231');
    // Raspberry Pi style board + backup monitor on the adjacent bench.
    outline(c,93,83,61,6,'#caae89');outline(c,96,89,5,21,'#a27850');outline(c,146,89,5,21,'#a27850');
    outline(c,99,71,35,13,'#946c42','#6f5034','#c4a881');outline(c,109,74,10,7,'#694b34');rect(c,100,73,5,3,'#d3b28d');
    for(let i=0;i<8;i++)rect(c,102+i*3,81,1,2,'#e2cba3');rect(c,128,74,5,5,'#c3a584');
    monitor(c,105,36,45,32,'#bb9a79','#5b412f');bars(c,110,44,35,16);rect(c,110,62,33,1,'#ceba97');
    outline(c,124,68,5,10,'#ab8764');outline(c,118,78,16,3,'#bd9d7a');wire(c,[[127,69],[138,69],[138,77],[133,77]],'#9a6e48');
    for(let i=0;i<3;i++){rect(c,96+i*4,107,2,2,'#c6ae86')}
  }
  function stationSkelva(c){
    shadow(c,4,117,170);platform(c,5,112,168,'#ceb498');
    // Market kiosk with striped awning and original smartphone interface.
    outline(c,17,25,138,86,'#edddc1','#a77f5d','#f9ebcd');rect(c,21,45,130,60,'#f5e5c8');
    outline(c,16,18,140,9,'#c9ae93','#976c4c','#f1e4c9');sign(c,53,7,66,13,'#d2bba0','SKELVA');
    poly(c,[[17,27],[155,27],[166,44],[7,44]],INK);
    for(let i=0;i<10;i++){const x=17+i*14;poly(c,[[x,28],[x+13,28],[x+14+(i-5),43],[x-1+(i-5),43]],i%2?'#f1dab2':'#9ca1a6')}
    rect(c,9,44,155,4,'#a67f60');for(let i=0;i<11;i++)rect(c,10+i*14,47,8,3,i%2?'#dcbf97':'#7a807f');
    outline(c,19,49,6,61,'#c5a98c');outline(c,146,49,6,61,'#c5a98c');
    // Phone storefront
    bevel(c,57,49,48,62,'#586263',INK,'#d6c3a7','#684a36');rect(c,61,54,40,50,'#f4e7cb');rect(c,61,54,40,7,'#949e9e');rect(c,65,57,19,2,'#f2e4c7');rect(c,92,56,5,3,'#f0dcb3');
    for(let j=0;j<2;j++)for(let i=0;i<2;i++){let x=64+i*18,y=64+j*18;outline(c,x,y,15,15,'#f7e8cb','#cfb596');rect(c,x+3,y+3,9,6,[ '#bc9479','#cca885','#bea27f','#c5a990'][j*2+i]);rect(c,x+4,y+11,7,1,'#a07450')}
    rect(c,76,107,10,1,'#ceba9d');outline(c,35,84,14,23,'#cda884','#8b5b3b','#e4c7a3');outline(c,38,82,8,6,'#f3e1c2','#a7815d');rect(c,39,92,7,5,'#aa8057');
    // Crates, parcels and plant
    outline(c,114,90,26,21,'#d4b48f','#a37e59','#e0c3a0');rect(c,116,97,22,2,'#a8845c');rect(c,126,91,2,18,'#e4caa3');
    outline(c,115,75,21,15,'#cfb699','#a37a5a','#eedfc5');rect(c,123,76,3,13,'#e2c7a3');plant(c,27,109);
  }
  function stationBoard(c){
    shadow(c,5,117,166);platform(c,6,112,164,'#d3b48e');
    // Oversized board-game table and webcam dice recognition setup.
    outline(c,10,22,156,90,'#e9d5b4','#b28760','#f6e6c7');rect(c,14,28,148,64,'#f4e3c4');rect(c,14,28,148,4,'#ccab85');
    sign(c,43,16,86,13,'#d6b791','ULAR & NOMBOR');
    // Tilted board on table, tile cells, original serpentine path.
    poly(c,[[25,54],[111,54],[145,90],[9,90]],INK);
    poly(c,[[28,57],[109,57],[139,87],[14,87]],'#e1caa6');
    for(let row=0;row<4;row++){let y=58+row*7;let le=29-row*3,ri=108+row*7,w=(ri-le)/6;for(let col=0;col<6;col++){let x=Math.round(le+col*w);rect(c,x,y,Math.max(3,Math.floor(w)-1),6,['#caae87','#e1c18e','#cbb395','#d4b196'][(row+col)%4])}}
    wire(c,[[31,61],[97,61],[117,69],[32,69],[22,77],[124,77],[130,84],[22,84]],'#f5e6c7',2);
    outline(c,10,89,136,9,'#b89670','#8f6641','#e2cdab');outline(c,19,98,10,13,'#ad845d');outline(c,126,98,10,13,'#ad845d');
    // Dice and small tokens
    bevel(c,75,70,15,15,'#f8eacd',INK,'#fff','#d0b28f');for(const [x,y] of [[79,74],[86,81],[83,78]])rect(c,x,y,2,2,'#775238');
    for(const [x,y,col] of [[40,80,'#ab6d6a'],[100,64,'#6f8182'],[113,81,'#906840']]){rect(c,x-1,y+1,6,2,'#735237');rect(c,x,y-4,4,6,col);rect(c,x+1,y-6,2,3,col)}
    // Webcam on articulated stand and scoreboard.
    outline(c,18,39,5,22,'#a9815c');outline(c,18,34,30,6,'#bd9d7a');bevel(c,42,34,20,12,'#e3d1b1');rect(c,47,37,7,6,'#694c35');rect(c,49,39,3,2,'#cbb898');
    monitor(c,115,36,40,31,'#be9f7d','#634732');rect(c,119,42,31,16,'#916945');rect(c,123,45,23,2,'#e6d3af');rect(c,125,50,15,3,'#cbb296');rect(c,133,67,4,7,'#9e744f');
    outline(c,148,88,12,21,'#cbad8a');disk(c,154,95,3,'#946a45');disk(c,154,102,3,'#946a45');
  }
  function stationElectronics(c){
    shadow(c,4,117,172);platform(c,5,112,171,'#c8a68a');
    // Electronics workbench / original component circuit.
    outline(c,10,18,160,94,'#e7d2b6','#af8063','#f6e6c9');rect(c,14,26,152,69,'#efdcc0');rect(c,14,26,152,5,'#be9579');
    sign(c,38,12,104,13,'#cca98f','ELECTRONICS LAB');
    outline(c,20,37,69,35,'#cca887','#ac7c58','#ebd4b4');
    for(let j=0;j<4;j++)for(let i=0;i<9;i++)rect(c,24+i*7,40+j*8,2,2,'#ab7a55');
    // hanging tools and blueprint.
    wire(c,[[30,41],[37,48],[34,52],[40,58]],'#8b6142',2);rect(c,39,57,5,8,'#b17267');
    wire(c,[[55,42],[55,60]],'#966949',2);rect(c,53,56,6,8,'#c5a88c');rect(c,72,43,3,15,'#a07653');rect(c,69,40,9,4,'#d7be9e');
    outline(c,99,37,57,38,'#7e898b','#686f73','#e5d3b7');
    for(let i=0;i<6;i++)line(c,104+i*8,42,104+i*8,70,'#9aa4a2');for(let i=0;i<4;i++)line(c,103,43+i*8,151,43+i*8,'#9aa4a2');
    wire(c,[[106,49],[117,49],[117,64],[141,64],[141,49],[151,49]],'#eedbba');outline(c,123,53,12,7,'#a3adad','#eedbba');
    outline(c,15,79,150,9,'#b88c6e',INK,'#e2caaf');outline(c,24,88,11,23,'#aa795a');outline(c,145,88,11,23,'#aa795a');
    // angled breadboard with inserted LED, resistors and coloured wires.
    bevel(c,38,70,77,17,'#f6e6ca',INK,'#fff','#c8a685');
    for(let i=0;i<15;i++)for(let j=0;j<3;j++)rect(c,43+i*4,73+j*4,1,1,'#b7906e');
    rect(c,42,79,69,1,'#d1b393');rect(c,48,82,46,1,'#bb7d71');rect(c,48,72,46,1,'#919d9c');
    wire(c,[[52,76],[52,67],[62,67],[62,75]],'#c07e74',2);wire(c,[[78,76],[78,64],[94,64],[94,75]],'#a5825a',2);
    rect(c,67,73,13,5,'#cbaf86');rect(c,69,73,2,5,'#9d6545');rect(c,74,73,2,5,'#a17a5a');
    disk(c,96,68,3,'#c27a77');rect(c,95,70,2,5,'#a47451');
    // multimeter, drawers
    bevel(c,123,62,24,27,'#bb8f65',INK,'#dfc09a','#946d4d');rect(c,127,66,16,8,'#715038');rect(c,130,69,10,2,'#e2d0ab');disk(c,134,80,4,'#7c513a');rect(c,133,78,2,3,'#dec29f');
    outline(c,40,88,26,23,'#cba789');for(let i=0;i<3;i++){rect(c,43,91+i*6,20,4,'#b88b6c');rect(c,51,92+i*6,5,1,'#e6cfb4')}
  }
  function stationRPG(c){
    // Fantasy learning station: original arch, luminous gateway, word tiles and open book.
    shadow(c,6,117,176);platform(c,7,112,174,'#cca88e');
    rect(c,22,101,146,11,'#bf9d7a');rect(c,25,101,138,3,'#dec7a5');
    // Stone arch: silhouette and stepped blocks.
    poly(c,[[29,111],[29,49],[38,31],[53,20],[72,14],[111,14],[130,21],[145,33],[153,50],[153,111],[131,111],[131,55],[125,43],[113,34],[101,30],[83,30],[70,34],[58,43],[51,55],[51,111]],'#7f543f');
    poly(c,[[32,108],[32,50],[41,33],[54,23],[73,17],[110,17],[128,24],[142,35],[150,51],[150,108],[134,108],[134,54],[128,41],[114,31],[102,27],[82,27],[68,32],[55,41],[48,54],[48,108]],'#bf987e');
    // Portal interior behind the arch.
    poly(c,[[50,110],[50,54],[56,43],[69,34],[83,30],[101,30],[113,34],[126,43],[132,54],[132,110]],'#7a5341');
    poly(c,[[55,107],[55,57],[62,46],[74,39],[84,36],[100,36],[111,40],[122,48],[127,59],[127,107]],'#b28c71');
    poly(c,[[62,105],[63,64],[70,51],[85,43],[100,43],[113,52],[120,65],[120,105]],'#d3b99f');
    for(let i=0;i<7;i++){const y=49+i*8;rect(c,57+(i%3)*5,y,70-(i%3)*7,1,'#ecdbc1')}
    // masonry seams and moss accents
    for(let i=0;i<5;i++){rect(c,32,56+i*10,17,1,'#8c5d44');rect(c,133,56+i*10,17,1,'#8c5d44')}
    wire(c,[[41,33],[51,39]],'#8e5f45');wire(c,[[54,23],[64,33]],'#8e5f45');wire(c,[[75,17],[80,28]],'#8e5f45');wire(c,[[106,17],[104,28]],'#8e5f45');wire(c,[[128,25],[119,34]],'#8e5f45');wire(c,[[141,36],[130,43]],'#8e5f45');
    sign(c,66,6,56,12,'#d6b59d','AKSARA');
    // Open book on lectern, word tiles.
    outline(c,9,79,27,6,'#b07d59');outline(c,20,85,6,27,'#a06945');
    poly(c,[[9,77],[18,73],[22,76],[28,73],[36,77],[34,84],[23,81],[11,84]],'#7e533b');
    poly(c,[[11,77],[18,75],[22,78],[28,75],[34,77],[32,82],[23,79],[13,82]],'#edd7b6');line(c,22,77,23,81,'#c49a77');rect(c,14,78,5,1,'#c39975');rect(c,26,78,5,1,'#c39975');
    for(let i=0;i<3;i++){let x=152+i%2*12,y=88+Math.floor(i/2)*12;outline(c,x,y,12,12,'#e8d0ad','#91613e');c.font='bold 8px monospace';c.fillStyle='#855940';c.textAlign='center';c.textBaseline='middle';c.fillText(['A','K','S'][i],x+6,y+6)}
    // A stylized fictional sword and greenery, purely a game prop.
    wire(c,[[163,65],[156,80]],'#8f6448',3);wire(c,[[163,65],[157,77]],'#eedec1',1);line(c,151,77,161,82,'#c9a27d',2);wire(c,[[155,81],[152,87]],'#935f42',2);
    plant(c,159,112);rect(c,34,98,9,2,'#b18e68');rect(c,137,98,10,2,'#b18e68');
  }
    // Hand-drawn storefronts and instruments for the new stops.
  const B='#533327', wood='#986147',cream='#ffeac5',copper='#ce8350',gold='#edbb66', glass='#45616a',leaf='#647848';
  function trim(c,x,y,w,h,fill=wood){outline(c,x,y,w,h,fill,B,'#ffdfa3')}
  function placard(c,y,label,w){sign(c,90-w/2,y,w,13,'#ffe5b4',label,B)}
  function base(c){platform(c,3,113,174,'#c29366');for(let x=8;x<174;x+=18)rect(c,x,117,2,2,B)}
  function pcbLab(c){
    base(c);trim(c,10,23,12,90,'#9e8273');trim(c,158,23,12,90,'#9e8273');trim(c,8,21,164,10,'#866253');
    for(let x=15;x<160;x+=12)rect(c,x,24,5,4,gold);
    placard(c,9,'PCB INSPECTION',88);
    trim(c,74,30,32,11,'#998270');trim(c,79,40,22,9,glass);rect(c,85,46,10,3,'#8ff1d9');
    poly(c,[[85,49],[95,49],[145,95],[31,95]],'#ffe3aa');
    trim(c,31,57,116,41,'#3d7762');
    for(let i=0;i<9;i++){let x=37+i*12;wire(c,[[x,59],[x,68],[x+5,73],[x+5,93]],'#9ac088');rect(c,x,59,3,4,gold);rect(c,x+4,91,3,4,gold)}
    for(const [x,y,w,h] of [[42,69,18,11],[66,64,28,25],[108,68,22,12]]){
      for(let n=0;n<w;n+=4){rect(c,x+n,y-2,2,h+4,'#e4c996')}
      outline(c,x,y,w,h,'#283533',B,'#79887c');rect(c,x+3,y+4,3,2,'#e9ddd0')
    }
    outline(c,105,65,28,18,'#ffa63918','#ffbe7f');
    trim(c,7,98,165,13,'#615452');for(let x=12;x<170;x+=10){disk(c,x,104,4,'#bea182');disk(c,x,104,2,B)}
  }
  function autoBrake(c){
    base(c);trim(c,10,94,160,19,'#715959');for(let x=12;x<163;x+=17)rect(c,x,104,9,2,cream);
    trim(c,136,18,6,77,wood);trim(c,132,91,15,4,wood);
    trim(c,49,19,93,5,'#92664a');placard(c,8,'SIGNAL TEST',78);
    bevel(c,122,24,34,57,'#413538',B,'#ad886a','#473434');
    for(let i=0;i<3;i++){disk(c,139,36+i*16,7,'#211b1e');disk(c,139,36+i*16,5,['#ff6646','#b5843a','#3f7958'][i]);rect(c,137,33+i*16,3,2,'#ffe7b5')}
    // Low test chassis with exposed camera and controller.
    trim(c,16,78,86,12,'#d7843d');trim(c,22,67,35,11,'#907765');for(let i=0;i<5;i++)rect(c,26+6*i,69,3,6,'#463735');
    trim(c,58,58,19,20,'#367260');trim(c,61,43,24,19,'#ebe1c0');disk(c,75,52,7,'#302b31');disk(c,76,51,4,glass);rect(c,77,49,2,2,'#faf4d4');
    wire(c,[[67,59],[67,66],[41,66],[41,59],[32,59],[32,68]],'#c3422e',2);
    trim(c,86,70,11,8,gold);wheel(c,34,91,12);wheel(c,84,91,12);
    for(let i=0;i<3;i++)rect(c,15,49+i*7,10+5*i,2,'#aa7954')
  }
  function greenhouse(c){
    base(c);trim(c,15,47,148,65,'#b9d2bd');
    poly(c,[[11,49],[45,14],[134,14],[168,49]],B);poly(c,[[16,46],[47,17],[132,17],[162,46]],'#d0e1cf');
    for(let i=0;i<5;i++){line(c,48+i*21,17,20+i*34,47,'#7c8466',2);rect(c,20+i*34,47,3,64,'#85694c')}
    placard(c,11,'IRRIGATION',80);trim(c,11,44,158,5);trim(c,25,54,103,4,glass);
    for(let i=0;i<5;i++){let x=32+i*20;trim(c,x,57,6,6,glass);rect(c,x+2,80,2,20,leaf);
     for(let j=0;j<2;j++){const y=84+j*7;poly(c,[[x+2,y],[x-5,y-5],[x-5,y],[x+2,y+3]],leaf);poly(c,[[x+3,y],[x+10,y-6],[x+10,y],[x+3,y+4]],'#849752')}
     rect(c,x+2,67,2,4,'#3388ae')}
    trim(c,22,97,108,15,copper);trim(c,19,95,114,5,'#b88052');
    trim(c,133,65,25,46,glass);rect(c,136,70,19,23,'#86bdc2');for(let i=0;i<4;i++)rect(c,136,71+i*6,7,1,cream);rect(c,140,98,10,3,gold)
  }
  function cinema(c){
    base(c);trim(c,18,30,144,82,'#a74d38');trim(c,26,52,128,59,'#65362b');trim(c,42,61,96,44,'#351f1e');
    trim(c,16,24,148,29,'#773b29');trim(c,20,29,140,18,cream);
    sign(c,24,31,132,14,cream,'SMARTIE CINEMA',B);
    for(let i=0;i<18;i++)for(let y of [26,49])rect(c,20+8*i,y,3,2,'#ffcf68');
    for(let i=0;i<3;i++){disk(c,90+(i-1)*23,16,12,B);disk(c,90+(i-1)*23,16,10,'#dfb984');for(const [dx,dy] of [[0,-5],[-5,0],[5,0],[0,5]])disk(c,90+(i-1)*23+dx,16+dy,3,B)}
    for(let i=0;i<2;i++){let x=27+116*i;trim(c,x,55,10,56,'#db9a48');for(let j=0;j<6;j++)rect(c,x+3,60+8*j,4,3,'#ffe5a2')}
    for(const x of [54,106]){for(let j=0;j<9;j++)disk(c,x+4+(j*7)%18,76-j%3*3,4,'#ffe298');trim(c,x,77,24,17,cream);for(let i=0;i<3;i++)rect(c,x+3+i*7,78,4,15,'#cd583f')}
    trim(c,44,94,92,6,'#d7a56e');trim(c,82,77,19,16,glass);rect(c,85,80,13,7,'#b8dba9')
  }
  function faceKiosk(c){
    base(c);trim(c,27,39,127,74,'#a7835c');trim(c,30,44,121,65,'#6d4d3c');
    trim(c,17,30,146,14,'#bd8158');placard(c,22,'SAEM ATTENDANCE',112);
    trim(c,50,12,80,10,wood);rect(c,86,8,8,4,gold);
    monitor(c,38,53,57,43,'#e3b58d','#324b4b');disk(c,66,68,7,'#d0a583');rect(c,57,77,19,8,'#819d88');
    for(const x of [48,79])for(const y of [60,85]){rect(c,x,y,6,1,cream);rect(c,x===48?x:x+5,y===60?y:y-4,1,5,cream)}
    trim(c,103,52,39,44,cream);for(let i=0;i<5;i++){rect(c,107,57+i*7,4,4,leaf);rect(c,114,58+i*7,21-i*2,2,wood)}
    trim(c,32,97,118,8,copper);trim(c,54,46,22,8,B);disk(c,65,50,3,glass);rect(c,65,48,2,2,cream);plant(c,16,113);plant(c,163,113)
  }
  function soil(c){
    base(c);
    // Soil cross-section, nutrient probes and three graduated sample tubes.
    trim(c,13,77,154,35,'#83462b');trim(c,13,75,154,8,leaf);
    for(let i=0;i<26;i++)rect(c,18+(i*31)%142,85+(i*7)%23,4,2,i%2?'#b4663c':'#d9985d');
    trim(c,24,17,132,7,wood);placard(c,6,'SOIL LAB',72);
    for(let x of [24,148])trim(c,x,23,7,52,wood);
    ['N','P','K'].forEach((k,i)=>{
      const x=44+i*34;
      trim(c,x,27,24,43,cream);trim(c,x+3,40,18,26,glass);
      rect(c,x+5,48+i*4,14,15-i*4,['#91c281','#f59657','#e3cb70'][i]);sign(c,x+2,28,20,11,cream,k);
      for(let j=0;j<4;j++)rect(c,x+6,43+j*5,4,1,cream);
      trim(c,x+9,70,6,30,'#b7b1a0');rect(c,x+10,99,4,5,glass)
    });
    for(let x of [14,165])plant(c,x,82);
  }
  function keys(c){
    base(c);trim(c,27,20,126,91,wood);trim(c,22,17,136,8,copper);
    placard(c,6,'KEY CABINET',82);trim(c,32,28,83,76,'#754329');trim(c,118,28,30,76,cream);
    for(let i=0;i<6;i++){
      const x=47+i%3*26,y=42+Math.floor(i/3)*37;
      trim(c,x-11,y-11,23,33,'#513628');rect(c,x-3,y-8,6,2,cream);
      disk(c,x,y,5,gold);disk(c,x,y,2,B);rect(c,x-1,y+4,3,13,gold);rect(c,x,y+10,6,2,gold);rect(c,x,y+14,5,2,gold);
      rect(c,x-4,y-2,2,3,cream)
    }
    trim(c,121,33,24,21,glass);rect(c,126,39,14,7,'#bad9b3');
    for(let i=0;i<9;i++)rect(c,125+i%3*6,58+Math.floor(i/3)*6,4,4,wood);
    trim(c,123,80,20,17,glass);rect(c,128,85,10,7,cream);plant(c,16,113);plant(c,164,113)
  }
  function fence(c){
    base(c);
    for(let i=0;i<13;i++){
      const x=19+i*11;trim(c,x,56,10,52,'#b46d42');
      poly(c,[[x,56],[x+5,49],[x+9,56]],B);rect(c,x+2,60,2,38,'#db9352')
    }
    for(let y of [66,92])trim(c,15,y,149,7,'#8d532f');
    for(let x of [16,150]){
      trim(c,x,32,14,81,wood);trim(c,x-3,25,20,19,glass);trim(c,x-1,19,16,7,copper);
      disk(c,x+7,34,6,B);disk(c,x+7,34,4,cream);trim(c,x-3,102,20,11,'#b18d69')
    }
    trim(c,66,44,48,67,'#c79d75');trim(c,60,41,60,8,wood);monitor(c,71,52,38,25,cream,glass);
    trim(c,77,83,26,16,wood);rect(c,81,88,18,6,glass);
    trim(c,86,20,8,21,B);placard(c,9,'PIR WATCH',74);
    for(let x of [40,140])plant(c,x,113)
  }
  function scale(c){
    base(c);trim(c,27,16,13,94,wood);trim(c,25,14,60,7,copper);
    trim(c,38,22,8,72,cream);for(let i=0;i<17;i++)rect(c,38,24+4*i,i%4?3:6,1,B);
    trim(c,19,102,83,10,wood);trim(c,23,96,75,8,'#a9c0b5');
    for(let x of [45,68]){trim(c,x,92,17,5,glass);rect(c,x+2,92,6,1,cream)}
    trim(c,123,53,9,56,wood);trim(c,107,106,43,7,wood);
    trim(c,91,26,73,48,cream);monitor(c,97,32,61,36,wood,glass);
    for(let i=0;i<5;i++)rect(c,106+9*i,58-i*4,6,i*4+2,'#d0db9f');
    trim(c,110,79,35,18,copper);trim(c,120,81,16,12,glass);placard(c,13,'SMART SCALE',78);plant(c,162,113)
  }
  function stationVeggie(c){
    // 3D RPG village hut, party emblem shield, veggie hero sprout & boss banner.
    base(c);
    trim(c,14,48,152,64,'#dfc59f');
    poly(c,[[8,51],[34,20],[146,20],[172,51]],B);
    poly(c,[[14,48],[37,23],[143,23],[166,48]],'#9f5233');
    for(let i=0;i<5;i++){let y=26+i*5;rect(c,35-i*4,y,110+i*8,2,'#c76f45')}
    placard(c,11,'VEGGIE VANGUARD',106);
    // Red-carpet boss arena arch & dialogue board
    trim(c,24,56,64,56,'#67402c');
    rect(c,30,62,52,48,'#452920');
    poly(c,[[38,110],[47,76],[65,76],[74,110]],'#b93f32');
    poly(c,[[43,110],[50,78],[62,78],[69,110]],'#df5b43');
    // Sprout hero silhouette inside the doorway
    disk(c,56,92,7,'#5c9145');disk(c,56,90,5,'#82b758');
    rect(c,53,89,2,2,B);rect(c,58,89,2,2,B);
    poly(c,[[56,84],[51,78],[55,80]],'#8cc25c');poly(c,[[56,84],[62,78],[58,81]],'#6ea34b');
    // Wooden shield & crossed sword on right wall + AI NPC speech bubble
    trim(c,98,57,58,34,'#f6e5c7');
    rect(c,103,63,48,3,'#9d6c48');rect(c,103,69,40,3,'#b88862');rect(c,103,75,32,3,'#b88862');
    rect(c,103,82,16,4,'#719f54');rect(c,122,82,14,4,'#d97d48');
    trim(c,96,95,62,17,wood);
    for(let i=0;i<3;i++){disk(c,108+i*18,103,5,['#689b4b','#d45942','#e7a948'][i]);rect(c,106+i*18,102,1,2,B);rect(c,109+i*18,102,1,2,B)}
    plant(c,15,113);plant(c,165,113);
  }

  const makers={
    pcb:[180,122,pcbLab],brake:[180,122,autoBrake],npk:[180,122,soil],keytracer:[180,122,keys],irrigation:[180,122,greenhouse],cinema:[180,122,cinema],attendance:[180,122,faceKiosk],fence:[180,122,fence],scale:[180,122,scale],
    'adas':[176,122,stationADAS],'baby-seat':[166,122,stationBaby],'sls':[174,122,stationSLS],
    'skelva':[174,122,stationSkelva],
    'ular-nombor':[176,122,stationBoard],'roblox-workshop':[180,122,stationElectronics],
    'pengembaraan-aksara':[188,122,stationRPG],'veggie-vanguard':[180,122,stationVeggie]
  };
  const sprites={};
  // Warm surface tones, retaining signal colours on the working instruments.
  function getStation(id){if(!sprites[id]){const m=makers[id];if(!m)return null;sprites[id]=sprite(m[0],m[1],m[2])}return sprites[id]}
  function warmup(){Object.keys(makers).forEach(getStation);getCharacterSheet()}
  function animation(c,id,x,y,t,reduced){
    if(reduced)return;
    const blink=Math.floor(t*2)%2===0;
    if(id==='pcb'){const u=34+Math.round((Math.sin(t*2)+1)*54);rect(c,x+u,y+56,3,40,'#eeffc299');rect(c,x+u+1,y+57,1,38,'#f6ff91');}
    else if(id==='brake'){const f=Math.floor(t*.78)%3;for(let i=0;i<3;i++){disk(c,x+139,y+36+i*16,5,i===f?['#ff5a35','#ffcb3b','#5bd485'][i]:'#473b32');if(i===f)rect(c,x+137,y+33+i*16,3,2,'#fff2d2')}}
    else if(id==='npk'){for(let i=0;i<3;i++)rect(c,x+56+i*34,y+61-(Math.floor(t*7)+i*4)%(12-i*3),2,2,cream)}
    else if(id==='keytracer'){const i=Math.floor(t*.9)%6;rect(c,x+44+i%3*26,y+34+Math.floor(i/3)*37,6,2,'#7dffab');rect(c,x+127,y+40,Math.floor(12*(t%1)),4,leaf)}
    else if(id==='fence'){let a=Math.floor(t*.75)%2;disk(c,x+(a?157:23),y+34,3,'#f86941');for(let j=0;j<3;j++)rect(c,x+(a?141:34)+(a?-1:1)*j*6,y+32-j*2,2,4+4*j,'#ffe37d');rect(c,x+76+13*a,y+59,12,10,'#a4dc86')}
    else if(id==='scale'){let q=Math.floor(t*2)%5;rect(c,x+106+9*q,y+58-q*4,6,q*4+2,'#fff6ba');rect(c,x+122,y+83+Math.floor(t*9)%8,12,1,'#bfffcf')}
    else if(id==='irrigation'){for(let i=0;i<5;i++)rect(c,x+34+20*i,y+63+(t*14+i*3)%16,2,3,'#358db8')}
    else if(id==='cinema'){for(let i=0;i<9;i++)for(const v of [26,49])rect(c,x+20+16*i+(blink?0:8),y+v,3,2,'#fffbe1')}
    else if(id==='attendance'){rect(c,x+46,y+61+Math.round((Math.sin(t*2)+1)*12),40,1,'#d4ffa6')}
    else if(id==='adas'){const sy=38+Math.floor((Math.sin(t*2)+1)*7);rect(c,x+37,y+sy,27,1,'#c0f3cf');if(blink)rect(c,x+90,y+50,2,1,'#d8ffd7')}
    else if(id==='baby-seat'){if(blink)rect(c,x+111,y+106,4,2,'#e1f5ae');rect(c,x+119,y+75,Math.floor(6+6*(Math.sin(t*2.8)+1)/2),2,'#d7f0c0')}
    else if(id==='sls'){const a=50+Math.floor((Math.sin(t*2)+1)*7);rect(c,x+50,y+a,15,1,'#d6eac0');if(blink)rect(c,x+50,y+96,13,2,'#d3f4bd')}
    else if(id==='skelva'){if(blink){rect(c,x+95,y+56,3,2,'#f8f2b8');rect(c,x+67,y+57,12,1,'#fff')}}
    else if(id==='ular-nombor'){const yy=Math.round(2+Math.max(0,Math.sin(t*2.5))*4);rect(c,x+78,y+69-yy,9,2,'#fff8d9');if(blink)rect(c,x+149,y+42,2,2,'#def2b2')}
    else if(id==='roblox-workshop'){disk(c,x+96,y+68,2,blink?'#f7c0ba':'#b8667e');if(blink)rect(c,x+132,y+69,9,1,'#dbf4b9')}
    else if(id==='pengembaraan-aksara'){for(let i=0;i<10;i++){let px=x+60+(i*19)%67,py=y+99-((t*11+i*17)%49|0);rect(c,px,py,1+(i%3===0?1:0),2,i%2?'#f2e8ff':'#dbeff0')}}
    else if(id==='veggie-vanguard'){const hop=Math.round(Math.abs(Math.sin(t*3.2))*3);disk(c,x+56,y+90-hop,3,'#a9db6b');if(blink){rect(c,x+103,y+63,16,3,'#d9975b');rect(c,x+142,y+83,8,3,'#9be06c')}}
  }
  // Shared pixel geometry for the profile badge and 2D character animation sprite sheet.
  const ink='#3b2117',coffee='#774329',clay='#c46c3b',paper='#fff2d2';
  function profileFace(c,blink=false){
    const r=(x,y,w,h,col)=>rect(c,x,y,w,h,col);
    r(6,6,20,14,ink);r(8,4,15,5,ink);r(11,3,8,3,ink);r(5,9,22,7,ink);r(8,10,16,13,ink);r(10,23,12,2,ink);r(7,13,18,7,'#e59f64');r(9,10,14,12,'#f0b47c');r(11,21,10,3,'#efac72');
    r(9,9,8,4,ink);r(16,9,5,2,ink);r(8,10,3,6,ink);r(9,6,7,1,coffee);r(13,5,7,1,coffee);r(12,15,2,blink?1:3,ink);r(20,15,2,blink?1:3,ink);r(15,20,4,1,ink);r(18,18,1,1,'#ab633a');r(5,15,3,4,'#d98a52');
  }
  const CHAR_FW=48,CHAR_FH=64;
  let charSheet=null;
  function buildCharacterSheet(){
    const cols=8,rows=4;
    return sprite(CHAR_FW*cols,CHAR_FH*rows,c=>{
      const r=(x,y,w,h,col)=>rect(c,x,y,w,h,col);
      const hair='#45271b',hairHi='#72432a',skin='#f2b880',skinSh='#df9a62',skinHi='#fbd0a3';
      const jacket='#c46c3b',jacketHi='#df8a54',jacketSh='#8e4524',jacketBack='#7a3a1e';
      const shirt='#fff2d2',shirtSh='#e4cea0',pantsF='#564244',pantsFHi='#70575a',pantsB='#382c31';
      const shoe='#7d492d',shoeHi='#a86741',sole='#fff3d6';
      const limb2=(x0,y0,x1,y1,x2,y2,w,col,hi)=>{
        line(c,x0-1,y0-1,x1-1,y1-1,ink,w+2);
        line(c,x1-1,y1-1,x2-1,y2-1,ink,w+2);
        line(c,x0,y0,x1,y1,col,w);
        line(c,x1,y1,x2,y2,col,w);
        if(hi){line(c,x0,y0,x1,y1,hi,1);line(c,x1,y1,x2,y2,hi,1)}
      };
      function drawShoe(ax,ay,tilt,back){
        const u=back?'#603722':shoe,h=back?shoe:shoeHi;
        if(tilt>0){ // toe lifted (heel strike)
          r(ax-1,ay-2,8,4,ink);r(ax+5,ay-3,3,3,ink);
          r(ax,ay-1,6,2,u);r(ax+5,ay-2,2,1,h);r(ax,ay+1,7,1,sole);
        }else if(tilt<0){ // heel lifted (push-off)
          r(ax-2,ay-3,5,4,ink);r(ax+1,ay-2,6,4,ink);
          r(ax-1,ay-2,4,2,u);r(ax+2,ay-1,4,2,h);r(ax+1,ay+1,5,1,sole);
        }else{ // flat planted
          r(ax-1,ay-3,9,5,ink);r(ax,ay-2,6,2,u);r(ax+2,ay-2,3,1,h);r(ax,ay,7,1,sole);
        }
      }
      function drawLeg(cx,feet,pose,back){
        const [hx,hy,kx,ky,ax,ay,tilt]=pose;
        const col=back?pantsB:pantsF,hi=back?null:pantsFHi;
        limb2(cx+hx,feet+hy,cx+kx,feet+ky,cx+ax,feet+ay-1,4,col,hi);
        drawShoe(cx+ax,feet+ay+3,tilt,back);
      }
      function drawArm(cx,feet,pose,back){
        const [sx,sy,ex,ey,hx,hy]=pose;
        const col=back?jacketBack:jacket,hi=back?null:jacketHi;
        limb2(cx+sx,feet+sy,cx+ex,feet+ey,cx+hx,feet+hy,3,col,hi);
        r(cx+hx-1,feet+hy-1,5,5,ink);
        r(cx+hx,feet+hy,3,3,back?skinSh:skin);
        if(!back)r(cx+hx+1,feet+hy,1,1,skinHi);
      }
      function drawHead(cx,feet,ox,oy,blink,hairLift){
        const x=cx+ox-14,y=feet+oy-56;
        // Back hair & top silhouette
        r(x+4,y+5-hairLift,20,14,ink);
        r(x+6,y+3-hairLift,16,4,ink);
        r(x+9,y+2-hairLift,10,3,ink);
        r(x+3,y+8,22,8,ink);
        // Hair fill + highlight
        r(x+5,y+6-hairLift,18,7,hair);
        r(x+7,y+4-hairLift,14,3,hair);
        r(x+8,y+5-hairLift,7,1,hairHi);
        r(x+13,y+4-hairLift,6,1,hairHi);
        if(hairLift>0){r(x+3,y+6-hairLift,3,3,ink);r(x+4,y+7-hairLift,2,2,hair)}
        // Face outline & warm skin shading
        r(x+6,y+10,17,13,ink);r(x+8,y+23,13,2,ink);
        r(x+7,y+11,15,11,skin);r(x+9,y+21,11,3,skin);
        r(x+7,y+13,3,9,skinSh);r(x+8,y+21,4,2,skinSh);
        r(x+18,y+12,3,2,skinHi);
        // Side-swept bangs & sideburn
        r(x+7,y+9,9,3,hair);r(x+15,y+9,6,2,hair);r(x+7,y+10,3,6,hair);r(x+10,y+11,3,2,hair);
        // Ear on left (facing right)
        r(x+4,y+14,4,5,ink);r(x+5,y+15,2,3,skinSh);
        // Eyes (3/4 right-facing)
        const eh=blink?1:3,ey=blink?y+16:y+15;
        r(x+12,ey,2,eh,ink);r(x+19,ey,2,eh,ink);
        if(!blink){r(x+13,y+15,1,1,paper);r(x+20,y+15,1,1,paper)}
        // Subtle nose, cheek & mouth
        r(x+17,y+18,1,1,'#b56a3f');
        r(x+11,y+19,2,1,skinSh);
        r(x+15,y+20,4,1,ink);
      }
      function drawTorso(cx,feet,lean,bob,hemSway){
        const tx=cx+lean,ty=feet-32-bob;
        // Sleek tapered back coat tail flutter when moving fast
        if(hemSway){
          r(tx-9-hemSway,ty+12,3+hemSway,3,ink);
          r(tx-10-hemSway,ty+14,4+hemSway,3,ink);
          r(tx-8-hemSway,ty+13,2+hemSway,1,jacketSh);
          r(tx-9-hemSway,ty+14,3+hemSway,2,jacket);
        }
        // Main 3/4 torso silhouette (16px wide, angled right)
        r(tx-8,ty,16,18,ink);
        // Jacket body
        r(tx-7,ty+1,14,15,jacket);
        r(tx-7,ty+1,3,15,jacketSh);
        r(tx-4,ty+1,2,14,jacketHi);
        // Inner cream t-shirt (shifted slightly right for 3/4 angle)
        r(tx-2,ty+1,8,15,shirt);
        r(tx-2,ty+1,2,15,shirtSh);
        r(tx-1,ty+13,7,2,shirtSh);
        // Neck & collar
        r(tx-2,ty-1,6,3,'#c7885a');
        r(tx-3,ty+1,2,14,coffee);r(tx+5,ty+1,2,14,coffee);
        // Jacket pocket & hem accent
        r(tx+5,ty+9,2,1,paper);
        r(tx-7,ty+15,14,1,jacketSh);
      }
      function paintFrame(col,row,cfg){
        const cx=col*CHAR_FW+24,feet=row*CHAR_FH+62;
        const {lean=0,bob=0,blink=false,hairLift=0,hemSway=0,legB,legF,armB,armF}=cfg;
        drawArm(cx,feet,armB,true);
        drawLeg(cx,feet,legB,true);
        drawLeg(cx,feet,legF,false);
        drawTorso(cx,feet,lean,bob,hemSway);
        drawHead(cx,feet,lean,bob?-bob:0,blink,hairLift);
        drawArm(cx,feet,armF,false);
      }

      // Row 0: IDLE (4 breathing frames + frame 4 blink)
      const idleBobs=[0,0,1,1,0];
      for(let i=0;i<5;i++){
        const b=idleBobs[i];
        paintFrame(i,0,{
          bob:b,blink:i===4,
          legB:[1,-16-b,2,-10,2,-5,0],
          legF:[-4,-16-b,-3,-10,-4,-5,0],
          armB:[5,-29-b,6,-23-b,6,-17-b],
          armF:[-7,-29-b,-8,-23-b,-7,-17-b]
        });
      }

      // Row 1: WALK (8-frame classic contact -> down -> passing -> up cycle)
      // Keyframes: [hipX, hipY, kneeX, kneeY, ankleX, ankleY, shoeTilt]
      const walkFrames=[
        // 0: Contact (back leg forward heel-strike, front leg back toe-off)
        {lean:1,bob:0,
         legB:[0,-16, 4,-11, 7,-5, 1], legF:[-2,-16,-4,-10,-8,-5,-1],
         armB:[3,-29,-1,-24,-5,-19],   armF:[-4,-29, 1,-24, 6,-20]},
        // 1: Down (back leg absorbs weight, front leg lifts behind)
        {lean:1,bob:-1,
         legB:[0,-15, 3,-10, 4,-5, 0], legF:[-2,-15,-1,-11,-6,-8,-1],
         armB:[3,-28, 0,-23,-3,-18],   armF:[-4,-28, 0,-23, 4,-19]},
        // 2: Passing (back leg mid-stance straight, front leg swings forward bent)
        {lean:1,bob:1,
         legB:[0,-17, 1,-11, 0,-5, 0], legF:[-2,-17, 2,-12,-1,-9, 0],
         armB:[3,-30, 2,-24, 2,-18],   armF:[-4,-30,-4,-24,-3,-18]},
        // 3: High point (back leg pushing back, front leg reaching forward)
        {lean:1,bob:2,
         legB:[0,-18,-2,-11,-4,-5,-1], legF:[-2,-18, 4,-12, 5,-7, 1],
         armB:[3,-31, 5,-25, 8,-20],   armF:[-4,-31,-6,-25,-8,-20]},
        // 4: Contact opposite (front leg forward heel-strike, back leg back toe-off)
        {lean:1,bob:0,
         legB:[0,-16,-3,-10,-7,-5,-1], legF:[-2,-16, 3,-11, 7,-5, 1],
         armB:[3,-29, 6,-24, 9,-20],   armF:[-4,-29,-7,-24,-10,-20]},
        // 5: Down opposite (front leg absorbs weight, back leg lifts behind)
        {lean:1,bob:-1,
         legB:[0,-15, 0,-11,-5,-8,-1], legF:[-2,-15, 2,-10, 4,-5, 0],
         armB:[3,-28, 5,-23, 7,-19],   armF:[-4,-28,-6,-23,-8,-19]},
        // 6: Passing opposite (front leg mid-stance, back leg swings forward bent)
        {lean:1,bob:1,
         legB:[0,-17, 3,-12, 0,-9, 0], legF:[-2,-17, 0,-11, 0,-5, 0],
         armB:[3,-30, 2,-24, 2,-18],   armF:[-4,-30,-4,-24,-3,-18]},
        // 7: High point opposite (front leg pushing back, back leg reaching forward)
        {lean:1,bob:2,
         legB:[0,-18, 5,-12, 5,-7, 1], legF:[-2,-18,-3,-11,-4,-5,-1],
         armB:[3,-31, 0,-25,-4,-19],   armF:[-4,-31,-1,-25, 3,-19]}
      ];
      walkFrames.forEach((f,i)=>paintFrame(i,1,f));

      // Row 2: RUN (8-frame athletic sprint with forward lean, 90-deg arm pump, hair & coat flutter)
      const runFrames=[
        // 0: Contact R
        {lean:2,bob:0,hairLift:0,hemSway:1,
         legB:[1,-16, 6,-11, 9,-5, 1], legF:[-2,-16,-6,-10,-11,-7,-1],
         armB:[4,-29,-2,-24,-7,-23],   armF:[-3,-29, 1,-23, 8,-25]},
        // 1: Drive R (lowest)
        {lean:2,bob:-1,hairLift:0,hemSway:1,
         legB:[1,-15, 4,-10, 4,-5, 0], legF:[-2,-15,-2,-12,-8,-10,-1],
         armB:[4,-28, 0,-23,-4,-21],   armF:[-3,-28, 0,-22, 6,-23]},
        // 2: Push-off R (rising)
        {lean:2,bob:2,hairLift:1,hemSway:2,
         legB:[1,-18,-2,-11,-5,-5,-1], legF:[-2,-18, 5,-13, 1,-10, 0],
         armB:[4,-31, 4,-25, 7,-24],   armF:[-3,-31,-5,-25,-5,-21]},
        // 3: Airborne R (flight!)
        {lean:2,bob:4,hairLift:1,hemSway:2,
         legB:[1,-20,-5,-13,-10,-9,-1],legF:[-2,-20, 7,-14, 7,-8, 1],
         armB:[4,-33, 8,-27,11,-28],   armF:[-3,-33,-8,-27,-11,-25]},
        // 4: Contact L
        {lean:2,bob:0,hairLift:0,hemSway:1,
         legB:[1,-16,-5,-10,-10,-7,-1],legF:[-2,-16, 5,-11, 9,-5, 1],
         armB:[4,-29, 8,-24,11,-25],   armF:[-3,-29,-8,-23,-11,-23]},
        // 5: Drive L (lowest)
        {lean:2,bob:-1,hairLift:0,hemSway:1,
         legB:[1,-15,-1,-12,-7,-10,-1],legF:[-2,-15, 3,-10, 4,-5, 0],
         armB:[4,-28, 6,-23, 9,-23],   armF:[-3,-28,-6,-22,-9,-21]},
        // 6: Push-off L (rising)
        {lean:2,bob:2,hairLift:1,hemSway:2,
         legB:[1,-18, 6,-13, 2,-10, 0],legF:[-2,-18,-3,-11,-5,-5,-1],
         armB:[4,-31, 2,-25, 3,-22],   armF:[-3,-31,-2,-25, 2,-23]},
        // 7: Airborne L (flight!)
        {lean:2,bob:4,hairLift:1,hemSway:2,
         legB:[1,-20, 7,-14, 8,-8, 1], legF:[-2,-20,-6,-13,-11,-9,-1],
         armB:[4,-33,-3,-27,-8,-25],   armF:[-3,-33, 2,-27, 9,-28]}
      ];
      runFrames.forEach((f,i)=>paintFrame(i,2,f));

      // Row 3: JUMP (frame 0: rising, frame 1: falling)
      paintFrame(0,3,{
        lean:2,bob:2,hairLift:1,hemSway:2,
        legB:[1,-18, 7,-15, 7,-10, 0], legF:[-2,-18,-5,-13,-9,-8,-1],
        armB:[4,-31, 8,-33,11,-36],    armF:[-3,-31,-8,-28,-12,-26]
      });
      paintFrame(1,3,{
        lean:1,bob:1,hairLift:1,hemSway:1,
        legB:[1,-17, 4,-11, 5,-6, 1],  legF:[-2,-17,-4,-12,-6,-8, 0],
        armB:[4,-30, 7,-31,10,-33],    armF:[-3,-30,-7,-29,-10,-32]
      });
    });
  }
  function getCharacterSheet(){if(!charSheet)charSheet=buildCharacterSheet();return charSheet}
  function character(c,x,feet,dir,mode,t,reduced=false){
    const sheet=getCharacterSheet();
    let row=0,col=0;
    if(mode==='jump'){row=3;col=0}
    else if(mode==='fall'){row=3;col=1}
    else if(mode==='run'){row=2;col=Math.floor(t*15)%8}
    else if(mode==='walk'){row=1;col=Math.floor(t*12)%8}
    else{
      row=0;
      if(!reduced&&t%4.1>3.95)col=4;
      else col=reduced?0:Math.floor(t*2.6)%4;
    }
    c.save();c.translate(Math.round(x),Math.round(feet));if(dir<0)c.scale(-1,1);
    c.drawImage(sheet,col*CHAR_FW,row*CHAR_FH,CHAR_FW,CHAR_FH,-24,-62,CHAR_FW,CHAR_FH);
    c.restore();
  }
  return {rect,line,poly,disk,outline,bevel,sign,shadow,platform,monitor,wire,plant,bars,wheel,sprite,getStation,warmup,animation,profileFace,getCharacterSheet,character};
})();
