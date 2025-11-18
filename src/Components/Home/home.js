import React from "react";
export function Home(){
    return(
        <>
       <nav class="navbar navbar-expand-lg navbar-light bg-light">
  <div class="container-fluid">
    <a class="navbar-brand text-primary fs-1" href="#">shopsy</a>
    <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarScroll" aria-controls="navbarScroll" aria-expanded="false" aria-label="Toggle navigation">
      <span class="navbar-toggler-icon"></span>
    </button>
    <div class="collapse navbar-collapse" id="navbarScroll">
      <ul class="navbar-nav me-auto my-2 my-lg-0 navbar-nav-scroll">
        <li class="nav-item">
          <a class="nav-link active fw-bolder" aria-current="page" href="#">Home</a>
        </li>
        <li class="nav-item">
          <a class="nav-link active fw-bolder" href="#Cart">Cart</a>
        </li>
         <li class="nav-item">
          <a class="nav-link active fw-bolder" href="#login">Login</a>
        </li>
        <li class="nav-item dropdown">
          <a class="nav-link dropdown-toggle fw-bolder" href="#" id="navbarScrollingDropdown" role="button" data-bs-toggle="dropdown" aria-expanded="false">
            Help
          </a>
          <ul class="dropdown-menu" aria-labelledby="navbarScrollingDropdown">
            <li><a class="dropdown-item" href="#">About</a></li>
            <li><a class="dropdown-item" href="#">Settings</a></li>
            <li><hr class="dropdown-divider"/></li>
            <li><a class="dropdown-item" href="#">My Account</a></li>
          </ul>
        </li>
      </ul>
      <form class="d-flex">
        <input class="form-control me-2" type="search" placeholder="Search" aria-label="Search"/>
        <button class="btn btn-outline-success" type="submit">Search</button>
      </form>
    </div>
  </div>
</nav>
<div id="carouselExampleControls" class="carousel slide" data-bs-ride="carousel">
  <div class="carousel-inner">
    <div class="carousel-item active">
      <img src="https://rukminim3.flixcart.com/fk-p-flap/1400/232/image/99d96e24b0a35dad.jpg?q=60" />
    </div>
    <div class="carousel-item">
      <img src="https://rukminim3.flixcart.com/fk-p-flap/1400/232/image/6028dc8bdd996757.jpg?q=60"/>
    </div>
    <div class="carousel-item">
      <img src="https://rukminim3.flixcart.com/fk-p-flap/1400/232/image/53826e65590b7b94.jpg?q=60"/>  </div>
    <div class="carousel-item">
      <img src="https://rukminim3.flixcart.com/fk-p-flap/1400/232/image/feeba52e738f64e5.jpg?q=60"/>  </div>

  </div>
  <button class="carousel-control-prev" type="button" data-bs-target="#carouselExampleControls" data-bs-slide="prev">
    <span class="carousel-control-prev-icon" aria-hidden="true"></span>
    <span class="visually-hidden">Previous</span>
  </button>
  <button class="carousel-control-next" type="button" data-bs-target="#carouselExampleControls" data-bs-slide="next">
    <span class="carousel-control-next-icon" aria-hidden="true"></span>
    <span class="visually-hidden">Next</span>
  </button>
</div>
<div>
     <img src="https://rukminim3.flixcart.com/fk-p-flap/1400/121/image/fe8aef563bbd1231.jpg?q=60"/>
     <img src="https://rukminim3.flixcart.com/fk-p-flap/1400/201/image/41fc5c22a3d4101c.jpg?q=60"/>
</div>
 <div class="row">
    <div class="col-lg-3 col-md-4 col-sm-6 col-12">
        <div class="card" >
  <img src="https://rukminim3.flixcart.com/fk-p-flap/886/475/image/a83ed71a398dd369.jpg?q=60" class="card-img-top" alt="..."/>
  </div>
    </div>
    <div class="col-lg-3 col-md-4 col-sm-6 col-12">
        <div class="card" >
  <img src="https://rukminim3.flixcart.com/fk-p-flap/886/475/image/750a64784d4dab42.jpg?q=60" class="card-img-top" alt="..."/>
</div>
    </div>
    <div class="col-lg-3 col-md-4 col-sm-6 col-12">
        <div class="card" >
  <img src="https://rukminim3.flixcart.com/fk-p-flap/886/475/image/1bcba2663e42a604.jpg?q=60" class="card-img-top" alt="..."/>
</div>
    </div>
    <div class="col-lg-3 col-md-4 col-sm-6 col-12">
        <div class="card" >
  <img src="https://rukminim3.flixcart.com/fk-p-flap/886/475/image/f37867643275d5c0.jpg?q=60" class="card-img-top" alt="..."/>
</div>
    </div>
    <div class="col-lg-3 col-md-4 col-sm-6 col-12">
        <div class="card" >
  <img src="https://rukminim3.flixcart.com/fk-p-flap/886/475/image/0cb74294a7cfa500.jpg?q=60" class="card-img-top" alt="..."/>
</div>
    </div>
    <div class="col-lg-3 col-md-4 col-sm-6 col-12">
        <div class="card" >
  <img src="https://rukminim3.flixcart.com/fk-p-flap/886/475/image/ff7fd9af80515ff0.jpg?q=60" class="card-img-top" alt="..."/>
</div>
    </div>
    <div class="col-lg-3 col-md-4 col-sm-6 col-12">
        <div class="card" >
  <img src="https://rukminim3.flixcart.com/fk-p-flap/886/475/image/a83ed71a398dd369.jpg?q=60" class="card-img-top" alt="..."/>
</div>
    </div>
    <div class="col-lg-3 col-md-4 col-sm-6 col-12">
        <div class="card" >
  <img src="https://rukminim3.flixcart.com/fk-p-flap/886/475/image/0cb74294a7cfa500.jpg?q=60" class="card-img-top" alt="..."/>
  </div>
    </div>
</div>
<img src="https://rukminim3.flixcart.com/fk-p-flap/1400/201/image/74512bd4be24ba3e.png?q=60"/>
   <div class="row">
    <div class="col-lg-3 col-md-4 col-sm-6 col-12">
        <div class="card" >
  <img src="https://rukminim3.flixcart.com/fk-p-flap/683/279/image/90907f1c2c06e6f9.png?q=60" class="card-img-top" alt="..."/>
  </div>
    </div>
    <div class="col-lg-3 col-md-4 col-sm-6 col-12">
        <div class="card" >
  <img src="https://rukminim3.flixcart.com/fk-p-flap/683/279/image/541f6b9dedbde68c.png?q=60" class="card-img-top" alt="..."/>
</div>
    </div>
    <div class="col-lg-3 col-md-4 col-sm-6 col-12">
        <div class="card" >
  <img src="https://rukminim3.flixcart.com/fk-p-flap/683/279/image/0ed29d3c4bdb11a7.png?q=60" class="card-img-top" alt="..."/>
</div>
    </div>
    <div class="col-lg-3 col-md-4 col-sm-6 col-12">
        <div class="card" >
  <img src="https://rukminim3.flixcart.com/fk-p-flap/683/279/image/1bcaf407180ada11.png?q=60" class="card-img-top" alt="..."/>
</div>
    </div>
    <div class="col-lg-3 col-md-4 col-sm-6 col-12">
        <div class="card" >
  <img src="https://rukminim3.flixcart.com/fk-p-flap/683/279/image/a77b0d3001cb0e17.jpg?q=60" class="card-img-top" alt="..."/>
</div>
    </div>
    <div class="col-lg-3 col-md-4 col-sm-6 col-12">
        <div class="card" >
  <img src="https://rukminim3.flixcart.com/fk-p-flap/683/279/image/e34870ef65518a2d.png?q=60" class="card-img-top" alt="..."/>
</div>
    </div>
    <div class="col-lg-3 col-md-4 col-sm-6 col-12">
        <div class="card" >
  <img src="https://rukminim3.flixcart.com/fk-p-flap/683/279/image/99ae695610f11f3d.png?q=60" class="card-img-top" alt="..."/>
</div>
    </div>
    <div class="col-lg-3 col-md-4 col-sm-6 col-12">
        <div class="card" >
  <img src="https://rukminim3.flixcart.com/fk-p-flap/683/279/image/4d92f0a46eea6e95.png?q=60" class="card-img-top" alt="..."/>
  </div>
    </div>
</div>
 <div className="seperator"></div>
  <div className="seperator"></div>
  
<div class="row">
    <div class="col-lg-3 col-md-4 col-sm-6 col-12">
        <div class="card" >
  <img src="https://rukminim3.flixcart.com/image/659/820/xif0q/shopsy-t-shirt/s/n/n/m-men-typography-round-neck-cotton-blend-red-t-shirt-rimmy-original-imah7dfctrazvfdm.jpeg?q=60&crop=false" class="card-img-top" alt="..."/>
   <div class="card-body">
    <h5 class="card-title">Card title</h5>
    <p class="card-text">Printed Men Pink, Blue T-Shirt
       91% off
       899
       ₹72
       Image Placeholder
      Min 2 items</p>
  </div>
  </div>
    </div>
    <div class="col-lg-3 col-md-4 col-sm-6 col-12">
        <div class="card" >
  <img src="https://rukminim3.flixcart.com/image/659/820/xif0q/shopsy-t-shirt/f/w/n/m-pdbs-stylesmyth-original-imaha2rwgjqrmpsk.jpeg?q=60&crop=false" class="card-img-top" alt="..."/>
   <div class="card-body">
    <p class="card-text">Printed Men Black, Green T-Shirt
        91% off
        799
        ₹71</p>
  </div>
</div>
    </div>
    <div class="col-lg-3 col-md-4 col-sm-6 col-12">
        <div class="card" >
  <img src="https://rukminim3.flixcart.com/image/659/820/xif0q/shopsy-dupatta/c/5/g/2-meters-3-s-samosa-pack-3-cb-manibhadra-creation-women-original-imagmz89dqgvbq7d.jpeg?q=60&crop=false" class="card-img-top" alt="..."/>
   <div class="card-body">
    <p class="card-text">Women Pink Satchel 
      77% off 599 
      ₹137 
       Selling fast</p>
    </div>
</div>
    </div>
    <div class="col-lg-3 col-md-4 col-sm-6 col-12">
        <div class="card" >
  <img src="https://rukminim3.flixcart.com/image/659/820/xif0q/shopsy-hand-messenger-bag/h/a/q/-original-imagt73gtyratnmg.jpeg?q=60&crop=false" class="card-img-top" alt="..."/>
  <div class="card-body">
   <p class="card-text">Cotton Blend Women Dupatta
92% off
499
₹36
Image Placeholder
Min 4 items</p>
  </div>
</div>
    </div>
    <div class="col-lg-3 col-md-4 col-sm-6 col-12">
        <div class="card" >
  <img src="https://rukminim3.flixcart.com/image/659/820/ksgehzk0/shopsy-bedsheet/y/0/i/bs3d-10-bs3d-10-damac-original-imag6yw2bhqgvg9a.jpeg?q=60&crop=false" class="card-img-top" alt="..."/>
  <div class="card-body">
    <p class="card-text">Microfiber Double Bedsheet
     89% off 1,499 ₹161
    cotton blend,3 colours available</p>
  </div>
</div>
    </div>
    <div class="col-lg-3 col-md-4 col-sm-6 col-12">
        <div class="card" >
  <img src="https://rukminim3.flixcart.com/image/659/820/xif0q/pendant-locket/i/n/n/na-na-97769-house-of-common-original-imah4h4rc5c97qug.jpeg?q=60&crop=false" class="card-img-top" alt="..."/>
  <div class="card-body">
    <p class="card-text">Jay Shree Ram Gadhadhari keychain
     94% off 869 ₹52
     Image Placeholder
     Min 3 items</p>
  </div>
</div>
    </div>
    <div class="col-lg-3 col-md-4 col-sm-6 col-12">
        <div class="card" >
  <img src="https://rukminim3.flixcart.com/image/659/820/kwpam4w0/jewellery-set/r/g/z/na-na-jset3097-prasub-original-imag9bj93wmgyvfx.jpeg?q=60&crop=false" class="card-img-top" alt="..."/>
  <div class="card-body">
   
    <p class="card-text">Alloy Jewel Set
      87% off
      1,299
      ₹160
      minimum stock available!</p>
  </div>
</div>
    </div>
    <div class="col-lg-3 col-md-4 col-sm-6 col-12">
        <div class="card" >
  <img src="https://rukminim3.flixcart.com/image/659/820/xif0q/shopsy-t-shirt/n/4/t/l-pddop-vrma-original-imah5nxsz4zgrp4m.jpeg?q=60&crop=false" class="card-img-top" alt="..."/>
  <div class="card-body">
    <p class="card-text">Printed Men Black, Green T-Shirt
       91% off 799 ₹71 per item
       Image Placeholder
       Min 2 items</p>
  </div>
  </div>
    </div>
    <div class="col-lg-3 col-md-4 col-sm-6 col-12">
        <div class="card" >
  <img src="https://rukminim3.flixcart.com/image/546/564/xif0q/shopsy-lipstick/v/m/a/59-huda-vibrant-velvet-matte-liquid-lip-color-set-of-12-hb2356-original-imah4f4r3fegcsxv.jpeg?q=60" class="card-img-top" alt="..."/>
  <div class="card-body">
    <p class="card-text">RVLIPS Beauty 5in1 Red Edition & Nude Edition Matte Finish
      82% off 499 ₹88
     Min 3 items</p>
  </div>
</div>
    </div>
    <div class="col-lg-3 col-md-4 col-sm-6 col-12">
        <div class="card" >
  <img src="https://rukminim3.flixcart.com/image/546/564/xif0q/shopsy-sunscreen/x/f/r/200-sunscreen-spf-30-pa-spf-30-sunscreen-spray-with-vitamin-c-e-original-imahe6zt9ywzhgfy.jpeg?q=60" class="card-img-top" alt="..."/>
  <div class="card-body">
    <p class="card-text">Oneway Happiness Sunscreen - SPF 30 PA+++ SPF 30 Sunscreen Spray
       51% off 349 ₹168
     Image Placeholder
     Min 3 items</p>
  </div>
</div>
    </div>
    <div class="col-lg-3 col-md-4 col-sm-6 col-12">
        <div class="card" >
  <img src="https://rukminim3.flixcart.com/image/659/820/kyoqmq80/painting/i/7/l/20-1-horsnd05-sndart-original-imagauyfxnmxpeyv.jpeg?q=60&crop=false" class="card-img-top" alt="..."/>
  <div class="card-body">
    <p class="card-text">Vastu 7 Lucky Running Horses Painting With Frame Digital Reprint
     94% off 869 ₹52
     Image Placeholder
     Min 3 items</p>
  </div>
</div>
    </div>
    <div class="col-lg-3 col-md-4 col-sm-6 col-12">
        <div class="card" >
  <img src="https://rukminim3.flixcart.com/image/659/820/xif0q/shopsy-shampoo/y/5/z/1-argan-hairfall-defence-shampoo-with-keratin-controls-hair-fall-original-imah5smabkqhthfd.jpeg?q=60&crop=false" class="card-img-top" alt="..."/>
  <div class="card-body">
    <p class="card-text">blestaaa essentialss ARGAN Hairfall Defence Shampoo, With Keratin
      89% off,999,₹102 per item
    </p>
  </div>
</div>
    </div>
    <div class="col-lg-3 col-md-4 col-sm-6 col-12">
        <div class="card" >
  <img src="https://rukminim3.flixcart.com/image/659/820/xif0q/shopsy-cushion-pillow-cover/k/h/v/2-43-sky-blue-rectangle-pillow-covers-pack-of-2-both-side-fur-original-imahbzrfggyfevzf.jpeg?q=60&crop=false" class="card-img-top" alt="..."/>
  <div class="card-body">
    <p class="card-text">plain pillow cover, 100% off,
      just at 299, minimal stock available</p>
  </div>
</div>
    </div>
    <div class="col-lg-3 col-md-4 col-sm-6 col-12">
        <div class="card" >
  <img src="https://rukminim3.flixcart.com/image/659/820/l3929ow0/shopsy-hand-messenger-bag/s/a/o/women-stylish-handbag-0072-hobo-khatushyam-collection-women-original-imageffet5cv7xeu.jpeg?q=60&crop=false" class="card-img-top" alt="..."/>
  <div class="card-body">
    <p class="card-text">CB_MEAO_BLA 12 L No Backpack (Black)
89% off
1,999
₹202</p>
  </div>
</div>
    </div><div class="col-lg-3 col-md-4 col-sm-6 col-12">
        <div class="card" >
  <img src="https://rukminim3.flixcart.com/image/659/820/keiuxzk0/jewellery-set/m/v/a/gf852-foxy-trend-original-imafv65hxxzvxbmn.jpeg?q=60&crop=false" class="card-img-top" alt="..."/>
  <div class="card-body">
    <p class="card-text">Alloy Jewel Set (Silver, Gold)
83% off 499,₹80 per item,Min 2 items</p>
  </div>
</div>
    </div>
    <div class="col-lg-3 col-md-4 col-sm-6 col-12">
        <div class="card" >
  <img src="https://rukminim3.flixcart.com/image/659/820/xif0q/shopsy-slipper-flip-flop/y/b/c/10-4001-green-maroon-g-best-green-maroon-original-imah7gk6gs8pg8zz.jpeg?q=60&crop=false" class="card-img-top" alt="..."/>
  <div class="card-body">
    <p class="card-text">Flip Flops
   90% off 999 ₹93
    Image Placeholder
   Min 2 items</p>
  </div>
  </div>
    </div>
    <div class="col-lg-3 col-md-4 col-sm-6 col-12">
        <div class="card" >
  <img src="https://rukminim3.flixcart.com/image/546/564/xif0q/shopsy-short/x/y/9/m-half-ph-dior-tlsy-1-regular-shorts-rk-costing-men-original-imahchpzd5uw7hwa.jpeg?q=60" class="card-img-top" alt="..."/>
  <div class="card-body">
    <p class="card-text">Solid Men Black, Blue Regular Shorts
     75% off,499,₹120 per item</p>
  </div>
  </div>
    </div>
    <div class="col-lg-3 col-md-4 col-sm-6 col-12">
        <div class="card" >
  <img src="https://rukminim3.flixcart.com/image/546/564/xif0q/shopsy-candle-tealight-holder/e/i/9/1-3-easyera-mini-lts-1-easyera-3-original-imagt5tbwesehamr.jpeg?q=60" class="card-img-top" alt="..."/>
  <div class="card-body">
    <p class="card-text">Brand Retail Golden Iron Table Lotus Flower Candle Holder
      81% off,999 ₹184
    </p>
  </div>
  </div>
    </div>
    <div class="col-lg-3 col-md-4 col-sm-6 col-12">
        <div class="card" >
  <img src="https://rukminim3.flixcart.com/image/546/564/xif0q/shopsy-eye-shadow/4/4/s/30-nude-and-rose-gold-eyeshadow-palette-combo-shimmery-finish-original-imahfsfsbvdzgkgw.jpeg?q=60" class="card-img-top" alt="..."/>
  <div class="card-body">
    <p class="card-text">MINARA Nude Eye Shadow Palette and Rose Gold
    87% off,1,299 ₹168</p>
  </div>
  </div>
    </div>
    <div class="col-lg-3 col-md-4 col-sm-6 col-12">
        <div class="card" >
  <img src="https://rukminim3.flixcart.com/image/546/564/xif0q/shopsy-false-eyelash/h/x/x/eyelashes-pack-of-5-pair-with-eyelash-adhesive-glue-6-yelgo-original-imagxkrq6bgzgjsm.jpeg?q=60" class="card-img-top" alt="..."/>
  <div class="card-body">
    <p class="card-text">Cotton Home Use Apron - Free Size (Multicolor, Pack of 3)
81% off 599,113 per item</p>
  </div>
  </div>
    </div>
    <div class="col-lg-3 col-md-4 col-sm-6 col-12">
        <div class="card" >
  <img src="https://rukminim3.flixcart.com/image/659/820/xif0q/shopsy-t-shirt/a/s/w/m-zm-farlucci-original-imah59xh6g5myd4p.jpeg?q=60&crop=false" class="card-img-top" alt="..."/>
  <div class="card-body">
    <p class="card-text">Cotton Home Use Apron - Free Size (Multicolor, Pack of 3)
81% off 599,113 per item</p>
  </div>
  </div>
    </div>
    <div class="col-lg-3 col-md-4 col-sm-6 col-12">
        <div class="card" >
  <img src="https://rukminim3.flixcart.com/image/659/820/xif0q/shopsy-candle/f/q/s/home-decor-ad-plast-transparent-diya-deepak-3d-reflection-diya-original-imagwwwkd4kgnhmv.jpeg?q=60&crop=false" class="card-img-top" alt="..."/>
  <div class="card-body">
    <p class="card-text">Cotton Home Use Apron - Free Size (Multicolor, Pack of 3)
81% off 599,113 per item</p>
  </div>
  </div>
    </div>
    <div class="col-lg-3 col-md-4 col-sm-6 col-12">
        <div class="card" >
  <img src="https://rukminim3.flixcart.com/image/659/820/xif0q/shopsy-painting/z/h/y/30-5-5p-17529-sndart-original-imagqwsvgjgf9yuw.jpeg?q=60&crop=false" class="card-img-top" alt="..."/>
  <div class="card-body">
    <p class="card-text">Cotton Home Use Apron - Free Size (Multicolor, Pack of 3)
81% off 599,113 per item</p>
  </div>
  </div>
    </div>
    <div class="col-lg-3 col-md-4 col-sm-6 col-12">
        <div class="card" >
  <img src="https://rukminim3.flixcart.com/image/659/820/xif0q/shopsy-dupatta/g/y/w/2-meters-4-1-blk-org-big-wht-raj-jyoti-creation-women-original-imaggf4uajhhzpa6.jpeg?q=60&crop=false" class="card-img-top" alt="..."/>
  <div class="card-body">
    <p class="card-text">Cotton Home Use Apron - Free Size (Multicolor, Pack of 3)
81% off 599,113 per item</p>
  </div>
  </div>
    </div>
    <div class="col-lg-3 col-md-4 col-sm-6 col-12">
        <div class="card" >
  <img src="https://rukminim3.flixcart.com/image/659/820/kjym9ow0/bedsheet/w/p/q/bedsheet-bedsheet-01-flat-leefab-india-original-imafzeupzfnmvear.jpeg?q=60&crop=false" class="card-img-top" alt="..."/>
  <div class="card-body">
    <p class="card-text">Cotton Home Use Apron - Free Size (Multicolor, Pack of 3)
81% off 599,113 per item</p>
  </div>
  </div>
    </div>
    <div class="col-lg-3 col-md-4 col-sm-6 col-12">
        <div class="card" >
  <img src="https://rukminim3.flixcart.com/image/659/820/xif0q/pendant-locket/w/o/8/na-na-2724-omaya-jewels-original-imahf95qbfb5zzea.jpeg?q=60&crop=false" class="card-img-top" alt="..."/>
  <div class="card-body">
    <p class="card-text">Cotton Home Use Apron - Free Size (Multicolor, Pack of 3)
81% off 599,113 per item</p>
  </div>
  </div>
    </div>
    <div class="col-lg-3 col-md-4 col-sm-6 col-12">
        <div class="card" >
  <img src="https://rukminim3.flixcart.com/image/659/820/xif0q/shopsy-jewellery-set/v/7/u/ck439-earring-necklace-set-lucentarts-jewellery-original-imah2gntfkdetyud.jpeg?q=60&crop=false" class="card-img-top" alt="..."/>
  <div class="card-body">
    <p class="card-text">Cotton Home Use Apron - Free Size (Multicolor, Pack of 3)
81% off 599,113 per item</p>
  </div>
  </div>
    </div>
    <div class="col-lg-3 col-md-4 col-sm-6 col-12">
        <div class="card" >
  <img src="https://rukminim3.flixcart.com/image/659/820/xif0q/shopsy-jewellery-set/s/l/q/oldbutterfly-pendant-cmb10-earring-pendant-set-tanishree-original-imah6aj4dg6rqkws.jpeg?q=60&crop=false" class="card-img-top" alt="..."/>
  <div class="card-body">
    <p class="card-text">Cotton Home Use Apron - Free Size (Multicolor, Pack of 3)
81% off 599,113 per item</p>
  </div>
  </div>
    </div>
    <div class="col-lg-3 col-md-4 col-sm-6 col-12">
        <div class="card" >
  <img src="https://rukminim3.flixcart.com/image/659/820/xif0q/jewellery-set/m/i/w/-original-imagqg3a9ymuyhsj.jpeg?q=60&crop=false" class="card-img-top" alt="..."/>
  <div class="card-body">
    <p class="card-text">Cotton Home Use Apron - Free Size (Multicolor, Pack of 3)
81% off 599,113 per item</p>
  </div>
  </div>
    </div>
    <div class="col-lg-3 col-md-4 col-sm-6 col-12">
        <div class="card" >
  <img src="https://rukminim3.flixcart.com/image/659/820/xif0q/slipper-flip-flop/e/r/3/9-d549-fuliva-blue-original-imah32h7zvsatbht.jpeg?q=60&crop=false" class="card-img-top" alt="..."/>
  <div class="card-body">
    <p class="card-text">Cotton Home Use Apron - Free Size (Multicolor, Pack of 3)
81% off 599,113 per item</p>
  </div>
  </div>
    </div>
    <div class="col-lg-3 col-md-4 col-sm-6 col-12">
        <div class="card" >
  <img src="https://rukminim3.flixcart.com/image/659/820/l407mvk0/pendant-locket/b/w/j/na-na-jewel-set-108-asmastore-original-imagfy2qykfcfk8d.jpeg?q=60&crop=false" class="card-img-top" alt="..."/>
  <div class="card-body">
    <p class="card-text">Cotton Home Use Apron - Free Size (Multicolor, Pack of 3)
81% off 599,113 per item</p>
  </div>
  </div>
    </div>
    <div class="col-lg-3 col-md-4 col-sm-6 col-12">
        <div class="card" >
  <img src="https://rukminim3.flixcart.com/image/659/820/xif0q/shopsy-slipper-flip-flop/b/p/i/7-fighter-omika-dark-grey-original-imah7sgqrpbuh9by.jpeg?q=60&crop=false" class="card-img-top" alt="..."/>
  <div class="card-body">
    <p class="card-text">Cotton Home Use Apron - Free Size (Multicolor, Pack of 3)
81% off 599,113 per item</p>
  </div>
  </div>
    </div>
    <div class="col-lg-3 col-md-4 col-sm-6 col-12">
        <div class="card" >
  <img src="https://rukminim3.flixcart.com/image/659/820/xif0q/shampoo/f/e/w/1000-aelovera-andf-neem-shampoo-for-anti-dandruff-shampoo-original-imah2fcphnnmyfak.jpeg?q=60&crop=false" class="card-img-top" alt="..."/>
  <div class="card-body">
    <p class="card-text">Cotton Home Use Apron - Free Size (Multicolor, Pack of 3)
81% off 599,113 per item</p>
  </div>
  </div>
    </div>
    <div class="col-lg-3 col-md-4 col-sm-6 col-12">
        <div class="card" >
  <img src="https://rukminim3.flixcart.com/image/659/820/xif0q/shopsy-t-shirt/4/s/s/l-dop-stylesmyth-original-imah5zbcxxsucnn5.jpeg?q=60&crop=false" class="card-img-top" alt="..."/>
  <div class="card-body">
    <p class="card-text">Cotton Home Use Apron - Free Size (Multicolor, Pack of 3)
81% off 599,113 per item</p>
  </div>
  </div>
    </div>
    <div class="col-lg-3 col-md-4 col-sm-6 col-12">
        <div class="card" >
  <img src="https://rukminim3.flixcart.com/image/659/820/xif0q/shopsy-t-shirt/d/e/p/m-shopsy363134-rimmy-textile-original-imah39ekzjbubyea.jpeg?q=60&crop=false" class="card-img-top" alt="..."/>
  <div class="card-body">
    <p class="card-text">Cotton Home Use Apron - Free Size (Multicolor, Pack of 3)
81% off 599,113 per item</p>
  </div>
  </div>
    </div>
    <div class="col-lg-3 col-md-4 col-sm-6 col-12">
        <div class="card" >
  <img src="https://rukminim3.flixcart.com/image/659/820/xif0q/shopsy-t-shirt/z/6/t/xxl-youcan-gymvest-114-xxl-harry-logan-original-imagydjz5gzb8teb.jpeg?q=60&crop=false" class="card-img-top" alt="..."/>
  <div class="card-body">
    <p class="card-text">Cotton Home Use Apron - Free Size (Multicolor, Pack of 3)
81% off 599,113 per item</p>
  </div>
  </div>
    </div>
    </div>
      
       
      </>
          )
}