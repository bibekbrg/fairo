// backend/sales.js
// Real used-phone prices from Cashify (cashify.in), read on 3 December 2026: 6314 rows.
// kind "sell": what Cashify pays you for a phone in top condition ("get up to"). 1239 rows.
// kind "refurb": what Cashify sells a refurbished phone for. 5075 rows.
// Made by backend/update_prices.py. Run it again to refresh the prices.
// Brands: Apple, Google, Motorola, Nothing, OnePlus, Oppo, Realme, Samsung, Vivo, Xiaomi.
// One row per model, condition and storage. When colours had different prices, the middle price is used.
// Age is the time from the phone's announcement date (shown on Cashify) to 3 December 2026.
// new_price_inr is Cashify's "list price" for that model and storage (the price new).
// Cashify's "Superb" grade is called "Excellent" here. Left out: phones older than 8 years, under 16 GB, or under ₹1,000.

const REAL_SALES_CSV = `brand,model,announced,age_years,storage_gb,condition,price_inr,new_price_inr,kind
Apple,Apple iPhone 11,10-Sep-19,7.2,64,Excellent,28260,43699,sell
Apple,Apple iPhone 11,10-Sep-19,7.2,128,Excellent,31890,44999,sell
Apple,Apple iPhone 11,10-Sep-19,7.2,256,Excellent,35880,64900,sell
Apple,Apple iPhone 11 Pro,20-Sep-19,7.2,64,Excellent,47130,89899,sell
Apple,Apple iPhone 11 Pro,20-Sep-19,7.2,256,Excellent,53290,99949,sell
Apple,Apple iPhone 11 Pro,20-Sep-19,7.2,512,Excellent,57000,117949,sell
Apple,Apple iPhone 11 Pro Max,20-Sep-19,7.2,64,Excellent,51090,117100,sell
Apple,Apple iPhone 11 Pro Max,20-Sep-19,7.2,256,Excellent,56260,131900,sell
Apple,Apple iPhone 11 Pro Max,20-Sep-19,7.2,512,Excellent,56710,150800,sell
Apple,Apple iPhone 12,13-Oct-20,6.1,64,Excellent,35340,57299,sell
Apple,Apple iPhone 12,13-Oct-20,6.1,128,Excellent,38300,60599,sell
Apple,Apple iPhone 12,13-Oct-20,6.1,256,Excellent,45850,69990,sell
Apple,Apple iPhone 12 Pro,13-Oct-20,6.1,128,Excellent,63040,82199,sell
Apple,Apple iPhone 12 Pro,13-Oct-20,6.1,256,Excellent,69850,88999,sell
Apple,Apple iPhone 12 Pro,13-Oct-20,6.1,512,Excellent,76030,129990,sell
Apple,Apple iPhone 12 Pro Max,13-Oct-20,6.1,128,Excellent,68190,93599,sell
Apple,Apple iPhone 12 Pro Max,13-Oct-20,6.1,256,Excellent,73180,99299,sell
Apple,Apple iPhone 12 Pro Max,13-Oct-20,6.1,512,Excellent,81350,149900,sell
Apple,Apple iPhone 12 mini,13-Oct-20,6.1,64,Excellent,26740,56999,sell
Apple,Apple iPhone 12 mini,13-Oct-20,6.1,128,Excellent,30410,69900,sell
Apple,Apple iPhone 12 mini,13-Oct-20,6.1,256,Excellent,34390,69900,sell
Apple,Apple iPhone 13,17-Sep-21,5.2,128,Excellent,53150,59900,sell
Apple,Apple iPhone 13,17-Sep-21,5.2,256,Excellent,58090,69900,sell
Apple,Apple iPhone 13,17-Sep-21,5.2,512,Excellent,68930,89900,sell
Apple,Apple iPhone 13 Pro,14-Sep-21,5.2,128,Excellent,79760,108599,sell
Apple,Apple iPhone 13 Pro,14-Sep-21,5.2,256,Excellent,81480,129900,sell
Apple,Apple iPhone 13 Pro,14-Sep-21,5.2,512,Excellent,90290,149900,sell
Apple,Apple iPhone 13 Pro,14-Sep-21,5.2,1024,Excellent,96880,169900,sell
Apple,Apple iPhone 13 Pro Max,14-Sep-21,5.2,128,Excellent,80250,120299,sell
Apple,Apple iPhone 13 Pro Max,14-Sep-21,5.2,256,Excellent,83760,131699,sell
Apple,Apple iPhone 13 Pro Max,14-Sep-21,5.2,512,Excellent,92700,151900,sell
Apple,Apple iPhone 13 Pro Max,14-Sep-21,5.2,1024,Excellent,102580,179900,sell
Apple,Apple iPhone 13 mini,14-Sep-21,5.2,128,Excellent,46500,70399,sell
Apple,Apple iPhone 13 mini,14-Sep-21,5.2,256,Excellent,51900,74900,sell
Apple,Apple iPhone 13 mini,14-Sep-21,5.2,512,Excellent,62660,88990,sell
Apple,Apple iPhone 14,7-Sep-22,4.2,128,Excellent,26590,59900,sell
Apple,Apple iPhone 14,7-Sep-22,4.2,256,Excellent,27280,69900,sell
Apple,Apple iPhone 14,7-Sep-22,4.2,512,Excellent,27470,89900,sell
Apple,Apple iPhone 14 Plus,7-Sep-22,4.2,128,Excellent,28010,79900,sell
Apple,Apple iPhone 14 Plus,7-Sep-22,4.2,256,Excellent,28620,89900,sell
Apple,Apple iPhone 14 Plus,7-Sep-22,4.2,512,Excellent,29390,109900,sell
Apple,Apple iPhone 14 Pro,7-Sep-22,4.2,128,Excellent,39880,119900,sell
Apple,Apple iPhone 14 Pro,7-Sep-22,4.2,256,Excellent,40800,139900,sell
Apple,Apple iPhone 14 Pro,7-Sep-22,4.2,512,Excellent,43070,159900,sell
Apple,Apple iPhone 14 Pro,7-Sep-22,4.2,1024,Excellent,43840,179900,sell
Apple,Apple iPhone 14 Pro Max,7-Sep-22,4.2,128,Excellent,40740,134900,sell
Apple,Apple iPhone 14 Pro Max,7-Sep-22,4.2,256,Excellent,42320,144900,sell
Apple,Apple iPhone 14 Pro Max,7-Sep-22,4.2,512,Excellent,43860,164900,sell
Apple,Apple iPhone 14 Pro Max,7-Sep-22,4.2,1024,Excellent,45010,184900,sell
Apple,Apple iPhone 15,12-Sep-23,3.2,128,Excellent,40470,74900,sell
Apple,Apple iPhone 15,12-Sep-23,3.2,256,Excellent,42010,84900,sell
Apple,Apple iPhone 15,12-Sep-23,3.2,512,Excellent,43760,89900,sell
Apple,Apple iPhone 15 Plus,12-Sep-23,3.2,128,Excellent,43370,69900,sell
Apple,Apple iPhone 15 Plus,12-Sep-23,3.2,256,Excellent,44720,79900,sell
Apple,Apple iPhone 15 Plus,12-Sep-23,3.2,512,Excellent,45800,99900,sell
Apple,Apple iPhone 15 Pro,12-Sep-23,3.2,128,Excellent,57730,134900,sell
Apple,Apple iPhone 15 Pro,12-Sep-23,3.2,256,Excellent,60470,144900,sell
Apple,Apple iPhone 15 Pro,12-Sep-23,3.2,512,Excellent,62560,164900,sell
Apple,Apple iPhone 15 Pro,12-Sep-23,3.2,1024,Excellent,64200,184900,sell
Apple,Apple iPhone 15 Pro Max,12-Sep-23,3.2,256,Excellent,65940,159900,sell
Apple,Apple iPhone 15 Pro Max,12-Sep-23,3.2,512,Excellent,67310,179900,sell
Apple,Apple iPhone 15 Pro Max,12-Sep-23,3.2,1024,Excellent,72050,199900,sell
Apple,Apple iPhone 16,9-Sep-24,2.2,128,Excellent,52800,89900,sell
Apple,Apple iPhone 16,9-Sep-24,2.2,256,Excellent,51710,99900,sell
Apple,Apple iPhone 16,9-Sep-24,2.2,512,Excellent,52170,109900,sell
Apple,Apple iPhone 16 Plus,9-Sep-24,2.2,128,Excellent,53540,79900,sell
Apple,Apple iPhone 16 Plus,9-Sep-24,2.2,256,Excellent,55680,89900,sell
Apple,Apple iPhone 16 Plus,9-Sep-24,2.2,512,Excellent,53350,109900,sell
Apple,Apple iPhone 16 Pro,9-Sep-24,2.2,128,Excellent,68930,109900,sell
Apple,Apple iPhone 16 Pro,9-Sep-24,2.2,256,Excellent,71230,119900,sell
Apple,Apple iPhone 16 Pro,9-Sep-24,2.2,512,Excellent,72520,139900,sell
Apple,Apple iPhone 16 Pro,9-Sep-24,2.2,1024,Excellent,73260,159900,sell
Apple,Apple iPhone 16 Pro Max,9-Sep-24,2.2,256,Excellent,80720,134900,sell
Apple,Apple iPhone 16 Pro Max,9-Sep-24,2.2,512,Excellent,82470,154900,sell
Apple,Apple iPhone 16 Pro Max,9-Sep-24,2.2,1024,Excellent,84130,174900,sell
Apple,Apple iPhone 16e,19-Feb-25,1.8,128,Excellent,36400,59900,sell
Apple,Apple iPhone 16e,19-Feb-25,1.8,256,Excellent,36950,69900,sell
Apple,Apple iPhone 16e,19-Feb-25,1.8,512,Excellent,39160,89900,sell
Apple,Apple iPhone 17,9-Sep-25,1.2,256,Excellent,62230,99900,sell
Apple,Apple iPhone 17,9-Sep-25,1.2,512,Excellent,64600,124900,sell
Apple,Apple iPhone 17 Pro,9-Sep-25,1.2,256,Excellent,94050,134900,sell
Apple,Apple iPhone 17 Pro,9-Sep-25,1.2,512,Excellent,98330,154900,sell
Apple,Apple iPhone 17 Pro,9-Sep-25,1.2,1024,Excellent,99280,174900,sell
Apple,Apple iPhone 17 Pro Max,9-Sep-25,1.2,256,Excellent,100700,149900,sell
Apple,Apple iPhone 17 Pro Max,9-Sep-25,1.2,512,Excellent,107350,169900,sell
Apple,Apple iPhone 17 Pro Max,9-Sep-25,1.2,1024,Excellent,109730,189900,sell
Apple,Apple iPhone 17 Pro Max,9-Sep-25,1.2,2048,Excellent,112580,229900,sell
Apple,Apple iPhone 17e,2-Mar-26,0.8,256,Excellent,44650,64900,sell
Apple,Apple iPhone 17e,2-Mar-26,0.8,512,Excellent,50730,84900,sell
Apple,Apple iPhone 18 Pro,9-Sep-26,0.2,256,Excellent,117800,164900,sell
Apple,Apple iPhone 18 Pro,9-Sep-26,0.2,512,Excellent,121600,189900,sell
Apple,Apple iPhone 18 Pro Max,9-Sep-26,0.2,256,Excellent,124450,255499,sell
Apple,Apple iPhone Air,9-Sep-25,1.2,256,Excellent,65550,119900,sell
Apple,Apple iPhone Air,9-Sep-25,1.2,512,Excellent,68400,139900,sell
Apple,Apple iPhone Air,9-Sep-25,1.2,1024,Excellent,80750,159900,sell
Apple,Apple iPhone SE 2020,15-Apr-20,6.6,64,Excellent,17110,39900,sell
Apple,Apple iPhone SE 2020,15-Apr-20,6.6,128,Excellent,19390,27799,sell
Apple,Apple iPhone SE 2020,15-Apr-20,6.6,256,Excellent,21390,54900,sell
Apple,Apple iPhone SE 2022,11-Mar-22,4.7,64,Excellent,11830,47900,sell
Apple,Apple iPhone SE 2022,11-Mar-22,4.7,128,Excellent,12370,52900,sell
Apple,Apple iPhone SE 2022,11-Mar-22,4.7,256,Excellent,12910,62900,sell
Google,Google Pixel 11,12-Aug-26,0.3,256,Excellent,54630,93799,sell
Google,Google Pixel 11,12-Aug-26,0.3,512,Excellent,61280,121099,sell
Google,Google Pixel 11 Pro,12-Aug-26,0.3,256,Excellent,69830,151999,sell
Google,Google Pixel 7,6-Oct-22,4.2,128,Excellent,14250,58199,sell
Google,Google Pixel 7,6-Oct-22,4.2,256,Excellent,14790,60999,sell
Google,Google Pixel 7 Pro,6-Oct-22,4.2,128,Excellent,17420,69999,sell
Google,Google Pixel 7 Pro,6-Oct-22,4.2,256,Excellent,17650,114399,sell
Google,Google Pixel 8,4-Oct-23,3.2,128,Excellent,24190,79499,sell
Google,Google Pixel 8,4-Oct-23,3.2,256,Excellent,24390,80799,sell
Google,Google Pixel 8 Pro,4-Oct-23,3.2,128,Excellent,30460,111099,sell
Google,Google Pixel 8 Pro,4-Oct-23,3.2,256,Excellent,31010,115799,sell
Google,Google Pixel 8 Pro,4-Oct-23,3.2,512,Excellent,31190,93199,sell
Google,Google Pixel 8a,7-May-24,2.6,128,Excellent,23000,57799,sell
Google,Google Pixel 8a,7-May-24,2.6,256,Excellent,23880,61199,sell
Google,Google Pixel 9 Pro XL,14-Aug-24,2.3,256,Excellent,50020,166399,sell
Google,Google Pixel 9 Pro XL,14-Aug-24,2.3,512,Excellent,50340,186199,sell
Motorola,Motorola Moto E13,8-Feb-23,3.8,64,Excellent,3915,14699,sell
Motorola,Motorola Moto E13,8-Feb-23,3.8,128,Excellent,4240,9099,sell
Motorola,Motorola Moto E7 Power,19-Feb-21,5.8,32,Excellent,3960,8900,sell
Motorola,Motorola Moto E7 Power,19-Feb-21,5.8,64,Excellent,5050,10300,sell
Motorola,Motorola Moto Edge 20 Fusion,17-Aug-21,5.3,128,Excellent,13685,21600,sell
Motorola,Motorola Moto Edge 30,12-May-22,4.6,128,Excellent,8215,28600,sell
Motorola,Motorola Moto Edge 30 Ultra,13-Sep-22,4.2,128,Excellent,11660,61800,sell
Motorola,Motorola Moto Edge 30 Ultra,13-Sep-22,4.2,256,Excellent,11940,48199,sell
Motorola,Motorola Moto Edge 40 Neo,21-Sep-23,3.2,128,Excellent,13460,28699,sell
Motorola,Motorola Moto Edge 40 Neo,21-Sep-23,3.2,256,Excellent,14180,30999,sell
Motorola,Motorola Moto Edge 50 Fusion,16-May-24,2.5,128,Excellent,10840,30699,sell
Motorola,Motorola Moto Edge 50 Fusion,16-May-24,2.5,256,Excellent,11740,33399,sell
Motorola,Motorola Moto Edge 50 Pro,3-Apr-24,2.7,256,Excellent,17420,36999,sell
Motorola,Motorola Moto G13,29-Mar-23,3.7,64,Excellent,2160,13699,sell
Motorola,Motorola Moto G13,29-Mar-23,3.7,128,Excellent,3090,10799,sell
Motorola,Motorola Moto G24 Power,30-Jan-24,2.8,128,Excellent,3350,17499,sell
Motorola,Motorola Moto G31,29-Nov-21,5.0,64,Excellent,3780,11500,sell
Motorola,Motorola Moto G31,29-Nov-21,5.0,128,Excellent,4140,13900,sell
Motorola,Motorola Moto G32,9-Aug-22,4.3,64,Excellent,4070,14299,sell
Motorola,Motorola Moto G32,9-Aug-22,4.3,128,Excellent,4750,14699,sell
Motorola,Motorola Moto G34 5G,9-Jan-24,2.9,128,Excellent,7705,14999,sell
Motorola,Motorola Moto G35 5G,10-Dec-24,2.0,128,Excellent,7975,15499,sell
Motorola,Motorola Moto G37 Power 5G,19-May-26,0.5,64,Excellent,9980,19999,sell
Motorola,Motorola Moto G37 Power 5G,19-May-26,0.5,128,Excellent,11830,37999,sell
Motorola,Motorola Moto G40 Fusion,1-May-21,5.6,64,Excellent,8110,13800,sell
Motorola,Motorola Moto G40 Fusion,1-May-21,5.6,128,Excellent,9080,16079,sell
Motorola,Motorola Moto G45 5G,21-Aug-24,2.3,128,Excellent,7845,14999,sell
Motorola,Motorola Moto G52,25-Apr-22,4.6,64,Excellent,3890,13800,sell
Motorola,Motorola Moto G52,25-Apr-22,4.6,128,Excellent,4950,15200,sell
Motorola,Motorola Moto G54 5G,6-Sep-23,3.2,128,Excellent,9870,14199,sell
Motorola,Motorola Moto G54 5G,6-Sep-23,3.2,256,Excellent,10710,15999,sell
Motorola,Motorola Moto G62 5G,11-Aug-22,4.3,128,Excellent,6980,28499,sell
Motorola,Motorola Moto G64 5G,16-Apr-24,2.6,128,Excellent,9220,14999,sell
Motorola,Motorola Moto G64 5G,16-Apr-24,2.6,256,Excellent,10150,16999,sell
Motorola,Motorola Moto G67 Power 5G,5-Nov-25,1.1,128,Excellent,10470,16999,sell
Motorola,Motorola Moto G67 Power 5G,5-Nov-25,1.1,256,Excellent,12805,18299,sell
Motorola,Motorola Moto G82 5G,7-Jun-22,4.5,128,Excellent,7305,24299,sell
Motorola,Motorola Moto G85 5G,10-Jul-24,2.4,128,Excellent,13030,21899,sell
Motorola,Motorola Moto G85 5G,10-Jul-24,2.4,256,Excellent,14210,25699,sell
Motorola,Motorola Moto G96 5G,9-Jul-25,1.4,128,Excellent,12600,20999,sell
Motorola,Motorola Moto G96 5G,9-Jul-25,1.4,256,Excellent,12840,22999,sell
Motorola,Motorola Moto Signature,23-Jan-25,1.9,256,Excellent,33440,74999,sell
Motorola,Motorola Moto Signature,23-Jan-25,1.9,512,Excellent,36290,79999,sell
Motorola,Motorola Moto Signature,23-Jan-25,1.9,1024,Excellent,38950,84999,sell
Nothing,Nothing Phone 1,12-Jul-22,4.4,128,Excellent,12810,30600,sell
Nothing,Nothing Phone 1,12-Jul-22,4.4,256,Excellent,13345,41800,sell
Nothing,Nothing Phone 2,11-Jul-23,3.4,128,Excellent,19920,35899,sell
Nothing,Nothing Phone 2,11-Jul-23,3.4,256,Excellent,19400,41399,sell
Nothing,Nothing Phone 2,11-Jul-23,3.4,512,Excellent,20070,45899,sell
Nothing,Nothing Phone 2a 5G,5-Mar-24,2.7,128,Excellent,15970,26599,sell
Nothing,Nothing Phone 2a 5G,5-Mar-24,2.7,256,Excellent,16850,30999,sell
Nothing,Nothing Phone 2a Plus,31-Jul-24,2.3,256,Excellent,17570,33399,sell
Nothing,Nothing Phone 3,1-Jul-25,1.4,256,Excellent,30690,86499,sell
Nothing,Nothing Phone 3,1-Jul-25,1.4,512,Excellent,31160,97399,sell
Nothing,Nothing Phone 3a,4-Mar-25,1.7,128,Excellent,19430,29799,sell
Nothing,Nothing Phone 3a,4-Mar-25,1.7,256,Excellent,20660,32199,sell
Nothing,Nothing Phone 3a Lite,27-Nov-25,1.0,128,Excellent,14110,21599,sell
Nothing,Nothing Phone 3a Lite,27-Nov-25,1.0,256,Excellent,14880,23799,sell
Nothing,Nothing Phone 3a Pro,4-Mar-25,1.7,128,Excellent,20430,35699,sell
Nothing,Nothing Phone 3a Pro,4-Mar-25,1.7,256,Excellent,22470,30299,sell
Nothing,Nothing Phone 4a,5-Mar-26,0.7,128,Excellent,23965,40999,sell
Nothing,Nothing Phone 4a,5-Mar-26,0.7,256,Excellent,25605,43999,sell
Nothing,Nothing Phone 4a Pro,5-Mar-26,0.7,128,Excellent,29070,43099,sell
Nothing,Nothing Phone 4a Pro,5-Mar-26,0.7,256,Excellent,30115,46799,sell
Nothing,Nothing Phone 4b,7-Jul-26,0.4,128,Excellent,19950,46599,sell
Nothing,Nothing Phone 4b,7-Jul-26,0.4,256,Excellent,23280,49599,sell
OnePlus,OnePlus 10 Pro 5G,31-Mar-22,4.7,128,Excellent,12490,69300,sell
OnePlus,OnePlus 10 Pro 5G,31-Mar-22,4.7,256,Excellent,13640,74600,sell
OnePlus,OnePlus 10R 5G,28-Apr-22,4.6,128,Excellent,10000,35099,sell
OnePlus,OnePlus 10R 5G,28-Apr-22,4.6,256,Excellent,10380,41599,sell
OnePlus,OnePlus 10T 5G,3-Aug-22,4.3,128,Excellent,13020,47999,sell
OnePlus,OnePlus 10T 5G,3-Aug-22,4.3,256,Excellent,14075,68500,sell
OnePlus,OnePlus 11 5G,7-Feb-23,3.8,128,Excellent,21680,56999,sell
OnePlus,OnePlus 11 5G,7-Feb-23,3.8,256,Excellent,23760,61999,sell
OnePlus,OnePlus 11R 5G,7-Feb-23,3.8,128,Excellent,20150,39999,sell
OnePlus,OnePlus 11R 5G,7-Feb-23,3.8,256,Excellent,21870,44999,sell
OnePlus,OnePlus 11R 5G,7-Feb-23,3.8,512,Excellent,21410,43499,sell
OnePlus,OnePlus 12,23-Jan-24,2.9,256,Excellent,32070,64999,sell
OnePlus,OnePlus 12,23-Jan-24,2.9,512,Excellent,36500,69999,sell
OnePlus,OnePlus 12R,23-Jan-24,2.9,128,Excellent,24080,43699,sell
OnePlus,OnePlus 12R,23-Jan-24,2.9,256,Excellent,25655,54599,sell
OnePlus,OnePlus 13,7-Jan-25,1.9,256,Excellent,39810,72999,sell
OnePlus,OnePlus 13,7-Jan-25,1.9,512,Excellent,41330,79999,sell
OnePlus,OnePlus 13,7-Jan-25,1.9,1024,Excellent,46080,93000,sell
OnePlus,OnePlus 13R,7-Jan-25,1.9,256,Excellent,30400,50999,sell
OnePlus,OnePlus 13R,7-Jan-25,1.9,512,Excellent,30970,61099,sell
OnePlus,OnePlus 13s,5-Jun-25,1.5,256,Excellent,35440,57999,sell
OnePlus,OnePlus 13s,5-Jun-25,1.5,512,Excellent,36435,62999,sell
OnePlus,OnePlus 15,13-Nov-25,1.1,256,Excellent,54820,76999,sell
OnePlus,OnePlus 15,13-Nov-25,1.1,512,Excellent,56720,83999,sell
OnePlus,OnePlus 7,5-May-19,7.6,128,Excellent,17210,21900,sell
OnePlus,OnePlus 7,5-May-19,7.6,256,Excellent,19760,24300,sell
OnePlus,OnePlus 7 Pro,16-May-19,7.6,128,Excellent,24210,34300,sell
OnePlus,OnePlus 7 Pro,16-May-19,7.6,256,Excellent,27655,43800,sell
OnePlus,OnePlus 7T,26-Sep-19,7.2,128,Excellent,21090,25799,sell
OnePlus,OnePlus 7T,26-Sep-19,7.2,256,Excellent,22700,28300,sell
OnePlus,OnePlus 8,14-Apr-20,6.6,128,Excellent,25080,39500,sell
OnePlus,OnePlus 8,14-Apr-20,6.6,256,Excellent,26930,36199,sell
OnePlus,OnePlus 8 Pro,14-Apr-20,6.6,128,Excellent,31840,45200,sell
OnePlus,OnePlus 8 Pro,14-Apr-20,6.6,256,Excellent,35780,47599,sell
OnePlus,OnePlus 8T,14-Oct-20,6.1,128,Excellent,23750,32099,sell
OnePlus,OnePlus 8T,14-Oct-20,6.1,256,Excellent,24960,32399,sell
OnePlus,OnePlus 9 5G,14-Apr-21,5.6,128,Excellent,27260,40600,sell
OnePlus,OnePlus 9 5G,14-Apr-21,5.6,256,Excellent,30110,48600,sell
OnePlus,OnePlus 9 Pro 5G,23-Mar-21,5.7,128,Excellent,37830,56300,sell
OnePlus,OnePlus 9 Pro 5G,23-Mar-21,5.7,256,Excellent,40270,57200,sell
OnePlus,OnePlus 9R 5G,14-Apr-21,5.6,128,Excellent,23310,34999,sell
OnePlus,OnePlus 9R 5G,14-Apr-21,5.6,256,Excellent,25220,43699,sell
OnePlus,OnePlus 9RT 5G,14-Jan-22,4.9,128,Excellent,9860,42900,sell
OnePlus,OnePlus 9RT 5G,14-Jan-22,4.9,256,Excellent,11150,55800,sell
OnePlus,OnePlus N6,30-Jun-26,0.4,128,Excellent,15510,27874,sell
OnePlus,OnePlus N6x,30-Jun-26,0.4,64,Excellent,12190,26999,sell
OnePlus,OnePlus N6x,30-Jun-26,0.4,128,Excellent,13240,24599,sell
OnePlus,OnePlus Nord,21-Jul-20,6.4,64,Excellent,15900,25799,sell
OnePlus,OnePlus Nord,21-Jul-20,6.4,128,Excellent,18810,25999,sell
OnePlus,OnePlus Nord,21-Jul-20,6.4,256,Excellent,19950,27000,sell
OnePlus,OnePlus Nord 2 5G,26-Jul-21,5.4,128,Excellent,17255,33300,sell
OnePlus,OnePlus Nord 2 5G,26-Jul-21,5.4,256,Excellent,21570,36200,sell
OnePlus,OnePlus Nord 2T 5G,1-Jul-22,4.4,128,Excellent,8900,34800,sell
OnePlus,OnePlus Nord 2T 5G,1-Jul-22,4.4,256,Excellent,9860,39200,sell
OnePlus,OnePlus Nord 3 5G,5-Jul-23,3.4,128,Excellent,14270,39899,sell
OnePlus,OnePlus Nord 3 5G,5-Jul-23,3.4,256,Excellent,14730,40999,sell
OnePlus,OnePlus Nord 4,16-Jul-24,2.4,128,Excellent,17890,35999,sell
OnePlus,OnePlus Nord 4,16-Jul-24,2.4,256,Excellent,19785,42399,sell
OnePlus,OnePlus Nord 5,8-Jul-25,1.4,256,Excellent,23505,40499,sell
OnePlus,OnePlus Nord 5,8-Jul-25,1.4,512,Excellent,24130,44899,sell
OnePlus,OnePlus Nord 6 5G,7-Apr-26,0.7,256,Excellent,26840,45199,sell
OnePlus,OnePlus Nord CE 2 5G,17-Feb-22,4.8,128,Excellent,8865,29600,sell
OnePlus,OnePlus Nord CE 2 Lite 5G,28-Apr-22,4.6,128,Excellent,8005,24599,sell
OnePlus,OnePlus Nord CE 3 5G,5-Jul-23,3.4,128,Excellent,13630,24299,sell
OnePlus,OnePlus Nord CE 3 5G,5-Jul-23,3.4,256,Excellent,14230,26199,sell
OnePlus,OnePlus Nord CE 3 Lite 5G,4-Apr-23,3.7,128,Excellent,11740,19999,sell
OnePlus,OnePlus Nord CE 3 Lite 5G,4-Apr-23,3.7,256,Excellent,12560,20999,sell
OnePlus,OnePlus Nord CE 5,8-Jul-25,1.4,128,Excellent,17960,28399,sell
OnePlus,OnePlus Nord CE 5,8-Jul-25,1.4,256,Excellent,18955,31699,sell
OnePlus,OnePlus Nord CE 5G,11-Jun-21,5.5,128,Excellent,14430,25999,sell
OnePlus,OnePlus Nord CE 5G,11-Jun-21,5.5,256,Excellent,17130,27900,sell
OnePlus,OnePlus Nord CE 6 5G,7-May-26,0.6,128,Excellent,21610,32099,sell
OnePlus,OnePlus Nord CE 6 5G,7-May-26,0.6,256,Excellent,21850,34999,sell
OnePlus,OnePlus Nord CE 6 Lite 5G,7-May-26,0.6,128,Excellent,15955,26299,sell
OnePlus,OnePlus Nord CE 6 Lite 5G,7-May-26,0.6,256,Excellent,18150,29299,sell
OnePlus,OnePlus Nord CE4 Lite 5G,24-Jun-24,2.4,128,Excellent,13100,21599,sell
OnePlus,OnePlus Nord CE4 Lite 5G,24-Jun-24,2.4,256,Excellent,13780,26999,sell
OnePlus,Oneplus 15R,17-Dec-25,1.0,256,Excellent,35150,47099,sell
OnePlus,Oneplus 15R,17-Dec-25,1.0,512,Excellent,36580,51599,sell
OnePlus,Oneplus 7T PRO,5-Oct-19,7.2,256,Excellent,28225,61499,sell
OnePlus,Oneplus Nord CE4 5G,1-Apr-24,2.7,128,Excellent,14410,33999,sell
OnePlus,Oneplus Nord CE4 5G,1-Apr-24,2.7,256,Excellent,15960,35999,sell
Oppo,OPPO A12,20-Apr-20,6.6,32,Excellent,4790,10000,sell
Oppo,OPPO A12,20-Apr-20,6.6,64,Excellent,5800,12600,sell
Oppo,OPPO A15,15-Oct-20,6.1,32,Excellent,5910,10500,sell
Oppo,OPPO A15s,18-Dec-20,6.0,64,Excellent,7530,12500,sell
Oppo,OPPO A15s,18-Dec-20,6.0,128,Excellent,7770,14200,sell
Oppo,OPPO A16K,12-Jan-22,4.9,32,Excellent,2700,11000,sell
Oppo,OPPO A16K,12-Jan-22,4.9,64,Excellent,3350,11800,sell
Oppo,OPPO A16e,17-Mar-22,4.7,32,Excellent,3020,11300,sell
Oppo,OPPO A16e,17-Mar-22,4.7,64,Excellent,3850,12800,sell
Oppo,OPPO A3 Pro 5G,21-Jun-24,2.5,128,Excellent,11780,20699,sell
Oppo,OPPO A3 Pro 5G,21-Jun-24,2.5,256,Excellent,12700,25699,sell
Oppo,OPPO A31,13-Feb-20,6.8,64,Excellent,6190,12600,sell
Oppo,OPPO A31,13-Feb-20,6.8,128,Excellent,7130,14500,sell
Oppo,OPPO A3x,30-Sep-24,2.2,64,Excellent,4660,14899,sell
Oppo,OPPO A3x,30-Sep-24,2.2,128,Excellent,5120,16099,sell
Oppo,OPPO A3x 5G,1-Aug-24,2.3,64,Excellent,8180,13799,sell
Oppo,OPPO A3x 5G,1-Aug-24,2.3,128,Excellent,8940,14999,sell
Oppo,OPPO A5 2020,21-Sep-19,7.2,64,Excellent,7355,13200,sell
Oppo,OPPO A5 2020,21-Sep-19,7.2,128,Excellent,8530,16900,sell
Oppo,OPPO A5 5G,20-Jun-25,1.5,128,Excellent,10240,18599,sell
Oppo,OPPO A5 Pro 5G,24-Apr-25,1.6,128,Excellent,12540,20599,sell
Oppo,OPPO A5 Pro 5G,24-Apr-25,1.6,256,Excellent,12870,22799,sell
Oppo,OPPO A52,20-Apr-20,6.6,128,Excellent,9410,19800,sell
Oppo,OPPO A53,20-Aug-20,6.3,64,Excellent,6800,13300,sell
Oppo,OPPO A53,20-Aug-20,6.3,128,Excellent,7900,15200,sell
Oppo,OPPO A53s 5G,2-May-21,5.6,128,Excellent,8645,27199,sell
Oppo,OPPO A54,19-Apr-21,5.6,64,Excellent,8130,14300,sell
Oppo,OPPO A54,19-Apr-21,5.6,128,Excellent,9190,15900,sell
Oppo,OPPO A55,1-Oct-21,5.2,64,Excellent,9450,15200,sell
Oppo,OPPO A55,1-Oct-21,5.2,128,Excellent,4890,17500,sell
Oppo,OPPO A59 5G,22-Dec-23,2.9,128,Excellent,9395,15999,sell
Oppo,OPPO A5X,4-Aug-25,1.3,64,Excellent,5800,12799,sell
Oppo,OPPO A5X,4-Aug-25,1.3,128,Excellent,6130,13699,sell
Oppo,OPPO A5s,22-Apr-19,7.6,32,Excellent,5510,9900,sell
Oppo,OPPO A5s,22-Apr-19,7.6,64,Excellent,6300,10900,sell
Oppo,OPPO A5x 5G,23-May-25,1.5,64,Excellent,7080,12799,sell
Oppo,OPPO A5x 5G,23-May-25,1.5,128,Excellent,8930,15399,sell
Oppo,OPPO A6 5G,20-Jan-26,0.9,128,Excellent,14725,23799,sell
Oppo,OPPO A6 5G,20-Jan-26,0.9,256,Excellent,16150,27999,sell
Oppo,OPPO A6 Pro 5G,5-Jan-26,0.9,128,Excellent,16150,26999,sell
Oppo,OPPO A6 Pro 5G,5-Jan-26,0.9,256,Excellent,17100,28999,sell
Oppo,OPPO A6c,26-May-26,0.5,64,Excellent,9410,22799,sell
Oppo,OPPO A6c,26-May-26,0.5,128,Excellent,10360,24199,sell
Oppo,OPPO A6s 5G,18-Mar-26,0.7,128,Excellent,13445,29999,sell
Oppo,OPPO A6x 5G,2-Dec-25,1.0,64,Excellent,9070,34999,sell
Oppo,OPPO A6x 5G,2-Dec-25,1.0,128,Excellent,9985,43999,sell
Oppo,OPPO A77 2022,3-Aug-22,4.3,64,Excellent,2910,19299,sell
Oppo,OPPO A77 2022,3-Aug-22,4.3,128,Excellent,3900,15998,sell
Oppo,OPPO A9 2020,10-Sep-19,7.2,128,Excellent,9160,15900,sell
Oppo,OPPO F11,5-Mar-19,7.7,128,Excellent,8515,14200,sell
Oppo,OPPO F11 Pro,5-Mar-19,7.7,64,Excellent,8970,15000,sell
Oppo,OPPO F11 Pro,5-Mar-19,7.7,128,Excellent,9370,16200,sell
Oppo,OPPO F15,16-Jan-20,6.9,128,Excellent,9585,15800,sell
Oppo,OPPO F17,2-Sep-20,6.3,128,Excellent,10965,19500,sell
Oppo,OPPO F25 Pro 5G,29-Feb-24,2.8,128,Excellent,13280,29999,sell
Oppo,OPPO F25 Pro 5G,29-Feb-24,2.8,256,Excellent,13730,34999,sell
Oppo,OPPO F27 5G,20-Aug-24,2.3,128,Excellent,13220,29999,sell
Oppo,OPPO F27 5G,20-Aug-24,2.3,256,Excellent,14430,29599,sell
Oppo,OPPO F27 Pro Plus 5G,13-Jun-24,2.5,128,Excellent,14710,28999,sell
Oppo,OPPO F27 Pro Plus 5G,13-Jun-24,2.5,256,Excellent,15500,30999,sell
Oppo,OPPO F29 5G,20-Mar-25,1.7,128,Excellent,15110,28499,sell
Oppo,OPPO F29 5G,20-Mar-25,1.7,256,Excellent,17000,30899,sell
Oppo,OPPO F29 Pro 5G,20-Mar-25,1.7,128,Excellent,15770,33299,sell
Oppo,OPPO F29 Pro 5G,20-Mar-25,1.7,256,Excellent,17245,37999,sell
Oppo,OPPO F31 5G,15-Sep-25,1.2,128,Excellent,16440,27999,sell
Oppo,OPPO F31 5G,15-Sep-25,1.2,256,Excellent,17390,29999,sell
Oppo,OPPO F31 Pro 5G,15-Sep-25,1.2,128,Excellent,18530,31999,sell
Oppo,OPPO F31 Pro 5G,15-Sep-25,1.2,256,Excellent,20285,42599,sell
Oppo,OPPO F31 Pro Plus 5G,15-Sep-25,1.2,256,Excellent,21855,39999,sell
Oppo,OPPO F33 5G,15-Apr-26,0.6,128,Excellent,21380,33599,sell
Oppo,OPPO F33 5G,15-Apr-26,0.6,256,Excellent,24230,36499,sell
Oppo,OPPO F33 Pro 5G,15-Apr-26,0.6,128,Excellent,21470,55999,sell
Oppo,OPPO F33 Pro 5G,15-Apr-26,0.6,256,Excellent,23030,58999,sell
Oppo,OPPO Find X8 5G,21-Nov-24,2.0,256,Excellent,30720,89799,sell
Oppo,OPPO Find X8 5G,21-Nov-24,2.0,512,Excellent,33670,102599,sell
Oppo,OPPO Find X9 5G,16-Oct-25,1.1,256,Excellent,39710,79999,sell
Oppo,OPPO Find X9 5G,16-Oct-25,1.1,512,Excellent,44180,84999,sell
Oppo,OPPO Find X9s,21-May-26,0.5,256,Excellent,37810,75299,sell
Oppo,OPPO Find X9s,21-May-26,0.5,512,Excellent,40280,84799,sell
Oppo,OPPO K10,23-Mar-22,4.7,128,Excellent,5050,19300,sell
Oppo,OPPO K10 5G,8-Jun-22,4.5,128,Excellent,6550,20600,sell
Oppo,OPPO K12x 5G,29-Jul-24,2.3,128,Excellent,8470,16799,sell
Oppo,OPPO K12x 5G,29-Jul-24,2.3,256,Excellent,8750,20599,sell
Oppo,OPPO K13 5G,21-Apr-25,1.6,128,Excellent,12590,19799,sell
Oppo,OPPO K13 5G,21-Apr-25,1.6,256,Excellent,13300,20199,sell
Oppo,OPPO K13 Turbo 5G,11-Aug-25,1.3,256,Excellent,16150,35999,sell
Oppo,OPPO K13 Turbo Pro 5G,11-Aug-25,1.3,256,Excellent,19720,44999,sell
Oppo,OPPO K13x 5G,23-Jun-25,1.4,128,Excellent,8790,16999,sell
Oppo,OPPO K14 5G,17-Mar-26,0.7,128,Excellent,12350,25999,sell
Oppo,OPPO K14 5G,17-Mar-26,0.7,256,Excellent,13895,29999,sell
Oppo,OPPO K14x 5G,10-Feb-26,0.8,64,Excellent,9980,14299,sell
Oppo,OPPO K14x 5G,10-Feb-26,0.8,128,Excellent,11565,18299,sell
Oppo,OPPO Reno 10x Zoom,5-Apr-19,7.7,128,Excellent,15840,28000,sell
Oppo,OPPO Reno 10x Zoom,5-Apr-19,7.7,256,Excellent,18160,31000,sell
Oppo,OPPO Reno 15c 5G,8-Jan-26,0.9,256,Excellent,21255,54999,sell
Oppo,OPPO Reno11 5G,12-Jan-24,2.9,128,Excellent,14830,32099,sell
Oppo,OPPO Reno11 5G,12-Jan-24,2.9,256,Excellent,17120,36399,sell
Oppo,OPPO Reno12 Pro 5G,12-Jul-24,2.4,256,Excellent,20480,43099,sell
Oppo,OPPO Reno12 Pro 5G,12-Jul-24,2.4,512,Excellent,20950,52699,sell
Oppo,OPPO Reno13 5G,9-Jan-25,1.9,128,Excellent,18910,41999,sell
Oppo,OPPO Reno13 5G,9-Jan-25,1.9,256,Excellent,19190,43999,sell
Oppo,OPPO Reno13 5G,9-Jan-25,1.9,512,Excellent,19480,39499,sell
Oppo,OPPO Reno13 Pro 5G,9-Jan-25,1.9,256,Excellent,21570,64199,sell
Oppo,OPPO Reno13 Pro 5G,9-Jan-25,1.9,512,Excellent,23990,70699,sell
Oppo,OPPO Reno14 5G,3-Jul-25,1.4,256,Excellent,22995,44899,sell
Oppo,OPPO Reno14 5G,3-Jul-25,1.4,512,Excellent,25840,46899,sell
Oppo,OPPO Reno14 Pro 5G,3-Jul-25,1.4,256,Excellent,27550,56699,sell
Oppo,OPPO Reno14 Pro 5G,3-Jul-25,1.4,512,Excellent,31250,59499,sell
Oppo,OPPO Reno15 5G,8-Jan-26,0.9,256,Excellent,28265,54999,sell
Oppo,OPPO Reno15 5G,8-Jan-26,0.9,512,Excellent,30880,52099,sell
Oppo,OPPO Reno15 Pro 5G,8-Jan-26,0.9,256,Excellent,39140,74999,sell
Oppo,OPPO Reno15 Pro 5G,8-Jan-26,0.9,512,Excellent,40090,79999,sell
Oppo,OPPO Reno15 Pro Mini 5G,13-Jan-25,1.9,256,Excellent,32820,64999,sell
Oppo,OPPO Reno15 Pro Mini 5G,13-Jan-25,1.9,512,Excellent,35760,61099,sell
Oppo,OPPO Reno16 5G,2-Jul-26,0.4,256,Excellent,37100,96899,sell
Oppo,OPPO Reno16c 5G,2-Jul-26,0.4,128,Excellent,27270,56099,sell
Oppo,OPPO Reno16c 5G,2-Jul-26,0.4,256,Excellent,29645,84899,sell
Oppo,OPPO Reno2 F,5-Aug-19,7.3,128,Excellent,11910,20300,sell
Oppo,OPPO Reno2 F,5-Aug-19,7.3,256,Excellent,10900,19600,sell
Oppo,OPPO Reno3 Pro,6-Mar-20,6.7,128,Excellent,13370,21800,sell
Oppo,OPPO Reno3 Pro,6-Mar-20,6.7,256,Excellent,15110,27900,sell
Oppo,Oppo A18,5-Oct-23,3.2,64,Excellent,4520,10399,sell
Oppo,Oppo A18,5-Oct-23,3.2,128,Excellent,4840,13999,sell
Oppo,Oppo F19 Pro,08-Mar-20,6.7,128,Excellent,12480,20500,sell
Oppo,Oppo F19 Pro,08-Mar-20,6.7,256,Excellent,13170,24200,sell
Realme,Realme 10,9-Jan-23,3.9,64,Excellent,4910,17299,sell
Realme,Realme 10,9-Jan-23,3.9,128,Excellent,5250,16250,sell
Realme,Realme 10 Pro 5G,8-Dec-22,4.0,128,Excellent,8455,30899,sell
Realme,Realme 10 Pro Plus 5G,8-Dec-22,4.0,128,Excellent,9865,38899,sell
Realme,Realme 10 Pro Plus 5G,8-Dec-22,4.0,256,Excellent,10250,34999,sell
Realme,Realme 11 5G,23-Aug-23,3.3,128,Excellent,9110,17499,sell
Realme,Realme 11 5G,23-Aug-23,3.3,256,Excellent,10410,19599,sell
Realme,Realme 11 Pro 5G,8-Jun-23,3.5,128,Excellent,13970,25599,sell
Realme,Realme 11 Pro 5G,8-Jun-23,3.5,256,Excellent,14940,29599,sell
Realme,Realme 11 Pro Plus 5G,8-Jun-23,3.5,256,Excellent,15575,31599,sell
Realme,Realme 11x 5G,23-Aug-23,3.3,128,Excellent,9130,15599,sell
Realme,Realme 12 5G,6-Mar-24,2.7,128,Excellent,9910,22899,sell
Realme,Realme 12 Plus 5G,6-Mar-24,2.7,128,Excellent,10470,27999,sell
Realme,Realme 12 Plus 5G,6-Mar-24,2.7,256,Excellent,11860,36999,sell
Realme,Realme 12 Pro 5G,29-Jan-24,2.8,128,Excellent,13430,30999,sell
Realme,Realme 12 Pro 5G,29-Jan-24,2.8,256,Excellent,14475,35899,sell
Realme,Realme 12 Pro Plus 5G,29-Jan-24,2.8,128,Excellent,14090,33999,sell
Realme,Realme 12 Pro Plus 5G,29-Jan-24,2.8,256,Excellent,15500,38699,sell
Realme,Realme 12x 5G,2-Apr-24,2.7,128,Excellent,10050,16699,sell
Realme,Realme 13 5G,29-Aug-24,2.3,128,Excellent,10890,19399,sell
Realme,Realme 13 5G,29-Aug-24,2.3,256,Excellent,11360,21199,sell
Realme,Realme 13 Plus 5G,29-Aug-24,2.3,128,Excellent,10820,28699,sell
Realme,Realme 13 Plus 5G,29-Aug-24,2.3,256,Excellent,11740,38699,sell
Realme,Realme 13 Pro 5G,30-Jul-24,2.3,128,Excellent,14290,34699,sell
Realme,Realme 13 Pro 5G,30-Jul-24,2.3,256,Excellent,15690,38699,sell
Realme,Realme 13 Pro 5G,30-Jul-24,2.3,512,Excellent,16460,41099,sell
Realme,Realme 13 Pro Plus 5G,30-Jul-24,2.3,256,Excellent,16065,42599,sell
Realme,Realme 13 Pro Plus 5G,30-Jul-24,2.3,512,Excellent,16760,37299,sell
Realme,Realme 14 Pro 5G,16-Jan-25,1.9,128,Excellent,16030,32199,sell
Realme,Realme 14 Pro 5G,16-Jan-25,1.9,256,Excellent,16630,34699,sell
Realme,Realme 14 Pro Lite 5G,3-Mar-25,1.8,128,Excellent,12620,26199,sell
Realme,Realme 14 Pro Lite 5G,3-Mar-25,1.8,256,Excellent,13860,28499,sell
Realme,Realme 14 Pro Plus 5G,16-Jan-25,1.9,128,Excellent,17270,38499,sell
Realme,Realme 14 Pro Plus 5G,16-Jan-25,1.9,256,Excellent,19045,41099,sell
Realme,Realme 14 Pro Plus 5G,16-Jan-25,1.9,512,Excellent,20150,41699,sell
Realme,Realme 14T 5G,25-Apr-25,1.6,128,Excellent,11230,17999,sell
Realme,Realme 14T 5G,25-Apr-25,1.6,256,Excellent,12280,22999,sell
Realme,Realme 14x 5G,18-Dec-24,2.0,128,Excellent,9980,20599,sell
Realme,Realme 15 5G,24-Jul-25,1.4,256,Excellent,18335,34299,sell
Realme,Realme 15 Pro 5G,24-Jul-25,1.4,128,Excellent,18050,35999,sell
Realme,Realme 15 Pro 5G,24-Jul-25,1.4,256,Excellent,19195,39999,sell
Realme,Realme 15 Pro 5G,24-Jul-25,1.4,512,Excellent,21470,42999,sell
Realme,Realme 15T 5G,2-Sep-25,1.3,128,Excellent,13870,31999,sell
Realme,Realme 15T 5G,2-Sep-25,1.3,256,Excellent,16155,35999,sell
Realme,Realme 15X 5G,1-Oct-25,1.2,128,Excellent,11880,30999,sell
Realme,Realme 15X 5G,1-Oct-25,1.2,256,Excellent,13040,33999,sell
Realme,Realme 16 5G,2-Apr-26,0.7,128,Excellent,21380,41999,sell
Realme,Realme 16 5G,2-Apr-26,0.7,256,Excellent,23660,49999,sell
Realme,Realme 16 Pro 5G,6-Jan-26,0.9,128,Excellent,23280,54599,sell
Realme,Realme 16 Pro 5G,6-Jan-26,0.9,256,Excellent,25415,45899,sell
Realme,Realme 16 Pro Plus 5G,6-Jan-26,0.9,128,Excellent,27080,42499,sell
Realme,Realme 16 Pro Plus 5G,6-Jan-26,0.9,256,Excellent,29215,47699,sell
Realme,Realme 16T 5G,22-May-26,0.5,128,Excellent,19100,55999,sell
Realme,Realme 16T 5G,22-May-26,0.5,256,Excellent,21380,49549,sell
Realme,Realme 16x 5G,12-Aug-26,0.3,128,Excellent,16770,39199,sell
Realme,Realme 16x 5G,12-Aug-26,0.3,256,Excellent,19290,38749,sell
Realme,Realme 3,5-Mar-19,7.7,32,Excellent,6140,9300,sell
Realme,Realme 3,5-Mar-19,7.7,64,Excellent,6775,11900,sell
Realme,Realme 3 Pro,5-Apr-19,7.7,64,Excellent,7510,13799,sell
Realme,Realme 3 Pro,5-Apr-19,7.7,128,Excellent,7990,14800,sell
Realme,Realme 3i,23-Jul-19,7.4,32,Excellent,5600,9600,sell
Realme,Realme 3i,23-Jul-19,7.4,64,Excellent,6320,10500,sell
Realme,Realme 5,5-Aug-19,7.3,32,Excellent,6430,10600,sell
Realme,Realme 5,5-Aug-19,7.3,64,Excellent,7100,11900,sell
Realme,Realme 5,5-Aug-19,7.3,128,Excellent,7580,13000,sell
Realme,Realme 5 Pro,5-Aug-19,7.3,64,Excellent,8340,13000,sell
Realme,Realme 5 Pro,5-Aug-19,7.3,128,Excellent,9470,14200,sell
Realme,Realme 5i,5-Dec-19,7.0,64,Excellent,6900,12799,sell
Realme,Realme 5i,5-Dec-19,7.0,128,Excellent,7230,11500,sell
Realme,Realme 5s,20-Nov-19,7.0,64,Excellent,7710,12500,sell
Realme,Realme 5s,20-Nov-19,7.0,128,Excellent,7970,13800,sell
Realme,Realme 6,5-Mar-20,6.7,64,Excellent,8635,14600,sell
Realme,Realme 6,5-Mar-20,6.7,128,Excellent,9345,15899,sell
Realme,Realme 6 Pro,5-Mar-20,6.7,64,Excellent,8880,16500,sell
Realme,Realme 6 Pro,5-Mar-20,6.7,128,Excellent,10225,18600,sell
Realme,Realme 6i,24-Jul-20,6.4,64,Excellent,7390,14300,sell
Realme,Realme 7,3-Sep-20,6.2,64,Excellent,8100,14399,sell
Realme,Realme 7,3-Sep-20,6.2,128,Excellent,9510,16499,sell
Realme,Realme 7 Pro,3-Sep-20,6.2,128,Excellent,11525,17900,sell
Realme,Realme 7i,17-Sep-20,6.2,64,Excellent,8450,13300,sell
Realme,Realme 7i,17-Sep-20,6.2,128,Excellent,8940,14800,sell
Realme,Realme 8,24-Mar-21,5.7,128,Excellent,9300,18899,sell
Realme,Realme 8 5G,28-Apr-21,5.6,64,Excellent,8880,17999,sell
Realme,Realme 8 5G,28-Apr-21,5.6,128,Excellent,9910,20900,sell
Realme,Realme 8 Pro,24-Mar-21,5.7,128,Excellent,11810,20900,sell
Realme,Realme 8i,11-Sep-21,5.2,64,Excellent,7420,15600,sell
Realme,Realme 8i,11-Sep-21,5.2,128,Excellent,8340,18500,sell
Realme,Realme 8s 5G,13-Sep-21,5.2,128,Excellent,11495,21800,sell
Realme,Realme 9,7-Apr-22,4.7,128,Excellent,5925,18899,sell
Realme,Realme 9 5G,10-Mar-22,4.7,64,Excellent,6390,18000,sell
Realme,Realme 9 5G,10-Mar-22,4.7,128,Excellent,7400,20600,sell
Realme,Realme 9 Pro 5G,16-Feb-22,4.8,128,Excellent,7950,22300,sell
Realme,Realme 9 Pro Plus 5G,16-Feb-22,4.8,128,Excellent,8235,30200,sell
Realme,Realme 9 Pro Plus 5G,16-Feb-22,4.8,256,Excellent,8730,33200,sell
Realme,Realme 9i,18-Jan-22,4.9,64,Excellent,4430,13300,sell
Realme,Realme 9i,18-Jan-22,4.9,128,Excellent,4825,16399,sell
Realme,Realme 9i 5G,18-Aug-22,4.3,64,Excellent,5030,15099,sell
Realme,Realme 9i 5G,18-Aug-22,4.3,128,Excellent,5830,16599,sell
Realme,Realme C1 2019,5-Jan-19,7.9,32,Excellent,5310,9900,sell
Realme,Realme C11 2021,22-Jun-21,5.4,32,Excellent,4170,9599,sell
Realme,Realme C11 2021,22-Jun-21,5.4,64,Excellent,5230,10000,sell
Realme,Realme C12,14-Aug-20,6.3,32,Excellent,5290,10999,sell
Realme,Realme C12,14-Aug-20,6.3,64,Excellent,6260,16499,sell
Realme,Realme C15,28-Jul-20,6.3,32,Excellent,4880,11300,sell
Realme,Realme C15,28-Jul-20,6.3,64,Excellent,6255,12300,sell
Realme,Realme C15 Qualcomm Edition,29-Oct-20,6.1,32,Excellent,5810,11900,sell
Realme,Realme C15 Qualcomm Edition,29-Oct-20,6.1,64,Excellent,6340,12800,sell
Realme,Realme C2,5-Apr-19,7.7,16,Excellent,4790,7999,sell
Realme,Realme C2,5-Apr-19,7.7,32,Excellent,5085,9699,sell
Realme,Realme C21,8-Apr-21,5.7,32,Excellent,5160,10600,sell
Realme,Realme C21,8-Apr-21,5.7,64,Excellent,5730,12200,sell
Realme,Realme C21Y,23-Aug-21,5.3,32,Excellent,4800,10600,sell
Realme,Realme C21Y,23-Aug-21,5.3,64,Excellent,5430,12300,sell
Realme,Realme C25,8-Apr-21,5.7,64,Excellent,5960,12799,sell
Realme,Realme C25,8-Apr-21,5.7,128,Excellent,6360,13799,sell
Realme,Realme C25Y,16-Sep-21,5.2,64,Excellent,6370,11800,sell
Realme,Realme C25Y,16-Sep-21,5.2,128,Excellent,6410,12500,sell
Realme,Realme C25s,8-Jun-21,5.5,64,Excellent,5750,12900,sell
Realme,Realme C25s,8-Jun-21,5.5,128,Excellent,6420,13800,sell
Realme,Realme C3,5-Feb-20,6.8,32,Excellent,6040,10000,sell
Realme,Realme C3,5-Feb-20,6.8,64,Excellent,6820,11900,sell
Realme,Realme C30,20-Jun-22,4.5,32,Excellent,2945,8499,sell
Realme,Realme C30s,14-Sep-22,4.2,32,Excellent,3010,8899,sell
Realme,Realme C30s,14-Sep-22,4.2,64,Excellent,3350,10299,sell
Realme,Realme C31,31-Mar-22,4.7,32,Excellent,2650,10600,sell
Realme,Realme C31,31-Mar-22,4.7,64,Excellent,3300,11300,sell
Realme,Realme C33,6-Sep-22,4.2,32,Excellent,3120,14499,sell
Realme,Realme C33,6-Sep-22,4.2,64,Excellent,4230,15499,sell
Realme,Realme C33 2023,14-Mar-23,3.7,64,Excellent,4230,9899,sell
Realme,Realme C33 2023,14-Mar-23,3.7,128,Excellent,5030,10599,sell
Realme,Realme C35,7-Mar-22,4.7,64,Excellent,3920,13900,sell
Realme,Realme C35,7-Mar-22,4.7,128,Excellent,4670,16500,sell
Realme,Realme C51,4-Sep-23,3.2,64,Excellent,4790,9299,sell
Realme,Realme C51,4-Sep-23,3.2,128,Excellent,5210,10099,sell
Realme,Realme C53,19-Jul-23,3.4,64,Excellent,5160,12699,sell
Realme,Realme C53,19-Jul-23,3.4,128,Excellent,5465,14899,sell
Realme,Realme C55,21-Mar-23,3.7,64,Excellent,6220,15399,sell
Realme,Realme C55,21-Mar-23,3.7,128,Excellent,7140,18699,sell
Realme,Realme C61,28-Jun-24,2.4,64,Excellent,3980,8999,sell
Realme,Realme C61,28-Jun-24,2.4,128,Excellent,4475,9999,sell
Realme,Realme C63,1-Jul-24,2.4,64,Excellent,4700,12199,sell
Realme,Realme C63,1-Jul-24,2.4,128,Excellent,5260,12899,sell
Realme,Realme C63 5G,12-Aug-24,2.3,128,Excellent,6610,17899,sell
Realme,Realme C65 5G,26-Apr-24,2.6,64,Excellent,4300,14099,sell
Realme,Realme C65 5G,26-Apr-24,2.6,128,Excellent,5780,17999,sell
Realme,Realme C67 5G,14-Dec-23,3.0,128,Excellent,7355,17399,sell
Realme,Realme C73 5G,2-Jun-25,1.5,64,Excellent,7490,11899,sell
Realme,Realme C73 5G,2-Jun-25,1.5,128,Excellent,8250,13199,sell
Realme,Realme C75 5G,2-May-25,1.6,128,Excellent,8660,15699,sell
Realme,Realme C83 5G,7-Mar-26,0.7,64,Excellent,9410,19999,sell
Realme,Realme C83 5G,7-Mar-26,0.7,128,Excellent,10700,23999,sell
Realme,Realme C85 5G,28-Nov-25,1.0,128,Excellent,10830,18599,sell
Realme,Realme GT 2,22-Apr-22,4.6,128,Excellent,9080,37800,sell
Realme,Realme GT 2,22-Apr-22,4.6,256,Excellent,9330,44000,sell
Realme,Realme GT 2 Pro,7-Apr-22,4.7,128,Excellent,9190,53900,sell
Realme,Realme GT 2 Pro,7-Apr-22,4.7,256,Excellent,9700,61800,sell
Realme,Realme GT 5G,25-Aug-21,5.3,128,Excellent,22200,42900,sell
Realme,Realme GT 5G,25-Aug-21,5.3,256,Excellent,25470,47300,sell
Realme,Realme GT 6,20-Jun-24,2.5,256,Excellent,16135,43699,sell
Realme,Realme GT 6,20-Jun-24,2.5,512,Excellent,19430,48799,sell
Realme,Realme GT 6T 5G,22-May-24,2.5,128,Excellent,14060,33999,sell
Realme,Realme GT 6T 5G,22-May-24,2.5,256,Excellent,15455,37999,sell
Realme,Realme GT 6T 5G,22-May-24,2.5,512,Excellent,17360,41999,sell
Realme,Realme GT 7,27-May-25,1.5,256,Excellent,22665,48999,sell
Realme,Realme GT 7,27-May-25,1.5,512,Excellent,26610,52999,sell
Realme,Realme GT 7 Pro 5G,26-Nov-24,2.0,256,Excellent,27930,49999,sell
Realme,Realme GT 7 Pro 5G,26-Nov-24,2.0,512,Excellent,32860,56299,sell
Realme,Realme GT 7T,27-May-25,1.5,256,Excellent,19185,39899,sell
Realme,Realme GT 7T,27-May-25,1.5,512,Excellent,22160,42399,sell
Realme,Realme GT 8 Pro,20-Nov-25,1.0,256,Excellent,37610,70699,sell
Realme,Realme GT 8 Pro,20-Nov-25,1.0,512,Excellent,40060,76599,sell
Realme,Realme GT Master Edition,26-Aug-21,5.3,128,Excellent,13020,29800,sell
Realme,Realme GT Master Edition,26-Aug-21,5.3,256,Excellent,14610,31900,sell
Realme,Realme GT NEO 2,14-Oct-21,5.1,128,Excellent,19960,36000,sell
Realme,Realme GT NEO 2,14-Oct-21,5.1,256,Excellent,21860,37900,sell
Realme,Realme GT NEO 3T,16-Sep-22,4.2,128,Excellent,8360,44399,sell
Realme,Realme GT NEO 3T,16-Sep-22,4.2,256,Excellent,8890,36999,sell
Realme,Realme GT Neo 3,29-Apr-22,4.6,128,Excellent,9080,41000,sell
Realme,Realme GT Neo 3,29-Apr-22,4.6,256,Excellent,9320,43200,sell
Realme,Realme Narzo 100 Lite 5G,14-Apr-26,0.6,64,Excellent,8920,14099,sell
Realme,Realme Narzo 100 Lite 5G,14-Apr-26,0.6,128,Excellent,10220,15199,sell
Realme,Realme Narzo 10A,11-May-20,6.6,32,Excellent,5270,11800,sell
Realme,Realme Narzo 10A,11-May-20,6.6,64,Excellent,6080,12900,sell
Realme,Realme Narzo 20,21-Sep-20,6.2,64,Excellent,6550,12300,sell
Realme,Realme Narzo 20,21-Sep-20,6.2,128,Excellent,7200,13200,sell
Realme,Realme Narzo 20 Pro,21-Sep-20,6.2,64,Excellent,9050,13900,sell
Realme,Realme Narzo 20 Pro,21-Sep-20,6.2,128,Excellent,10220,16300,sell
Realme,Realme Narzo 20A,21-Sep-20,6.2,32,Excellent,5300,11000,sell
Realme,Realme Narzo 20A,21-Sep-20,6.2,64,Excellent,6160,11300,sell
Realme,Realme Narzo 30,29-Jun-21,5.4,64,Excellent,7850,15800,sell
Realme,Realme Narzo 30,29-Jun-21,5.4,128,Excellent,8490,16600,sell
Realme,Realme Narzo 30 5G,30-Jun-21,5.4,64,Excellent,8580,17600,sell
Realme,Realme Narzo 30 5G,30-Jun-21,5.4,128,Excellent,9060,19000,sell
Realme,Realme Narzo 30 Pro 5G,24-Feb-21,5.8,64,Excellent,10230,18200,sell
Realme,Realme Narzo 30 Pro 5G,24-Feb-21,5.8,128,Excellent,11970,21200,sell
Realme,Realme Narzo 70 Pro 5G,19-Mar-24,2.7,128,Excellent,10250,20799,sell
Realme,Realme Narzo 70 Pro 5G,19-Mar-24,2.7,256,Excellent,10960,22699,sell
Realme,Realme Narzo 70 Turbo 5G,9-Sep-24,2.2,128,Excellent,9965,21899,sell
Realme,Realme Narzo 70 Turbo 5G,9-Sep-24,2.2,256,Excellent,10520,26999,sell
Realme,Realme Narzo 70x 5G,24-Apr-24,2.6,128,Excellent,6910,17099,sell
Realme,Realme Narzo 80 Lite 4G,23-Jul-25,1.4,64,Excellent,5700,8999,sell
Realme,Realme Narzo 80 Lite 4G,23-Jul-25,1.4,128,Excellent,5990,7999,sell
Realme,Realme Narzo 80 Lite 5G,16-Jun-25,1.5,128,Excellent,7125,14999,sell
Realme,Realme Narzo 80 Pro 5G,9-Apr-25,1.7,128,Excellent,11320,23999,sell
Realme,Realme Narzo 80 Pro 5G,9-Apr-25,1.7,256,Excellent,12085,27999,sell
Realme,Realme Narzo 80x 5G,9-Apr-25,1.7,128,Excellent,8260,17399,sell
Realme,Realme Narzo 90 5G,16-Dec-25,1.0,128,Excellent,11850,21899,sell
Realme,Realme Narzo 90x 5G,16-Dec-25,1.0,128,Excellent,10270,17999,sell
Realme,Realme Narzo N53,18-May-23,3.5,64,Excellent,5320,9599,sell
Realme,Realme Narzo N53,18-May-23,3.5,128,Excellent,5925,11999,sell
Realme,Realme Narzo N55,12-Apr-23,3.6,64,Excellent,5640,14899,sell
Realme,Realme Narzo N55,12-Apr-23,3.6,128,Excellent,6150,13799,sell
Realme,Realme Narzo N61,29-Jul-24,2.3,64,Excellent,3670,9799,sell
Realme,Realme Narzo N61,29-Jul-24,2.3,128,Excellent,4240,10999,sell
Realme,Realme Narzo N63,4-Jun-24,2.5,64,Excellent,4030,9399,sell
Realme,Realme Narzo N63,4-Jun-24,2.5,128,Excellent,4510,11699,sell
Realme,Realme Narzo N65 5G,27-May-24,2.5,128,Excellent,6140,14299,sell
Realme,Realme Narzo Power 5G,5-Mar-26,0.7,128,Excellent,17200,27399,sell
Realme,Realme Narzo Power 5G,5-Mar-26,0.7,256,Excellent,18240,32899,sell
Realme,Realme P1 5G,15-Apr-24,2.6,128,Excellent,9490,20599,sell
Realme,Realme P1 5G,15-Apr-24,2.6,256,Excellent,9900,20599,sell
Realme,Realme P1 Pro 5G,15-Apr-24,2.6,128,Excellent,9030,18999,sell
Realme,Realme P1 Pro 5G,15-Apr-24,2.6,256,Excellent,9820,23099,sell
Realme,Realme P1 Speed 5G,15-Oct-24,2.1,128,Excellent,7800,20999,sell
Realme,Realme P1 Speed 5G,15-Oct-24,2.1,256,Excellent,8940,26999,sell
Realme,Realme P2 Pro 5G,13-Sep-24,2.2,128,Excellent,9500,29299,sell
Realme,Realme P2 Pro 5G,13-Sep-24,2.2,256,Excellent,10430,26249,sell
Realme,Realme P2 Pro 5G,13-Sep-24,2.2,512,Excellent,11990,24499,sell
Realme,Realme P3 5G,19-Mar-25,1.7,128,Excellent,10585,21399,sell
Realme,Realme P3 5G,19-Mar-25,1.7,256,Excellent,11700,23799,sell
Realme,Realme P3 Lite 5G,13-Sep-25,1.2,128,Excellent,6955,12999,sell
Realme,Realme P3 Pro 5G,18-Feb-25,1.8,128,Excellent,12350,28499,sell
Realme,Realme P3 Pro 5G,18-Feb-25,1.8,256,Excellent,13430,32999,sell
Realme,Realme P3 Ultra 5G,19-Mar-25,1.7,128,Excellent,13720,32199,sell
Realme,Realme P3 Ultra 5G,19-Mar-25,1.7,256,Excellent,15135,33999,sell
Realme,Realme P3X 5G,18-Feb-25,1.8,128,Excellent,8730,17899,sell
Realme,Realme P4 5G,20-Aug-25,1.3,128,Excellent,13175,21999,sell
Realme,Realme P4 5G,20-Aug-25,1.3,256,Excellent,13920,27624,sell
Realme,Realme P4 Lite,20-Feb-26,0.8,64,Excellent,7300,12499,sell
Realme,Realme P4 Lite,20-Feb-26,0.8,128,Excellent,8490,14399,sell
Realme,Realme P4 Lite 5G,19-Mar-26,0.7,64,Excellent,8920,14299,sell
Realme,Realme P4 Lite 5G,19-Mar-26,0.7,128,Excellent,9890,32999,sell
Realme,Realme P4 Power 5G,29-Jan-26,0.8,128,Excellent,17180,32999,sell
Realme,Realme P4 Power 5G,29-Jan-26,0.8,256,Excellent,19385,37999,sell
Realme,Realme P4 Pro 5G,20-Aug-25,1.3,128,Excellent,15350,27399,sell
Realme,Realme P4 Pro 5G,20-Aug-25,1.3,256,Excellent,16590,30999,sell
Realme,Realme P4R 5G,10-Jun-26,0.5,128,Excellent,13290,28599,sell
Realme,Realme P4R 5G,10-Jun-26,0.5,256,Excellent,15930,29699,sell
Realme,Realme P4s 5G,26-Aug-26,0.3,256,Excellent,24465,46799,sell
Realme,Realme P4x 5G,4-Dec-25,1.0,128,Excellent,10270,18999,sell
Realme,Realme P4x 5G,4-Dec-25,1.0,256,Excellent,10840,20999,sell
Realme,Realme X2,5-Sep-19,7.2,64,Excellent,10020,15000,sell
Realme,Realme X2,5-Sep-19,7.2,128,Excellent,11530,18800,sell
Realme,Realme X2,5-Sep-19,7.2,256,Excellent,12550,24200,sell
Realme,Realme X2 Pro,26-Nov-19,7.0,64,Excellent,15480,20600,sell
Realme,Realme X2 Pro,26-Nov-19,7.0,128,Excellent,17550,21500,sell
Realme,Realme X2 Pro,26-Nov-19,7.0,256,Excellent,18110,25500,sell
Realme,Realme X3,25-Jun-20,6.4,128,Excellent,14115,21000,sell
Realme,Realme X3 SuperZoom,26-May-20,6.5,128,Excellent,13610,24500,sell
Realme,Realme X3 SuperZoom,26-May-20,6.5,256,Excellent,15535,29200,sell
Realme,Realme X7,4-Feb-21,5.8,128,Excellent,12400,21200,sell
Realme,Realme X7 Max 5G,31-May-21,5.5,128,Excellent,15460,26900,sell
Realme,Realme X7 Max 5G,31-May-21,5.5,256,Excellent,16490,30200,sell
Realme,Realme XT,5-Sep-19,7.2,64,Excellent,9805,16000,sell
Realme,Realme XT,5-Sep-19,7.2,128,Excellent,11350,17900,sell
Samsung,Samsung Galaxy A03,25-Feb-22,4.8,32,Excellent,2230,8500,sell
Samsung,Samsung Galaxy A03,25-Feb-22,4.8,64,Excellent,2540,13099,sell
Samsung,Samsung Galaxy A03s,18-Aug-21,5.3,32,Excellent,6860,11500,sell
Samsung,Samsung Galaxy A03s,18-Aug-21,5.3,64,Excellent,7380,12200,sell
Samsung,Samsung Galaxy A04,19-Dec-22,4.0,32,Excellent,2580,11199,sell
Samsung,Samsung Galaxy A04,19-Dec-22,4.0,64,Excellent,3170,11999,sell
Samsung,Samsung Galaxy A04,19-Dec-22,4.0,128,Excellent,3850,14099,sell
Samsung,Samsung Galaxy A04s,3-Oct-22,4.2,64,Excellent,3420,12899,sell
Samsung,Samsung Galaxy A04s,3-Oct-22,4.2,128,Excellent,3560,13999,sell
Samsung,Samsung Galaxy A05,24-Nov-23,3.0,64,Excellent,5340,9499,sell
Samsung,Samsung Galaxy A05,24-Nov-23,3.0,128,Excellent,5670,10999,sell
Samsung,Samsung Galaxy A05s,18-Oct-23,3.1,128,Excellent,5575,13999,sell
Samsung,Samsung Galaxy A06,3-Sep-24,2.2,64,Excellent,4880,11299,sell
Samsung,Samsung Galaxy A06,3-Sep-24,2.2,128,Excellent,5210,14899,sell
Samsung,Samsung Galaxy A06 5G,19-Feb-25,1.8,64,Excellent,5990,11759,sell
Samsung,Samsung Galaxy A06 5G,19-Feb-25,1.8,128,Excellent,7245,14899,sell
Samsung,Samsung Galaxy A07 5G,5-Feb-26,0.8,128,Excellent,10200,21499,sell
Samsung,Samsung Galaxy A10s,28-Aug-19,7.3,32,Excellent,5390,10099,sell
Samsung,Samsung Galaxy A12,16-Feb-21,5.8,64,Excellent,7660,13800,sell
Samsung,Samsung Galaxy A12,16-Feb-21,5.8,128,Excellent,8170,16000,sell
Samsung,Samsung Galaxy A13,25-Mar-22,4.7,64,Excellent,3850,14600,sell
Samsung,Samsung Galaxy A13,25-Mar-22,4.7,128,Excellent,4540,18000,sell
Samsung,Samsung Galaxy A14,22-May-23,3.5,64,Excellent,5680,13399,sell
Samsung,Samsung Galaxy A14,22-May-23,3.5,128,Excellent,6360,17639,sell
Samsung,Samsung Galaxy A14 5G,16-Jan-23,3.9,64,Excellent,7190,18899,sell
Samsung,Samsung Galaxy A14 5G,16-Jan-23,3.9,128,Excellent,8850,24199,sell
Samsung,Samsung Galaxy A15 5G,26-Dec-23,2.9,128,Excellent,9825,22499,sell
Samsung,Samsung Galaxy A15 5G,26-Dec-23,2.9,256,Excellent,10390,23999,sell
Samsung,Samsung Galaxy A16 5G,18-Oct-24,2.1,128,Excellent,10695,21899,sell
Samsung,Samsung Galaxy A16 5G,18-Oct-24,2.1,256,Excellent,11350,20799,sell
Samsung,Samsung Galaxy A17 5G,28-Aug-25,1.3,128,Excellent,12285,23499,sell
Samsung,Samsung Galaxy A17 5G,28-Aug-25,1.3,256,Excellent,13300,33099,sell
Samsung,Samsung Galaxy A20s,24-Sep-19,7.2,32,Excellent,6330,9000,sell
Samsung,Samsung Galaxy A20s,24-Sep-19,7.2,64,Excellent,7020,11300,sell
Samsung,Samsung Galaxy A21s,15-May-20,6.6,64,Excellent,7165,12600,sell
Samsung,Samsung Galaxy A21s,15-May-20,6.6,128,Excellent,7960,17600,sell
Samsung,Samsung Galaxy A22,28-Jun-21,5.4,128,Excellent,10125,15900,sell
Samsung,Samsung Galaxy A22 5G,23-Jul-21,5.4,128,Excellent,12355,22099,sell
Samsung,Samsung Galaxy A23,25-Mar-22,4.7,128,Excellent,4650,21900,sell
Samsung,Samsung Galaxy A23 5G,16-Jan-23,3.9,128,Excellent,8890,37699,sell
Samsung,Samsung Galaxy A25 5G,26-Dec-23,2.9,128,Excellent,10505,30699,sell
Samsung,Samsung Galaxy A25 5G,26-Dec-23,2.9,256,Excellent,11240,33999,sell
Samsung,Samsung Galaxy A26 5G,24-Mar-25,1.7,128,Excellent,11925,27999,sell
Samsung,Samsung Galaxy A26 5G,24-Mar-25,1.7,256,Excellent,13050,27199,sell
Samsung,Samsung Galaxy A27 5G,30-Jun-26,0.4,128,Excellent,21140,48299,sell
Samsung,Samsung Galaxy A27 5G,30-Jun-26,0.4,256,Excellent,25180,49189,sell
Samsung,Samsung Galaxy A30s,22-Aug-19,7.3,64,Excellent,5360,11500,sell
Samsung,Samsung Galaxy A30s,22-Aug-19,7.3,128,Excellent,5930,13200,sell
Samsung,Samsung Galaxy A32,3-Mar-21,5.8,128,Excellent,8190,20000,sell
Samsung,Samsung Galaxy A33 5G,29-Mar-22,4.7,128,Excellent,6960,29200,sell
Samsung,Samsung Galaxy A34 5G,16-Mar-23,3.7,128,Excellent,9890,35499,sell
Samsung,Samsung Galaxy A34 5G,16-Mar-23,3.7,256,Excellent,11350,44999,sell
Samsung,Samsung Galaxy A35 5G,11-Mar-24,2.7,128,Excellent,13030,33399,sell
Samsung,Samsung Galaxy A35 5G,11-Mar-24,2.7,256,Excellent,13540,37299,sell
Samsung,Samsung Galaxy A36 5G,2-Mar-25,1.8,128,Excellent,17290,33599,sell
Samsung,Samsung Galaxy A36 5G,2-Mar-25,1.8,256,Excellent,18335,40699,sell
Samsung,Samsung Galaxy A37 5G,25-Mar-26,0.7,128,Excellent,22260,45999,sell
Samsung,Samsung Galaxy A37 5G,25-Mar-26,0.7,256,Excellent,27670,50399,sell
Samsung,Samsung Galaxy A50,5-Feb-19,7.8,64,Excellent,6675,12999,sell
Samsung,Samsung Galaxy A50,5-Feb-19,7.8,128,Excellent,8090,14900,sell
Samsung,Samsung Galaxy A50s,11-Sep-19,7.2,128,Excellent,6105,13200,sell
Samsung,Samsung Galaxy A51,5-Dec-19,7.0,128,Excellent,10970,17000,sell
Samsung,Samsung Galaxy A52,19-Mar-21,5.7,128,Excellent,14945,26999,sell
Samsung,Samsung Galaxy A52s 5G,1-Sep-21,5.3,128,Excellent,20455,30599,sell
Samsung,Samsung Galaxy A53 5G,21-Mar-22,4.7,128,Excellent,7650,33499,sell
Samsung,Samsung Galaxy A53 5G,21-Mar-22,4.7,256,Excellent,8040,42800,sell
Samsung,Samsung Galaxy A54 5G,16-Mar-23,3.7,128,Excellent,12810,35999,sell
Samsung,Samsung Galaxy A54 5G,16-Mar-23,3.7,256,Excellent,13590,44999,sell
Samsung,Samsung Galaxy A55 5G,11-Mar-24,2.7,128,Excellent,15990,35999,sell
Samsung,Samsung Galaxy A55 5G,11-Mar-24,2.7,256,Excellent,17260,54499,sell
Samsung,Samsung Galaxy A56 5G,2-Mar-25,1.8,128,Excellent,21380,49899,sell
Samsung,Samsung Galaxy A56 5G,2-Mar-25,1.8,256,Excellent,23840,56999,sell
Samsung,Samsung Galaxy A57 5G,25-Mar-26,0.7,256,Excellent,31735,58999,sell
Samsung,Samsung Galaxy A70s,5-Sep-19,7.2,128,Excellent,10665,17600,sell
Samsung,Samsung Galaxy A71,5-Dec-19,7.0,128,Excellent,12740,21300,sell
Samsung,Samsung Galaxy A72,17-Mar-21,5.7,128,Excellent,16520,34900,sell
Samsung,Samsung Galaxy A72,17-Mar-21,5.7,256,Excellent,18720,38600,sell
Samsung,Samsung Galaxy A73 5G,29-Mar-22,4.7,128,Excellent,8800,43800,sell
Samsung,Samsung Galaxy A73 5G,29-Mar-22,4.7,256,Excellent,9290,49800,sell
Samsung,Samsung Galaxy F02s,5-Apr-21,5.7,32,Excellent,5500,10600,sell
Samsung,Samsung Galaxy F02s,5-Apr-21,5.7,64,Excellent,6040,12300,sell
Samsung,Samsung Galaxy F06 5G,12-Feb-25,1.8,64,Excellent,4890,12499,sell
Samsung,Samsung Galaxy F06 5G,12-Feb-25,1.8,128,Excellent,5805,12499,sell
Samsung,Samsung Galaxy F12,5-Apr-21,5.7,64,Excellent,5670,12300,sell
Samsung,Samsung Galaxy F12,5-Apr-21,5.7,128,Excellent,6180,13000,sell
Samsung,Samsung Galaxy F13,22-Jun-22,4.4,64,Excellent,3790,13900,sell
Samsung,Samsung Galaxy F13,22-Jun-22,4.4,128,Excellent,4010,14900,sell
Samsung,Samsung Galaxy F14 5G,24-Mar-23,3.7,128,Excellent,7190,28799,sell
Samsung,Samsung Galaxy F15 5G,4-Mar-24,2.7,128,Excellent,8380,15999,sell
Samsung,Samsung Galaxy F16 5G,12-Mar-25,1.7,128,Excellent,8680,16699,sell
Samsung,Samsung Galaxy F17 5G,11-Sep-25,1.2,128,Excellent,9255,23399,sell
Samsung,Samsung Galaxy F22,13-Jul-21,5.4,64,Excellent,7220,14299,sell
Samsung,Samsung Galaxy F22,13-Jul-21,5.4,128,Excellent,8490,14900,sell
Samsung,Samsung Galaxy F23 5G,8-Mar-22,4.7,128,Excellent,6315,18800,sell
Samsung,Samsung Galaxy F34 5G,7-Aug-23,3.3,128,Excellent,9420,20199,sell
Samsung,Samsung Galaxy F36 5G,19-Jul-25,1.4,128,Excellent,11740,20699,sell
Samsung,Samsung Galaxy F36 5G,19-Jul-25,1.4,256,Excellent,12830,27499,sell
Samsung,Samsung Galaxy F41,8-Oct-20,6.2,64,Excellent,8130,10000,sell
Samsung,Samsung Galaxy F41,8-Oct-20,6.2,128,Excellent,8420,12899,sell
Samsung,Samsung Galaxy F42 5G,29-Sep-21,5.2,128,Excellent,12190,25800,sell
Samsung,Samsung Galaxy F55 5G,27-May-24,2.5,128,Excellent,11310,27999,sell
Samsung,Samsung Galaxy F55 5G,27-May-24,2.5,256,Excellent,12250,36899,sell
Samsung,Samsung Galaxy F56 5G,8-May-25,1.6,128,Excellent,15310,30099,sell
Samsung,Samsung Galaxy F56 5G,8-May-25,1.6,256,Excellent,17680,33599,sell
Samsung,Samsung Galaxy F62,15-Feb-21,5.8,128,Excellent,11225,20500,sell
Samsung,Samsung Galaxy F70 Pro 5G,3-Aug-26,0.3,128,Excellent,18905,38099,sell
Samsung,Samsung Galaxy F70e 5G,9-Feb-26,0.8,128,Excellent,8975,18999,sell
Samsung,Samsung Galaxy M01 Core,27-Jul-20,6.4,16,Excellent,2860,7099,sell
Samsung,Samsung Galaxy M01 Core,27-Jul-20,6.4,32,Excellent,2970,7699,sell
Samsung,Samsung Galaxy M02,2-Feb-21,5.8,32,Excellent,4360,9300,sell
Samsung,Samsung Galaxy M02s,7-Jan-21,5.9,32,Excellent,5070,10200,sell
Samsung,Samsung Galaxy M02s,7-Jan-21,5.9,64,Excellent,5620,11000,sell
Samsung,Samsung Galaxy M04,9-Dec-22,4.0,64,Excellent,3480,14299,sell
Samsung,Samsung Galaxy M04,9-Dec-22,4.0,128,Excellent,3680,11199,sell
Samsung,Samsung Galaxy M06 5G,27-Feb-25,1.8,64,Excellent,5370,11499,sell
Samsung,Samsung Galaxy M06 5G,27-Feb-25,1.8,128,Excellent,6065,13079,sell
Samsung,Samsung Galaxy M11,30-Mar-20,6.7,32,Excellent,4920,9200,sell
Samsung,Samsung Galaxy M11,30-Mar-20,6.7,64,Excellent,5130,10799,sell
Samsung,Samsung Galaxy M12,17-Mar-21,5.7,64,Excellent,5460,10900,sell
Samsung,Samsung Galaxy M12,17-Mar-21,5.7,128,Excellent,6460,13300,sell
Samsung,Samsung Galaxy M13,14-Jul-22,4.4,64,Excellent,4120,12500,sell
Samsung,Samsung Galaxy M13,14-Jul-22,4.4,128,Excellent,4350,16200,sell
Samsung,Samsung Galaxy M13 5G,14-Jul-22,4.4,64,Excellent,5340,15599,sell
Samsung,Samsung Galaxy M13 5G,14-Jul-22,4.4,128,Excellent,6470,17900,sell
Samsung,Samsung Galaxy M14 4G,6-Mar-24,2.7,64,Excellent,5210,11399,sell
Samsung,Samsung Galaxy M14 4G,6-Mar-24,2.7,128,Excellent,5970,14899,sell
Samsung,Samsung Galaxy M14 5G,17-Apr-23,3.6,128,Excellent,7595,15599,sell
Samsung,Samsung Galaxy M15 5G,8-Apr-24,2.7,128,Excellent,8040,17599,sell
Samsung,Samsung Galaxy M16 5G,27-Feb-25,1.8,128,Excellent,8450,15399,sell
Samsung,Samsung Galaxy M17 5G,10-Oct-25,1.1,128,Excellent,10270,20999,sell
Samsung,Samsung Galaxy M17e 5G,17-Mar-26,0.7,128,Excellent,9600,14799,sell
Samsung,Samsung Galaxy M20,5-Jan-19,7.9,32,Excellent,4800,10399,sell
Samsung,Samsung Galaxy M20,5-Jan-19,7.9,64,Excellent,5680,15399,sell
Samsung,Samsung Galaxy M21,18-Mar-20,6.7,64,Excellent,6230,10299,sell
Samsung,Samsung Galaxy M21,18-Mar-20,6.7,128,Excellent,7050,11699,sell
Samsung,Samsung Galaxy M21 2021 Edition,26-Jul-21,5.4,64,Excellent,7370,12600,sell
Samsung,Samsung Galaxy M21 2021 Edition,26-Jul-21,5.4,128,Excellent,8490,15900,sell
Samsung,Samsung Galaxy M30,5-Feb-19,7.8,32,Excellent,5440,9600,sell
Samsung,Samsung Galaxy M30,5-Feb-19,7.8,64,Excellent,5810,9600,sell
Samsung,Samsung Galaxy M30,5-Feb-19,7.8,128,Excellent,6640,12300,sell
Samsung,Samsung Galaxy M30s,5-Sep-19,7.2,64,Excellent,5640,11099,sell
Samsung,Samsung Galaxy M30s,5-Sep-19,7.2,128,Excellent,6230,12799,sell
Samsung,Samsung Galaxy M31,25-Feb-20,6.8,64,Excellent,6210,9600,sell
Samsung,Samsung Galaxy M31,25-Feb-20,6.8,128,Excellent,8205,11800,sell
Samsung,Samsung Galaxy M31s,30-Jul-20,6.3,128,Excellent,8600,15099,sell
Samsung,Samsung Galaxy M32,28-Jun-21,5.4,64,Excellent,5650,16299,sell
Samsung,Samsung Galaxy M32,28-Jun-21,5.4,128,Excellent,6890,18199,sell
Samsung,Samsung Galaxy M32 5G,2-Sep-21,5.3,128,Excellent,10310,22600,sell
Samsung,Samsung Galaxy M32 Prime Edition,17-Oct-22,4.1,64,Excellent,4600,12199,sell
Samsung,Samsung Galaxy M32 Prime Edition,17-Oct-22,4.1,128,Excellent,4940,16799,sell
Samsung,Samsung Galaxy M33 5G,2-Apr-22,4.7,128,Excellent,6725,23200,sell
Samsung,Samsung Galaxy M34 5G,7-Jul-23,3.4,128,Excellent,8795,20899,sell
Samsung,Samsung Galaxy M34 5G,7-Jul-23,3.4,256,Excellent,9400,16699,sell
Samsung,Samsung Galaxy M35 5G,17-Jul-24,2.4,128,Excellent,9960,26899,sell
Samsung,Samsung Galaxy M35 5G,17-Jul-24,2.4,256,Excellent,10710,30799,sell
Samsung,Samsung Galaxy M36 5G,27-Jun-25,1.4,128,Excellent,10725,26999,sell
Samsung,Samsung Galaxy M36 5G,27-Jun-25,1.4,256,Excellent,12160,29999,sell
Samsung,Samsung Galaxy M42 5G,1-May-21,5.6,128,Excellent,12590,22200,sell
Samsung,Samsung Galaxy M47 5G,29-Jun-26,0.4,128,Excellent,17815,49999,sell
Samsung,Samsung Galaxy M47 5G,29-Jun-26,0.4,256,Excellent,22800,41999,sell
Samsung,Samsung Galaxy M51,31-Aug-20,6.3,128,Excellent,11365,18300,sell
Samsung,Samsung Galaxy M52 5G,28-Sep-21,5.2,128,Excellent,16155,24500,sell
Samsung,Samsung Galaxy M53 5G,22-Apr-22,4.6,128,Excellent,8210,31800,sell
Samsung,Samsung Galaxy M55 5G,8-Apr-24,2.7,128,Excellent,12890,26999,sell
Samsung,Samsung Galaxy M55 5G,8-Apr-24,2.7,256,Excellent,14000,32999,sell
Samsung,Samsung Galaxy M55s 5G,23-Sep-24,2.2,128,Excellent,11360,28299,sell
Samsung,Samsung Galaxy M55s 5G,23-Sep-24,2.2,256,Excellent,12200,34299,sell
Samsung,Samsung Galaxy M56 5G,17-Apr-25,1.6,128,Excellent,14580,26699,sell
Samsung,Samsung Galaxy M56 5G,17-Apr-25,1.6,256,Excellent,16600,28999,sell
Samsung,Samsung Galaxy Note 10 Lite,3-Jan-20,6.9,128,Excellent,17290,22500,sell
Samsung,Samsung Galaxy Note 10 Plus,7-Aug-19,7.3,256,Excellent,29030,41800,sell
Samsung,Samsung Galaxy Note 10 Plus,7-Aug-19,7.3,512,Excellent,31550,49300,sell
Samsung,Samsung Galaxy S10,5-Feb-19,7.8,128,Excellent,22030,27800,sell
Samsung,Samsung Galaxy S10,5-Feb-19,7.8,512,Excellent,24120,39000,sell
Samsung,Samsung Galaxy S10 Lite,3-Jan-20,6.9,128,Excellent,17140,22800,sell
Samsung,Samsung Galaxy S10 Lite,3-Jan-20,6.9,512,Excellent,20100,31500,sell
Samsung,Samsung Galaxy S10 Plus,20-Feb-19,7.8,128,Excellent,23810,31200,sell
Samsung,Samsung Galaxy S10 Plus,20-Feb-19,7.8,512,Excellent,27470,38600,sell
Samsung,Samsung Galaxy S10 Plus,20-Feb-19,7.8,1024,Excellent,30380,46800,sell
Samsung,Samsung Galaxy S20 FE,23-Sep-20,6.2,128,Excellent,15900,33200,sell
Samsung,Samsung Galaxy S20 FE,23-Sep-20,6.2,256,Excellent,16810,43200,sell
Samsung,Samsung Galaxy S21 5G,14-Jan-21,5.9,128,Excellent,34930,46800,sell
Samsung,Samsung Galaxy S21 5G,14-Jan-21,5.9,256,Excellent,41580,56500,sell
Samsung,Samsung Galaxy S21 FE 5G,10-Jan-22,4.9,128,Excellent,11700,38699,sell
Samsung,Samsung Galaxy S21 FE 5G,10-Jan-22,4.9,256,Excellent,12510,46800,sell
Samsung,Samsung Galaxy S21 Plus 5G,14-Jan-21,5.9,128,Excellent,43170,55800,sell
Samsung,Samsung Galaxy S21 Plus 5G,14-Jan-21,5.9,256,Excellent,43890,61000,sell
Samsung,Samsung Galaxy S21 Ultra 5G,14-Jan-21,5.9,256,Excellent,55650,73600,sell
Samsung,Samsung Galaxy S21 Ultra 5G,14-Jan-21,5.9,512,Excellent,56250,95800,sell
Samsung,Samsung Galaxy S22 5G,17-Feb-22,4.8,128,Excellent,15490,60300,sell
Samsung,Samsung Galaxy S22 5G,17-Feb-22,4.8,256,Excellent,16110,67600,sell
Samsung,Samsung Galaxy S22 Plus 5G,17-Feb-22,4.8,128,Excellent,15730,80000,sell
Samsung,Samsung Galaxy S22 Plus 5G,17-Feb-22,4.8,256,Excellent,16800,91900,sell
Samsung,Samsung Galaxy S22 Ultra 5G,17-Feb-22,4.8,256,Excellent,23340,111000,sell
Samsung,Samsung Galaxy S22 Ultra 5G,17-Feb-22,4.8,512,Excellent,24720,123900,sell
Samsung,Samsung Galaxy S22 Ultra 5G,17-Feb-22,4.8,1024,Excellent,25490,152000,sell
Samsung,Samsung Galaxy S23 5G,1-Feb-23,3.8,128,Excellent,22970,64999,sell
Samsung,Samsung Galaxy S23 5G,1-Feb-23,3.8,256,Excellent,24060,79999,sell
Samsung,Samsung Galaxy S23 FE 5G,4-Oct-23,3.2,128,Excellent,17290,55799,sell
Samsung,Samsung Galaxy S23 FE 5G,4-Oct-23,3.2,256,Excellent,18940,78699,sell
Samsung,Samsung Galaxy S23 Plus 5G,1-Feb-23,3.8,256,Excellent,23800,92699,sell
Samsung,Samsung Galaxy S23 Plus 5G,1-Feb-23,3.8,512,Excellent,24410,106399,sell
Samsung,Samsung Galaxy S23 Ultra 5G,1-Feb-23,3.8,256,Excellent,32530,133699,sell
Samsung,Samsung Galaxy S23 Ultra 5G,1-Feb-23,3.8,512,Excellent,33300,154999,sell
Samsung,Samsung Galaxy S23 Ultra 5G,1-Feb-23,3.8,1024,Excellent,35370,154999,sell
Samsung,Samsung Galaxy S24 5G,17-Jan-24,2.9,128,Excellent,32050,74999,sell
Samsung,Samsung Galaxy S24 5G,17-Jan-24,2.9,256,Excellent,33430,79999,sell
Samsung,Samsung Galaxy S24 5G,17-Jan-24,2.9,512,Excellent,34560,89999,sell
Samsung,Samsung Galaxy S24 FE 5G,26-Sep-24,2.2,128,Excellent,23310,59999,sell
Samsung,Samsung Galaxy S24 FE 5G,26-Sep-24,2.2,256,Excellent,24390,65499,sell
Samsung,Samsung Galaxy S24 Plus 5G,17-Jan-24,2.9,256,Excellent,37710,99999,sell
Samsung,Samsung Galaxy S24 Plus 5G,17-Jan-24,2.9,512,Excellent,37040,118299,sell
Samsung,Samsung Galaxy S24 Ultra 5G,17-Jan-24,2.9,256,Excellent,61820,134999,sell
Samsung,Samsung Galaxy S24 Ultra 5G,17-Jan-24,2.9,512,Excellent,62390,164199,sell
Samsung,Samsung Galaxy S24 Ultra 5G,17-Jan-24,2.9,1024,Excellent,59450,180699,sell
Samsung,Samsung Galaxy S25 5G,22-Jan-25,1.9,128,Excellent,40030,96299,sell
Samsung,Samsung Galaxy S25 5G,22-Jan-25,1.9,256,Excellent,41110,103999,sell
Samsung,Samsung Galaxy S25 5G,22-Jan-25,1.9,512,Excellent,41740,119399,sell
Samsung,Samsung Galaxy S25 Edge,13-May-25,1.6,256,Excellent,40200,119799,sell
Samsung,Samsung Galaxy S25 Edge,13-May-25,1.6,512,Excellent,45800,133499,sell
Samsung,Samsung Galaxy S25 FE,15-Sep-25,1.2,128,Excellent,30540,59999,sell
Samsung,Samsung Galaxy S25 FE,15-Sep-25,1.2,256,Excellent,34340,65999,sell
Samsung,Samsung Galaxy S25 FE,15-Sep-25,1.2,512,Excellent,37050,77999,sell
Samsung,Samsung Galaxy S25 Plus 5G,22-Jan-25,1.9,256,Excellent,46550,99999,sell
Samsung,Samsung Galaxy S25 Plus 5G,22-Jan-25,1.9,512,Excellent,48060,111999,sell
Samsung,Samsung Galaxy S25 Ultra 5G,22-Jan-25,1.9,256,Excellent,65600,129999,sell
Samsung,Samsung Galaxy S25 Ultra 5G,22-Jan-25,1.9,512,Excellent,66180,182199,sell
Samsung,Samsung Galaxy S25 Ultra 5G,22-Jan-25,1.9,1024,Excellent,67130,212899,sell
Samsung,Samsung Galaxy S26,25-Feb-26,0.8,256,Excellent,49590,79099,sell
Samsung,Samsung Galaxy S26,25-Feb-26,0.8,512,Excellent,58430,107999,sell
Samsung,Samsung Galaxy S26 Plus,25-Feb-26,0.8,256,Excellent,57760,108249,sell
Samsung,Samsung Galaxy S26 Plus,25-Feb-26,0.8,512,Excellent,65550,139999,sell
Samsung,Samsung Galaxy S26 Ultra,25-Feb-26,0.8,256,Excellent,79040,125699,sell
Samsung,Samsung Galaxy S26 Ultra,25-Feb-26,0.8,512,Excellent,83130,148699,sell
Samsung,Samsung Galaxy S26 Ultra,25-Feb-26,0.8,1024,Excellent,94430,170299,sell
Samsung,Samsung Galaxy Z Flip 7,9-Jul-25,1.4,256,Excellent,49780,118899,sell
Samsung,Samsung Galaxy Z Flip 7,9-Jul-25,1.4,512,Excellent,50350,131999,sell
Samsung,Samsung Galaxy Z Flip 8,22-Jul-26,0.4,256,Excellent,65550,149199,sell
Samsung,Samsung Galaxy Z Flip3 5G,24-Aug-21,5.3,128,Excellent,46860,67800,sell
Samsung,Samsung Galaxy Z Flip3 5G,24-Aug-21,5.3,256,Excellent,49060,78300,sell
Samsung,Samsung Galaxy Z Flip4,10-Aug-22,4.3,128,Excellent,12030,89999,sell
Samsung,Samsung Galaxy Z Flip4,10-Aug-22,4.3,256,Excellent,12720,94999,sell
Samsung,Samsung Galaxy Z Flip5,26-Jul-23,3.4,256,Excellent,24610,89599,sell
Samsung,Samsung Galaxy Z Flip5,26-Jul-23,3.4,512,Excellent,26450,114199,sell
Samsung,Samsung Galaxy Z Flip6 5G,10-Jul-24,2.4,256,Excellent,36390,109999,sell
Samsung,Samsung Galaxy Z Flip6 5G,10-Jul-24,2.4,512,Excellent,37390,115499,sell
Samsung,Samsung Galaxy Z Flip7 FE 5G,9-Jul-25,1.4,128,Excellent,45700,97399,sell
Samsung,Samsung Galaxy Z Flip7 FE 5G,9-Jul-25,1.4,256,Excellent,47030,103999,sell
Samsung,Samsung Galaxy Z Fold 7,9-Jul-25,1.4,256,Excellent,85980,195599,sell
Samsung,Samsung Galaxy Z Fold 7,9-Jul-25,1.4,512,Excellent,87210,208799,sell
Samsung,Samsung Galaxy Z Fold 7,9-Jul-25,1.4,1024,Excellent,89020,242899,sell
Samsung,Samsung Galaxy Z Fold 8,22-Jul-26,0.4,256,Excellent,89300,228899,sell
Samsung,Samsung Galaxy Z Fold 8 Ultra,22-Jul-26,0.4,256,Excellent,110680,215899,sell
Samsung,Samsung Galaxy Z Fold3 5G,24-Aug-21,5.3,256,Excellent,81850,140300,sell
Samsung,Samsung Galaxy Z Fold3 5G,24-Aug-21,5.3,512,Excellent,86020,151500,sell
Samsung,Samsung Galaxy Z Fold4,10-Aug-22,4.3,256,Excellent,24200,168600,sell
Samsung,Samsung Galaxy Z Fold4,10-Aug-22,4.3,512,Excellent,24590,180900,sell
Samsung,Samsung Galaxy Z Fold4,10-Aug-22,4.3,1024,Excellent,28050,193800,sell
Samsung,Samsung Galaxy Z Fold5,26-Jul-23,3.4,256,Excellent,46170,160899,sell
Samsung,Samsung Galaxy Z Fold5,26-Jul-23,3.4,512,Excellent,45600,171299,sell
Samsung,Samsung Galaxy Z Fold5,26-Jul-23,3.4,1024,Excellent,47700,171899,sell
Samsung,Samsung Galaxy Z Fold6 5G,10-Jul-24,2.4,256,Excellent,61370,164999,sell
Samsung,Samsung Galaxy Z Fold6 5G,10-Jul-24,2.4,512,Excellent,62750,176999,sell
Samsung,Samsung Galaxy Z Fold6 5G,10-Jul-24,2.4,1024,Excellent,64930,200999,sell
Vivo,Vivo S2,6-Aug-26,0.3,128,Excellent,23280,51999,sell
Vivo,Vivo S2,6-Aug-26,0.3,256,Excellent,26130,59399,sell
Vivo,Vivo T1,4-May-22,4.6,128,Excellent,5740,19000,sell
Vivo,Vivo T1 5G,9-Feb-22,4.8,128,Excellent,7480,21799,sell
Vivo,Vivo T1 Pro 5G,4-May-22,4.6,128,Excellent,8460,28500,sell
Vivo,Vivo T1x,20-Jul-22,4.4,64,Excellent,4440,16990,sell
Vivo,Vivo T1x,20-Jul-22,4.4,128,Excellent,5085,18990,sell
Vivo,Vivo T2 5G,11-Apr-23,3.6,128,Excellent,10805,23899,sell
Vivo,Vivo T2 Pro 5G,22-Sep-23,3.2,128,Excellent,15090,24999,sell
Vivo,Vivo T2 Pro 5G,22-Sep-23,3.2,256,Excellent,15760,24199,sell
Vivo,Vivo T2x 5G,11-Apr-23,3.6,128,Excellent,10230,18799,sell
Vivo,Vivo T3 5G,21-Mar-24,2.7,128,Excellent,11500,20499,sell
Vivo,Vivo T3 5G,21-Mar-24,2.7,256,Excellent,11820,20499,sell
Vivo,Vivo T3 Lite 5G,27-Jun-24,2.4,128,Excellent,6860,13999,sell
Vivo,Vivo T3 Pro 5G,27-Aug-24,2.3,128,Excellent,14200,32199,sell
Vivo,Vivo T3 Pro 5G,27-Aug-24,2.3,256,Excellent,16100,34699,sell
Vivo,Vivo T3 Ultra,12-Sep-24,2.2,128,Excellent,16760,38499,sell
Vivo,Vivo T3 Ultra,12-Sep-24,2.2,256,Excellent,18135,43699,sell
Vivo,Vivo T3x 5G,17-Apr-24,2.6,128,Excellent,10440,20499,sell
Vivo,Vivo T4 5G,22-Apr-25,1.6,128,Excellent,15110,25999,sell
Vivo,Vivo T4 5G,22-Apr-25,1.6,256,Excellent,16400,29199,sell
Vivo,Vivo T4 Lite 5G,24-Jun-25,1.4,64,Excellent,6560,10399,sell
Vivo,Vivo T4 Lite 5G,24-Jun-25,1.4,128,Excellent,7315,12239,sell
Vivo,Vivo T4 Lite 5G,24-Jun-25,1.4,256,Excellent,8540,13099,sell
Vivo,Vivo T4 Pro 5G,26-Aug-25,1.3,128,Excellent,17240,32939,sell
Vivo,Vivo T4 Pro 5G,26-Aug-25,1.3,256,Excellent,18660,32299,sell
Vivo,Vivo T4 Ultra 5G,11-Jun-25,1.5,256,Excellent,22825,45799,sell
Vivo,Vivo T4 Ultra 5G,11-Jun-25,1.5,512,Excellent,24540,44999,sell
Vivo,Vivo T4R 5G,31-Jul-25,1.3,128,Excellent,13300,21299,sell
Vivo,Vivo T4R 5G,31-Jul-25,1.3,256,Excellent,14920,25799,sell
Vivo,Vivo T4x 5G,5-Mar-25,1.7,128,Excellent,10560,16699,sell
Vivo,Vivo T4x 5G,5-Mar-25,1.7,256,Excellent,11730,18299,sell
Vivo,Vivo T5 5G,2-Sep-26,0.3,128,Excellent,23135,44199,sell
Vivo,Vivo T5 Lite 5G,16-Jul-26,0.4,128,Excellent,12980,26549,sell
Vivo,Vivo T5 Pro 5G,15-Apr-26,0.6,256,Excellent,22770,59399,sell
Vivo,Vivo T5x 5G,17-Mar-26,0.7,128,Excellent,14540,30999,sell
Vivo,Vivo T5x 5G,17-Mar-26,0.7,256,Excellent,16440,33999,sell
Vivo,Vivo U10,29-Sep-19,7.2,32,Excellent,6160,12299,sell
Vivo,Vivo U10,29-Sep-19,7.2,64,Excellent,6930,13000,sell
Vivo,Vivo U20,5-Nov-19,7.1,64,Excellent,7965,14800,sell
Vivo,Vivo U20,5-Nov-19,7.1,128,Excellent,8890,16800,sell
Vivo,Vivo V15 Pro,5-Feb-19,7.8,128,Excellent,10975,21000,sell
Vivo,Vivo V19,6-Apr-20,6.7,128,Excellent,13650,20500,sell
Vivo,Vivo V19,6-Apr-20,6.7,256,Excellent,14830,28500,sell
Vivo,Vivo V20,30-Sep-20,6.2,128,Excellent,14730,22600,sell
Vivo,Vivo V20,30-Sep-20,6.2,256,Excellent,15250,29200,sell
Vivo,Vivo V20 2021,24-Dec-20,5.9,128,Excellent,13850,22600,sell
Vivo,Vivo V20 2021,24-Dec-20,5.9,256,Excellent,15760,27900,sell
Vivo,Vivo V21 5G,29-Apr-21,5.6,128,Excellent,17550,28300,sell
Vivo,Vivo V21 5G,29-Apr-21,5.6,256,Excellent,19390,35300,sell
Vivo,Vivo V21e 5G,24-Jun-21,5.4,128,Excellent,15090,23899,sell
Vivo,Vivo V21e 5G,24-Jun-21,5.4,256,Excellent,19960,24200,sell
Vivo,Vivo V23 5G,5-Jan-22,4.9,128,Excellent,8760,30299,sell
Vivo,Vivo V23 5G,5-Jan-22,4.9,256,Excellent,9930,37600,sell
Vivo,Vivo V23 Pro,5-Jan-22,4.9,128,Excellent,9670,35099,sell
Vivo,Vivo V23 Pro,5-Jan-22,4.9,256,Excellent,10720,48600,sell
Vivo,Vivo V25 5G,15-Sep-22,4.2,128,Excellent,9290,29199,sell
Vivo,Vivo V25 5G,15-Sep-22,4.2,256,Excellent,9870,38900,sell
Vivo,Vivo V25 Pro 5G,17-Aug-22,4.3,128,Excellent,11510,35399,sell
Vivo,Vivo V25 Pro 5G,17-Aug-22,4.3,256,Excellent,12010,38599,sell
Vivo,Vivo V27,1-Mar-23,3.8,128,Excellent,15020,36999,sell
Vivo,Vivo V27,1-Mar-23,3.8,256,Excellent,16950,40999,sell
Vivo,Vivo V27 Pro,1-Mar-23,3.8,128,Excellent,17140,37999,sell
Vivo,Vivo V27 Pro,1-Mar-23,3.8,256,Excellent,18060,74999,sell
Vivo,Vivo V29,4-Oct-23,3.2,128,Excellent,16170,30099,sell
Vivo,Vivo V29,4-Oct-23,3.2,256,Excellent,16680,33299,sell
Vivo,Vivo V29 Pro,4-Oct-23,3.2,256,Excellent,18515,49199,sell
Vivo,Vivo V29e,28-Aug-23,3.3,128,Excellent,14970,24899,sell
Vivo,Vivo V29e,28-Aug-23,3.3,256,Excellent,15660,26699,sell
Vivo,Vivo V30,7-Mar-24,2.7,128,Excellent,18340,31999,sell
Vivo,Vivo V30,7-Mar-24,2.7,256,Excellent,19240,35999,sell
Vivo,Vivo V30 Pro,7-Mar-24,2.7,256,Excellent,20440,51999,sell
Vivo,Vivo V30 Pro,7-Mar-24,2.7,512,Excellent,21230,48999,sell
Vivo,Vivo V30e,2-May-24,2.6,128,Excellent,16500,30799,sell
Vivo,Vivo V30e,2-May-24,2.6,256,Excellent,17070,35999,sell
Vivo,Vivo V40,7-Aug-24,2.3,128,Excellent,19360,38399,sell
Vivo,Vivo V40,7-Aug-24,2.3,256,Excellent,20950,50099,sell
Vivo,Vivo V40,7-Aug-24,2.3,512,Excellent,21510,55299,sell
Vivo,Vivo V40 Pro,7-Aug-24,2.3,256,Excellent,23870,71299,sell
Vivo,Vivo V40 Pro,7-Aug-24,2.3,512,Excellent,25140,58999,sell
Vivo,Vivo V40e,25-Sep-24,2.2,128,Excellent,17550,34699,sell
Vivo,Vivo V40e,25-Sep-24,2.2,256,Excellent,18060,37299,sell
Vivo,Vivo V70 Elite,19-Feb-26,0.8,256,Excellent,36580,89999,sell
Vivo,Vivo V70 Elite,19-Feb-26,0.8,512,Excellent,40380,65999,sell
Vivo,Vivo V70 FE,2-Apr-26,0.7,128,Excellent,24990,41999,sell
Vivo,Vivo V70 FE,2-Apr-26,0.7,256,Excellent,28025,47999,sell
Vivo,Vivo V80,6-Oct-26,0.2,128,Excellent,40850,111999,sell
Vivo,Vivo V80,6-Oct-26,0.2,256,Excellent,44650,84849,sell
Vivo,Vivo V80,6-Oct-26,0.2,512,Excellent,48830,100899,sell
Vivo,Vivo X100,4-Jan-24,2.9,256,Excellent,25320,72499,sell
Vivo,Vivo X100,4-Jan-24,2.9,512,Excellent,26070,47699,sell
Vivo,Vivo X200,12-Dec-24,2.0,256,Excellent,31080,84699,sell
Vivo,Vivo X200,12-Dec-24,2.0,512,Excellent,33730,92399,sell
Vivo,Vivo X200 FE,23-Jun-25,1.4,256,Excellent,32580,59499,sell
Vivo,Vivo X200 FE,23-Jun-25,1.4,512,Excellent,33890,64899,sell
Vivo,Vivo X200T,27-Jan-26,0.8,256,Excellent,35820,55499,sell
Vivo,Vivo X200T,27-Jan-26,0.8,512,Excellent,38560,66199,sell
Vivo,Vivo X300,2-Dec-25,1.0,256,Excellent,43230,83999,sell
Vivo,Vivo X300,2-Dec-25,1.0,512,Excellent,44880,93999,sell
Vivo,Vivo X300 FE,6-May-26,0.6,256,Excellent,44795,119999,sell
Vivo,Vivo X300 FE,6-May-26,0.6,512,Excellent,51540,123699,sell
Vivo,Vivo X50,1-Jun-20,6.5,128,Excellent,19100,24600,sell
Vivo,Vivo X50,1-Jun-20,6.5,256,Excellent,20030,30800,sell
Vivo,Vivo X60,25-Mar-21,5.7,128,Excellent,21030,32300,sell
Vivo,Vivo X60,25-Mar-21,5.7,256,Excellent,23420,41200,sell
Vivo,Vivo X70 Pro,30-Sep-21,5.2,128,Excellent,25950,45500,sell
Vivo,Vivo X70 Pro,30-Sep-21,5.2,256,Excellent,27800,54600,sell
Vivo,Vivo X80,18-May-22,4.5,128,Excellent,14480,61800,sell
Vivo,Vivo X80,18-May-22,4.5,256,Excellent,15760,66600,sell
Vivo,Vivo X90,26-Apr-23,3.6,256,Excellent,22235,99499,sell
Vivo,Vivo Y100A 5G,11-Apr-23,3.6,128,Excellent,10070,26599,sell
Vivo,Vivo Y100A 5G,11-Apr-23,3.6,256,Excellent,10440,25299,sell
Vivo,Vivo Y11 5G,20-Mar-26,0.7,64,Excellent,9360,16699,sell
Vivo,Vivo Y11 5G,20-Mar-26,0.7,128,Excellent,10180,16699,sell
Vivo,Vivo Y12,5-Jun-19,7.5,32,Excellent,7160,13000,sell
Vivo,Vivo Y12,5-Jun-19,7.5,64,Excellent,6920,12000,sell
Vivo,Vivo Y12G,5-Aug-21,5.3,32,Excellent,6680,12200,sell
Vivo,Vivo Y12G,5-Aug-21,5.3,64,Excellent,7040,13500,sell
Vivo,Vivo Y16,22-Sep-22,4.2,32,Excellent,3410,11699,sell
Vivo,Vivo Y16,22-Sep-22,4.2,64,Excellent,3980,17499,sell
Vivo,Vivo Y16,22-Sep-22,4.2,128,Excellent,4400,12999,sell
Vivo,Vivo Y17s,2-Oct-23,3.2,64,Excellent,5460,10999,sell
Vivo,Vivo Y17s,2-Oct-23,3.2,128,Excellent,5910,11899,sell
Vivo,Vivo Y18,3-May-24,2.6,64,Excellent,4930,11599,sell
Vivo,Vivo Y18,3-May-24,2.6,128,Excellent,5140,12299,sell
Vivo,Vivo Y19 5G,1-May-25,1.6,64,Excellent,6890,11799,sell
Vivo,Vivo Y19 5G,1-May-25,1.6,128,Excellent,7495,14699,sell
Vivo,Vivo Y19s 5G,2-Nov-25,1.1,64,Excellent,7770,11899,sell
Vivo,Vivo Y19s 5G,2-Nov-25,1.1,128,Excellent,9070,17499,sell
Vivo,Vivo Y1s,26-Nov-20,6.0,32,Excellent,5250,11000,sell
Vivo,Vivo Y20,26-Aug-20,6.3,64,Excellent,8430,19000,sell
Vivo,Vivo Y200 5G,23-Oct-23,3.1,128,Excellent,12070,21399,sell
Vivo,Vivo Y200 5G,23-Oct-23,3.1,256,Excellent,12670,29299,sell
Vivo,Vivo Y200e 5G,22-Feb-24,2.8,128,Excellent,11275,21999,sell
Vivo,Vivo Y20G,19-Jan-21,5.9,64,Excellent,7720,13300,sell
Vivo,Vivo Y20G,19-Jan-21,5.9,128,Excellent,8380,16900,sell
Vivo,Vivo Y21 2021,19-Aug-21,5.3,64,Excellent,8430,14200,sell
Vivo,Vivo Y21 2021,19-Aug-21,5.3,128,Excellent,9260,17600,sell
Vivo,Vivo Y21 5G,20-Mar-26,0.7,128,Excellent,12160,23299,sell
Vivo,Vivo Y22 2022,12-Sep-22,4.2,64,Excellent,4360,14899,sell
Vivo,Vivo Y22 2022,12-Sep-22,4.2,128,Excellent,4980,17299,sell
Vivo,Vivo Y28 5G,8-Jan-24,2.9,128,Excellent,9190,20099,sell
Vivo,Vivo Y28e 5G,8-Jul-24,2.4,64,Excellent,7430,14999,sell
Vivo,Vivo Y28e 5G,8-Jul-24,2.4,128,Excellent,8560,15999,sell
Vivo,Vivo Y28s 5G,2-Jul-24,2.4,128,Excellent,9440,20999,sell
Vivo,Vivo Y29 5G,24-Dec-24,1.9,128,Excellent,10740,21899,sell
Vivo,Vivo Y29 5G,24-Dec-24,1.9,256,Excellent,12090,19499,sell
Vivo,Vivo Y30,7-May-20,6.6,128,Excellent,8480,26399,sell
Vivo,Vivo Y300 5G,21-Nov-24,2.0,128,Excellent,14200,28299,sell
Vivo,Vivo Y300 5G,21-Nov-24,2.0,256,Excellent,14490,30799,sell
Vivo,Vivo Y31 5G,13-Sep-25,1.2,128,Excellent,10855,23299,sell
Vivo,Vivo Y31 Pro 5G,13-Sep-25,1.2,128,Excellent,12700,25499,sell
Vivo,Vivo Y31 Pro 5G,13-Sep-25,1.2,256,Excellent,13880,24199,sell
Vivo,Vivo Y39 5G,27-Mar-25,1.7,128,Excellent,12210,20399,sell
Vivo,Vivo Y39 5G,27-Mar-25,1.7,256,Excellent,12270,21399,sell
Vivo,Vivo Y400 5G,4-Aug-25,1.3,128,Excellent,15490,23999,sell
Vivo,Vivo Y400 5G,4-Aug-25,1.3,256,Excellent,16340,26199,sell
Vivo,Vivo Y400 Pro 5G,20-Jun-25,1.5,128,Excellent,16340,28099,sell
Vivo,Vivo Y400 Pro 5G,20-Jun-25,1.5,256,Excellent,16670,30799,sell
Vivo,Vivo Y51 Pro 5G,11-Mar-26,0.7,128,Excellent,16150,27899,sell
Vivo,Vivo Y51 Pro 5G,11-Mar-26,0.7,256,Excellent,18600,37999,sell
Vivo,Vivo Y51A,11-Jan-21,5.9,128,Excellent,9825,18800,sell
Vivo,Vivo Y56 5G,16-Feb-23,3.8,128,Excellent,9560,22799,sell
Vivo,Vivo Y91i,5-Mar-19,7.7,16,Excellent,4540,8600,sell
Vivo,Vivo Y91i,5-Mar-19,7.7,32,Excellent,5195,10600,sell
Vivo,Vivo Z1 Pro,5-Jul-19,7.4,64,Excellent,8670,15000,sell
Vivo,Vivo Z1 Pro,5-Jul-19,7.4,128,Excellent,10135,17600,sell
Vivo,Vivo Z1x,5-Sep-19,7.2,64,Excellent,9080,15600,sell
Vivo,Vivo Z1x,5-Sep-19,7.2,128,Excellent,9600,18200,sell
Vivo,iQOO 11 5G,10-Jan-23,3.9,256,Excellent,16980,64999,sell
Vivo,iQOO 12 5G,12-Dec-23,3.0,256,Excellent,24355,70599,sell
Vivo,iQOO 12 5G,12-Dec-23,3.0,512,Excellent,26250,74499,sell
Vivo,iQOO 13 5G,3-Dec-24,2.0,256,Excellent,27170,76999,sell
Vivo,iQOO 13 5G,3-Dec-24,2.0,512,Excellent,28880,76999,sell
Vivo,iQOO 15 5G,26-Nov-25,1.0,256,Excellent,39430,70199,sell
Vivo,iQOO 15 5G,26-Nov-25,1.0,512,Excellent,40090,76999,sell
Vivo,iQOO 15R,24-Feb-26,0.8,256,Excellent,30640,53990,sell
Vivo,iQOO 15R,24-Feb-26,0.8,512,Excellent,33730,55499,sell
Vivo,iQOO 3,25-Feb-20,6.8,128,Excellent,14300,33199,sell
Vivo,iQOO 3,25-Feb-20,6.8,256,Excellent,15420,29800,sell
Vivo,iQOO 7 5G,1-May-21,5.6,128,Excellent,17880,33200,sell
Vivo,iQOO 7 5G,1-May-21,5.6,256,Excellent,19885,37600,sell
Vivo,iQOO 7 Legend 5G,1-May-21,5.6,128,Excellent,22240,36500,sell
Vivo,iQOO 7 Legend 5G,1-May-21,5.6,256,Excellent,24560,40900,sell
Vivo,iQOO 9 5G,23-Feb-22,4.8,128,Excellent,10400,40000,sell
Vivo,iQOO 9 5G,23-Feb-22,4.8,256,Excellent,10940,62599,sell
Vivo,iQOO 9 Pro 5G,23-Feb-22,4.8,256,Excellent,15095,76399,sell
Vivo,iQOO 9 SE 5G,23-Feb-22,4.8,128,Excellent,10500,36899,sell
Vivo,iQOO 9 SE 5G,23-Feb-22,4.8,256,Excellent,11370,49300,sell
Vivo,iQOO 9T 5G,2-Aug-22,4.3,128,Excellent,13420,41299,sell
Vivo,iQOO 9T 5G,2-Aug-22,4.3,256,Excellent,14170,46199,sell
Vivo,iQOO Neo 10,26-May-25,1.5,128,Excellent,19100,36399,sell
Vivo,iQOO Neo 10,26-May-25,1.5,256,Excellent,23250,40899,sell
Vivo,iQOO Neo 10,26-May-25,1.5,512,Excellent,24700,47099,sell
Vivo,iQOO Neo 10R 5G,11-Mar-25,1.7,128,Excellent,16150,29699,sell
Vivo,iQOO Neo 10R 5G,11-Mar-25,1.7,256,Excellent,19190,32899,sell
Vivo,iQOO Neo 6 5G,31-May-22,4.5,128,Excellent,10300,33900,sell
Vivo,iQOO Neo 6 5G,31-May-22,4.5,256,Excellent,10650,38600,sell
Vivo,iQOO Neo 7 5G,16-Feb-23,3.8,128,Excellent,10650,29990,sell
Vivo,iQOO Neo 7 5G,16-Feb-23,3.8,256,Excellent,11010,35990,sell
Vivo,iQOO Neo 7 Pro 5G,4-Jul-23,3.4,128,Excellent,15830,30399,sell
Vivo,iQOO Neo 7 Pro 5G,4-Jul-23,3.4,256,Excellent,16480,33199,sell
Vivo,iQOO Neo 9 Pro 5G,22-Feb-24,2.8,128,Excellent,16290,36999,sell
Vivo,iQOO Neo 9 Pro 5G,22-Feb-24,2.8,256,Excellent,18715,63999,sell
Vivo,iQOO Z10 5G,11-Apr-25,1.6,128,Excellent,15140,23499,sell
Vivo,iQOO Z10 5G,11-Apr-25,1.6,256,Excellent,16200,30299,sell
Vivo,iQOO Z10 Lite 5G,18-Jun-25,1.5,64,Excellent,7170,11399,sell
Vivo,iQOO Z10 Lite 5G,18-Jun-25,1.5,128,Excellent,7625,12899,sell
Vivo,iQOO Z10 Lite 5G,18-Jun-25,1.5,256,Excellent,8650,14699,sell
Vivo,iQOO Z10R 5G,24-Jul-25,1.4,128,Excellent,13680,23499,sell
Vivo,iQOO Z10R 5G,24-Jul-25,1.4,256,Excellent,14560,29199,sell
Vivo,iQOO Z10x 5G,11-Apr-25,1.6,128,Excellent,10265,18999,sell
Vivo,iQOO Z10x 5G,11-Apr-25,1.6,256,Excellent,10930,20499,sell
Vivo,iQOO Z11x 5G,16-Mar-26,0.7,128,Excellent,15965,30999,sell
Vivo,iQOO Z11x 5G,16-Mar-26,0.7,256,Excellent,17100,33999,sell
Vivo,iQOO Z3 5G,8-Jun-21,5.5,128,Excellent,11480,21200,sell
Vivo,iQOO Z3 5G,8-Jun-21,5.5,256,Excellent,13460,24200,sell
Vivo,iQOO Z5 5G,27-Sep-21,5.2,128,Excellent,14700,33899,sell
Vivo,iQOO Z5 5G,27-Sep-21,5.2,256,Excellent,15680,33899,sell
Vivo,iQOO Z6,27-Apr-22,4.6,128,Excellent,5650,19699,sell
Vivo,iQOO Z6 5G,16-Mar-22,4.7,128,Excellent,7630,21500,sell
Vivo,iQOO Z6 Lite 5G,14-Sep-22,4.2,64,Excellent,6480,15299,sell
Vivo,iQOO Z6 Lite 5G,14-Sep-22,4.2,128,Excellent,7380,18399,sell
Vivo,iQOO Z6 Pro 5G,27-Apr-22,4.6,128,Excellent,7770,27899,sell
Vivo,iQOO Z6 Pro 5G,27-Apr-22,4.6,256,Excellent,8420,32300,sell
Vivo,iQOO Z7 5G,21-Mar-23,3.7,128,Excellent,8530,23399,sell
Vivo,iQOO Z7 Pro 5G,31-Aug-23,3.3,128,Excellent,13220,22099,sell
Vivo,iQOO Z7 Pro 5G,31-Aug-23,3.3,256,Excellent,14880,22999,sell
Vivo,iQOO Z7s 5G,22-May-23,3.5,128,Excellent,8115,21099,sell
Vivo,iQOO Z9 5G,12-Mar-24,2.7,128,Excellent,7510,20999,sell
Vivo,iQOO Z9 5G,12-Mar-24,2.7,256,Excellent,7910,22999,sell
Vivo,iQOO Z9 Lite 5G,15-Jul-24,2.4,128,Excellent,7590,15799,sell
Vivo,iQOO Z9s 5G,21-Aug-24,2.3,128,Excellent,12100,29399,sell
Vivo,iQOO Z9s 5G,21-Aug-24,2.3,256,Excellent,12950,26899,sell
Vivo,iQOO Z9s Pro 5G,21-Aug-24,2.3,128,Excellent,12480,32199,sell
Vivo,iQOO Z9s Pro 5G,21-Aug-24,2.3,256,Excellent,13455,29499,sell
Vivo,iQOO Z9x 5G,16-May-24,2.5,128,Excellent,7960,18999,sell
Xiaomi,POCO C3,6-Oct-20,6.2,32,Excellent,4360,9300,sell
Xiaomi,POCO C3,6-Oct-20,6.2,64,Excellent,5170,10500,sell
Xiaomi,POCO C31,30-Sep-21,5.2,32,Excellent,3130,9900,sell
Xiaomi,POCO C31,30-Sep-21,5.2,64,Excellent,3530,11000,sell
Xiaomi,POCO C50,3-Jan-23,3.9,32,Excellent,4345,11699,sell
Xiaomi,POCO C51,7-Apr-23,3.7,64,Excellent,4350,7699,sell
Xiaomi,POCO C51,7-Apr-23,3.7,128,Excellent,4520,12099,sell
Xiaomi,POCO C55,21-Feb-23,3.8,64,Excellent,4680,12299,sell
Xiaomi,POCO C61,26-Mar-24,2.7,64,Excellent,4890,7999,sell
Xiaomi,POCO C61,26-Mar-24,2.7,128,Excellent,5170,9999,sell
Xiaomi,POCO C65,15-Dec-23,3.0,128,Excellent,5215,10399,sell
Xiaomi,POCO C65,15-Dec-23,3.0,256,Excellent,5830,11999,sell
Xiaomi,POCO C71,4-Apr-25,1.7,64,Excellent,4170,7199,sell
Xiaomi,POCO C71,4-Apr-25,1.7,128,Excellent,4560,8519,sell
Xiaomi,POCO C75 5G,17-Dec-24,2.0,64,Excellent,5760,10299,sell
Xiaomi,POCO C75 5G,17-Dec-24,2.0,128,Excellent,6090,9299,sell
Xiaomi,POCO C85 5G,9-Dec-25,1.0,128,Excellent,8450,17299,sell
Xiaomi,POCO C85x,10-Mar-26,0.7,64,Excellent,7680,12299,sell
Xiaomi,POCO C85x,10-Mar-26,0.7,128,Excellent,8160,13399,sell
Xiaomi,POCO F3 GT,23-Jul-21,5.4,128,Excellent,16720,31900,sell
Xiaomi,POCO F3 GT,23-Jul-21,5.4,256,Excellent,18250,35500,sell
Xiaomi,POCO F4 5G,23-Jun-22,4.4,128,Excellent,7010,33900,sell
Xiaomi,POCO F4 5G,23-Jun-22,4.4,256,Excellent,7910,32299,sell
Xiaomi,POCO F5 5G,9-May-23,3.6,256,Excellent,12865,31199,sell
Xiaomi,POCO F6 5G,23-May-24,2.5,256,Excellent,13660,38699,sell
Xiaomi,POCO F6 5G,23-May-24,2.5,512,Excellent,14570,45299,sell
Xiaomi,POCO F7 5G,24-Jun-25,1.4,256,Excellent,19730,34699,sell
Xiaomi,POCO F7 5G,24-Jun-25,1.4,512,Excellent,20240,36999,sell
Xiaomi,POCO M2,8-Sep-20,6.2,64,Excellent,6800,12000,sell
Xiaomi,POCO M2,8-Sep-20,6.2,128,Excellent,7160,14600,sell
Xiaomi,POCO M2 Pro,7-Jul-20,6.4,64,Excellent,8105,13199,sell
Xiaomi,POCO M2 Pro,7-Jul-20,6.4,128,Excellent,8880,16900,sell
Xiaomi,POCO M3,3-Feb-21,5.8,64,Excellent,6115,12300,sell
Xiaomi,POCO M3,3-Feb-21,5.8,128,Excellent,7070,15599,sell
Xiaomi,POCO M3 Pro 5G,8-Jun-21,5.5,64,Excellent,8590,23799,sell
Xiaomi,POCO M3 Pro 5G,8-Jun-21,5.5,128,Excellent,9270,15000,sell
Xiaomi,POCO M4 5G,29-Apr-22,4.6,64,Excellent,5710,14899,sell
Xiaomi,POCO M4 5G,29-Apr-22,4.6,128,Excellent,5970,17599,sell
Xiaomi,POCO M4 Pro,28-Feb-22,4.8,64,Excellent,4610,16600,sell
Xiaomi,POCO M4 Pro,28-Feb-22,4.8,128,Excellent,5275,19600,sell
Xiaomi,POCO M4 Pro 5G,15-Feb-22,4.8,64,Excellent,5760,15200,sell
Xiaomi,POCO M4 Pro 5G,15-Feb-22,4.8,128,Excellent,6835,20800,sell
Xiaomi,POCO M5,5-Sep-22,4.2,64,Excellent,3810,12399,sell
Xiaomi,POCO M5,5-Sep-22,4.2,128,Excellent,4140,13699,sell
Xiaomi,POCO M6 5G,22-Dec-23,2.9,64,Excellent,5690,10699,sell
Xiaomi,POCO M6 5G,22-Dec-23,2.9,128,Excellent,6190,12499,sell
Xiaomi,POCO M6 5G,22-Dec-23,2.9,256,Excellent,6700,17499,sell
Xiaomi,POCO M6 Plus 5G,1-Aug-24,2.3,128,Excellent,6585,13799,sell
Xiaomi,POCO M6 Pro 5G,5-Aug-23,3.3,64,Excellent,6660,12299,sell
Xiaomi,POCO M6 Pro 5G,5-Aug-23,3.3,128,Excellent,8000,13679,sell
Xiaomi,POCO M6 Pro 5G,5-Aug-23,3.3,256,Excellent,9110,18599,sell
Xiaomi,POCO M7 5G,3-Mar-25,1.8,128,Excellent,6555,11899,sell
Xiaomi,POCO M7 Plus 5G,13-Aug-25,1.3,128,Excellent,8580,16999,sell
Xiaomi,POCO M7 Pro 5G,17-Dec-24,2.0,128,Excellent,9030,17999,sell
Xiaomi,POCO M7 Pro 5G,17-Dec-24,2.0,256,Excellent,9690,20599,sell
Xiaomi,POCO M8 5G,13-Jan-26,0.9,128,Excellent,14395,21499,sell
Xiaomi,POCO M8 5G,13-Jan-26,0.9,256,Excellent,15490,23399,sell
Xiaomi,POCO X2,5-Feb-20,6.8,64,Excellent,9390,14900,sell
Xiaomi,POCO X2,5-Feb-20,6.8,128,Excellent,10580,14899,sell
Xiaomi,POCO X2,5-Feb-20,6.8,256,Excellent,11860,17500,sell
Xiaomi,POCO X3,22-Sep-20,6.2,64,Excellent,9570,16000,sell
Xiaomi,POCO X3,22-Sep-20,6.2,128,Excellent,11135,17600,sell
Xiaomi,POCO X3 Pro,30-Mar-21,5.7,128,Excellent,11075,18200,sell
Xiaomi,POCO X4 Pro 5G,28-Mar-22,4.7,64,Excellent,6330,17500,sell
Xiaomi,POCO X4 Pro 5G,28-Mar-22,4.7,128,Excellent,7460,20900,sell
Xiaomi,POCO X5 5G,14-Mar-23,3.7,128,Excellent,9550,17199,sell
Xiaomi,POCO X5 5G,14-Mar-23,3.7,256,Excellent,9880,18099,sell
Xiaomi,POCO X5 Pro 5G,6-Feb-23,3.8,128,Excellent,10340,42599,sell
Xiaomi,POCO X5 Pro 5G,6-Feb-23,3.8,256,Excellent,10620,24999,sell
Xiaomi,POCO X6 5G,11-Jan-24,2.9,256,Excellent,11245,25099,sell
Xiaomi,POCO X6 5G,11-Jan-24,2.9,512,Excellent,12100,26199,sell
Xiaomi,POCO X6 Neo 5G,13-Mar-24,2.7,128,Excellent,8560,17499,sell
Xiaomi,POCO X6 Neo 5G,13-Mar-24,2.7,256,Excellent,9120,23999,sell
Xiaomi,POCO X6 Pro 5G,11-Jan-24,2.9,256,Excellent,14430,29599,sell
Xiaomi,POCO X6 Pro 5G,11-Jan-24,2.9,512,Excellent,14900,31799,sell
Xiaomi,POCO X7 5G,9-Jan-25,1.9,128,Excellent,10720,24499,sell
Xiaomi,POCO X7 5G,9-Jan-25,1.9,256,Excellent,11500,26999,sell
Xiaomi,POCO X7 Pro 5G,9-Jan-25,1.9,256,Excellent,14400,38499,sell
Xiaomi,POCO X8 Pro,17-Mar-26,0.7,256,Excellent,21350,33199,sell
Xiaomi,POCO X8 Pro Max 5G,17-Mar-26,0.7,256,Excellent,27080,53599,sell
Xiaomi,POCO X8 Pro Max 5G,17-Mar-26,0.7,512,Excellent,28500,54299,sell
Xiaomi,Xiaomi Redmi Note 12 5G,5-Jan-23,3.9,256,Excellent,9760,37799,sell
Xiaomi,Xiaomi Redmi Note 12 Pro 5G,5-Jan-23,3.9,256,Excellent,12290,30699,sell
Apple,Apple iPhone 11,10-Sep-19,7.2,64,Excellent,18199,43699,refurb
Apple,Apple iPhone 11,10-Sep-19,7.2,128,Excellent,20699,44999,refurb
Apple,Apple iPhone 11,10-Sep-19,7.2,256,Excellent,22199,64900,refurb
Apple,Apple iPhone 11,10-Sep-19,7.2,64,Fair,16799,43699,refurb
Apple,Apple iPhone 11,10-Sep-19,7.2,128,Fair,19199,44999,refurb
Apple,Apple iPhone 11,10-Sep-19,7.2,256,Fair,20599,64900,refurb
Apple,Apple iPhone 11,10-Sep-19,7.2,64,Good,17499,43699,refurb
Apple,Apple iPhone 11,10-Sep-19,7.2,128,Good,19699,44999,refurb
Apple,Apple iPhone 11,10-Sep-19,7.2,256,Good,21399,64900,refurb
Apple,Apple iPhone 11 Pro,20-Sep-19,7.2,64,Excellent,24499,89899,refurb
Apple,Apple iPhone 11 Pro,20-Sep-19,7.2,256,Excellent,27199,99949,refurb
Apple,Apple iPhone 11 Pro,20-Sep-19,7.2,512,Excellent,29699,117949,refurb
Apple,Apple iPhone 11 Pro,20-Sep-19,7.2,64,Fair,22699,89899,refurb
Apple,Apple iPhone 11 Pro,20-Sep-19,7.2,256,Fair,25199,99949,refurb
Apple,Apple iPhone 11 Pro,20-Sep-19,7.2,512,Fair,27599,117949,refurb
Apple,Apple iPhone 11 Pro,20-Sep-19,7.2,64,Good,23599,89899,refurb
Apple,Apple iPhone 11 Pro,20-Sep-19,7.2,256,Good,26199,99949,refurb
Apple,Apple iPhone 11 Pro,20-Sep-19,7.2,512,Good,28699,117949,refurb
Apple,Apple iPhone 11 Pro Max,20-Sep-19,7.2,64,Excellent,26299,117100,refurb
Apple,Apple iPhone 11 Pro Max,20-Sep-19,7.2,256,Excellent,29499,131900,refurb
Apple,Apple iPhone 11 Pro Max,20-Sep-19,7.2,512,Excellent,32499,150800,refurb
Apple,Apple iPhone 11 Pro Max,20-Sep-19,7.2,64,Fair,24299,117100,refurb
Apple,Apple iPhone 11 Pro Max,20-Sep-19,7.2,256,Fair,27299,131900,refurb
Apple,Apple iPhone 11 Pro Max,20-Sep-19,7.2,512,Fair,29899,150800,refurb
Apple,Apple iPhone 11 Pro Max,20-Sep-19,7.2,64,Good,25299,117100,refurb
Apple,Apple iPhone 11 Pro Max,20-Sep-19,7.2,256,Good,28399,131900,refurb
Apple,Apple iPhone 11 Pro Max,20-Sep-19,7.2,512,Good,31199,150800,refurb
Apple,Apple iPhone 12,13-Oct-20,6.1,64,Excellent,24099,57299,refurb
Apple,Apple iPhone 12,13-Oct-20,6.1,128,Excellent,26199,60599,refurb
Apple,Apple iPhone 12,13-Oct-20,6.1,256,Excellent,29499,69990,refurb
Apple,Apple iPhone 12,13-Oct-20,6.1,64,Fair,22299,57299,refurb
Apple,Apple iPhone 12,13-Oct-20,6.1,128,Fair,24199,60599,refurb
Apple,Apple iPhone 12,13-Oct-20,6.1,256,Fair,27299,69990,refurb
Apple,Apple iPhone 12,13-Oct-20,6.1,64,Good,23199,57299,refurb
Apple,Apple iPhone 12,13-Oct-20,6.1,128,Good,25199,60599,refurb
Apple,Apple iPhone 12,13-Oct-20,6.1,256,Good,28399,69990,refurb
Apple,Apple iPhone 12 Pro,13-Oct-20,6.1,128,Excellent,37799,82199,refurb
Apple,Apple iPhone 12 Pro,13-Oct-20,6.1,256,Excellent,38999,88999,refurb
Apple,Apple iPhone 12 Pro,13-Oct-20,6.1,512,Excellent,40899,129990,refurb
Apple,Apple iPhone 12 Pro,13-Oct-20,6.1,128,Fair,34899,82199,refurb
Apple,Apple iPhone 12 Pro,13-Oct-20,6.1,256,Fair,35999,88999,refurb
Apple,Apple iPhone 12 Pro,13-Oct-20,6.1,512,Fair,37799,129990,refurb
Apple,Apple iPhone 12 Pro,13-Oct-20,6.1,128,Good,36299,82199,refurb
Apple,Apple iPhone 12 Pro,13-Oct-20,6.1,256,Good,37499,88999,refurb
Apple,Apple iPhone 12 Pro,13-Oct-20,6.1,512,Good,39499,129990,refurb
Apple,Apple iPhone 12 Pro Max,13-Oct-20,6.1,128,Excellent,40599,93599,refurb
Apple,Apple iPhone 12 Pro Max,13-Oct-20,6.1,256,Excellent,44199,99299,refurb
Apple,Apple iPhone 12 Pro Max,13-Oct-20,6.1,512,Excellent,45399,149900,refurb
Apple,Apple iPhone 12 Pro Max,13-Oct-20,6.1,128,Fair,37799,93599,refurb
Apple,Apple iPhone 12 Pro Max,13-Oct-20,6.1,256,Fair,40799,99299,refurb
Apple,Apple iPhone 12 Pro Max,13-Oct-20,6.1,512,Fair,41899,149900,refurb
Apple,Apple iPhone 12 Pro Max,13-Oct-20,6.1,128,Good,39299,93599,refurb
Apple,Apple iPhone 12 Pro Max,13-Oct-20,6.1,256,Good,42499,99299,refurb
Apple,Apple iPhone 12 Pro Max,13-Oct-20,6.1,512,Good,43599,149900,refurb
Apple,Apple iPhone 12 mini,13-Oct-20,6.1,64,Excellent,21299,56999,refurb
Apple,Apple iPhone 12 mini,13-Oct-20,6.1,128,Excellent,25499,69900,refurb
Apple,Apple iPhone 12 mini,13-Oct-20,6.1,256,Excellent,28499,69900,refurb
Apple,Apple iPhone 12 mini,13-Oct-20,6.1,64,Fair,19699,56999,refurb
Apple,Apple iPhone 12 mini,13-Oct-20,6.1,128,Fair,23599,69900,refurb
Apple,Apple iPhone 12 mini,13-Oct-20,6.1,256,Fair,26299,69900,refurb
Apple,Apple iPhone 12 mini,13-Oct-20,6.1,64,Good,20499,56999,refurb
Apple,Apple iPhone 12 mini,13-Oct-20,6.1,128,Good,24499,69900,refurb
Apple,Apple iPhone 12 mini,13-Oct-20,6.1,256,Good,27399,69900,refurb
Apple,Apple iPhone 13,17-Sep-21,5.2,128,Excellent,32899,59900,refurb
Apple,Apple iPhone 13,17-Sep-21,5.2,256,Excellent,35899,69900,refurb
Apple,Apple iPhone 13,17-Sep-21,5.2,512,Excellent,39799,89900,refurb
Apple,Apple iPhone 13,17-Sep-21,5.2,128,Fair,30399,59900,refurb
Apple,Apple iPhone 13,17-Sep-21,5.2,256,Fair,33199,69900,refurb
Apple,Apple iPhone 13,17-Sep-21,5.2,512,Fair,36799,89900,refurb
Apple,Apple iPhone 13,17-Sep-21,5.2,128,Good,31599,59900,refurb
Apple,Apple iPhone 13,17-Sep-21,5.2,256,Good,34499,69900,refurb
Apple,Apple iPhone 13,17-Sep-21,5.2,512,Good,38299,89900,refurb
Apple,Apple iPhone 13 Pro,14-Sep-21,5.2,128,Excellent,48399,108599,refurb
Apple,Apple iPhone 13 Pro,14-Sep-21,5.2,256,Excellent,51099,129900,refurb
Apple,Apple iPhone 13 Pro,14-Sep-21,5.2,512,Excellent,53599,149900,refurb
Apple,Apple iPhone 13 Pro,14-Sep-21,5.2,1024,Excellent,56799,169900,refurb
Apple,Apple iPhone 13 Pro,14-Sep-21,5.2,128,Fair,44699,108599,refurb
Apple,Apple iPhone 13 Pro,14-Sep-21,5.2,256,Fair,47299,129900,refurb
Apple,Apple iPhone 13 Pro,14-Sep-21,5.2,512,Fair,48699,149900,refurb
Apple,Apple iPhone 13 Pro,14-Sep-21,5.2,1024,Fair,52399,169900,refurb
Apple,Apple iPhone 13 Pro,14-Sep-21,5.2,128,Good,46499,108599,refurb
Apple,Apple iPhone 13 Pro,14-Sep-21,5.2,256,Good,49199,129900,refurb
Apple,Apple iPhone 13 Pro,14-Sep-21,5.2,512,Good,50699,149900,refurb
Apple,Apple iPhone 13 Pro,14-Sep-21,5.2,1024,Good,53799,169900,refurb
Apple,Apple iPhone 13 Pro Max,14-Sep-21,5.2,128,Excellent,52299,120299,refurb
Apple,Apple iPhone 13 Pro Max,14-Sep-21,5.2,256,Excellent,55199,131699,refurb
Apple,Apple iPhone 13 Pro Max,14-Sep-21,5.2,512,Excellent,57999,151900,refurb
Apple,Apple iPhone 13 Pro Max,14-Sep-21,5.2,1024,Excellent,61799,179900,refurb
Apple,Apple iPhone 13 Pro Max,14-Sep-21,5.2,128,Fair,49099,120299,refurb
Apple,Apple iPhone 13 Pro Max,14-Sep-21,5.2,256,Fair,50899,131699,refurb
Apple,Apple iPhone 13 Pro Max,14-Sep-21,5.2,512,Fair,52699,151900,refurb
Apple,Apple iPhone 13 Pro Max,14-Sep-21,5.2,1024,Fair,57199,179900,refurb
Apple,Apple iPhone 13 Pro Max,14-Sep-21,5.2,128,Good,50999,120299,refurb
Apple,Apple iPhone 13 Pro Max,14-Sep-21,5.2,256,Good,52199,131699,refurb
Apple,Apple iPhone 13 Pro Max,14-Sep-21,5.2,512,Good,54899,151900,refurb
Apple,Apple iPhone 13 Pro Max,14-Sep-21,5.2,1024,Good,59199,179900,refurb
Apple,Apple iPhone 13 mini,14-Sep-21,5.2,128,Excellent,32299,70399,refurb
Apple,Apple iPhone 13 mini,14-Sep-21,5.2,256,Excellent,35499,74900,refurb
Apple,Apple iPhone 13 mini,14-Sep-21,5.2,512,Excellent,38399,88990,refurb
Apple,Apple iPhone 13 mini,14-Sep-21,5.2,128,Fair,29699,70399,refurb
Apple,Apple iPhone 13 mini,14-Sep-21,5.2,256,Fair,32799,74900,refurb
Apple,Apple iPhone 13 mini,14-Sep-21,5.2,512,Fair,35499,88990,refurb
Apple,Apple iPhone 13 mini,14-Sep-21,5.2,128,Good,30999,70399,refurb
Apple,Apple iPhone 13 mini,14-Sep-21,5.2,256,Good,34099,74900,refurb
Apple,Apple iPhone 13 mini,14-Sep-21,5.2,512,Good,36899,88990,refurb
Apple,Apple iPhone 14,7-Sep-22,4.2,128,Excellent,36599,59900,refurb
Apple,Apple iPhone 14,7-Sep-22,4.2,256,Excellent,39799,69900,refurb
Apple,Apple iPhone 14,7-Sep-22,4.2,512,Excellent,44999,89900,refurb
Apple,Apple iPhone 14,7-Sep-22,4.2,128,Fair,33799,59900,refurb
Apple,Apple iPhone 14,7-Sep-22,4.2,256,Fair,37299,69900,refurb
Apple,Apple iPhone 14,7-Sep-22,4.2,512,Fair,41499,89900,refurb
Apple,Apple iPhone 14,7-Sep-22,4.2,128,Good,35199,59900,refurb
Apple,Apple iPhone 14,7-Sep-22,4.2,256,Good,38499,69900,refurb
Apple,Apple iPhone 14,7-Sep-22,4.2,512,Good,43099,89900,refurb
Apple,Apple iPhone 14 Plus,7-Sep-22,4.2,128,Excellent,42199,79900,refurb
Apple,Apple iPhone 14 Plus,7-Sep-22,4.2,256,Excellent,45099,89900,refurb
Apple,Apple iPhone 14 Plus,7-Sep-22,4.2,512,Excellent,50899,109900,refurb
Apple,Apple iPhone 14 Plus,7-Sep-22,4.2,128,Fair,39299,79900,refurb
Apple,Apple iPhone 14 Plus,7-Sep-22,4.2,256,Fair,41099,89900,refurb
Apple,Apple iPhone 14 Plus,7-Sep-22,4.2,512,Fair,47099,109900,refurb
Apple,Apple iPhone 14 Plus,7-Sep-22,4.2,128,Good,40599,79900,refurb
Apple,Apple iPhone 14 Plus,7-Sep-22,4.2,256,Good,43299,89900,refurb
Apple,Apple iPhone 14 Plus,7-Sep-22,4.2,512,Good,48999,109900,refurb
Apple,Apple iPhone 14 Pro,7-Sep-22,4.2,128,Excellent,58899,119900,refurb
Apple,Apple iPhone 14 Pro,7-Sep-22,4.2,256,Excellent,61699,139900,refurb
Apple,Apple iPhone 14 Pro,7-Sep-22,4.2,512,Excellent,66099,159900,refurb
Apple,Apple iPhone 14 Pro,7-Sep-22,4.2,1024,Excellent,68899,179900,refurb
Apple,Apple iPhone 14 Pro,7-Sep-22,4.2,128,Fair,54399,119900,refurb
Apple,Apple iPhone 14 Pro,7-Sep-22,4.2,256,Fair,57099,139900,refurb
Apple,Apple iPhone 14 Pro,7-Sep-22,4.2,512,Fair,60999,159900,refurb
Apple,Apple iPhone 14 Pro,7-Sep-22,4.2,1024,Fair,63099,179900,refurb
Apple,Apple iPhone 14 Pro,7-Sep-22,4.2,128,Good,56599,119900,refurb
Apple,Apple iPhone 14 Pro,7-Sep-22,4.2,256,Good,59199,139900,refurb
Apple,Apple iPhone 14 Pro,7-Sep-22,4.2,512,Good,62999,159900,refurb
Apple,Apple iPhone 14 Pro,7-Sep-22,4.2,1024,Good,65199,179900,refurb
Apple,Apple iPhone 14 Pro Max,7-Sep-22,4.2,128,Excellent,61599,134900,refurb
Apple,Apple iPhone 14 Pro Max,7-Sep-22,4.2,256,Excellent,66099,144900,refurb
Apple,Apple iPhone 14 Pro Max,7-Sep-22,4.2,512,Excellent,70099,164900,refurb
Apple,Apple iPhone 14 Pro Max,7-Sep-22,4.2,1024,Excellent,74399,184900,refurb
Apple,Apple iPhone 14 Pro Max,7-Sep-22,4.2,128,Fair,56999,134900,refurb
Apple,Apple iPhone 14 Pro Max,7-Sep-22,4.2,256,Fair,60999,144900,refurb
Apple,Apple iPhone 14 Pro Max,7-Sep-22,4.2,512,Fair,64699,164900,refurb
Apple,Apple iPhone 14 Pro Max,7-Sep-22,4.2,1024,Fair,68699,184900,refurb
Apple,Apple iPhone 14 Pro Max,7-Sep-22,4.2,128,Good,59199,134900,refurb
Apple,Apple iPhone 14 Pro Max,7-Sep-22,4.2,256,Good,63499,144900,refurb
Apple,Apple iPhone 14 Pro Max,7-Sep-22,4.2,512,Good,67399,164900,refurb
Apple,Apple iPhone 14 Pro Max,7-Sep-22,4.2,1024,Good,71399,184900,refurb
Apple,Apple iPhone 15,12-Sep-23,3.2,128,Excellent,48099,74900,refurb
Apple,Apple iPhone 15,12-Sep-23,3.2,256,Excellent,53299,84900,refurb
Apple,Apple iPhone 15,12-Sep-23,3.2,512,Excellent,59899,89900,refurb
Apple,Apple iPhone 15,12-Sep-23,3.2,128,Fair,44699,74900,refurb
Apple,Apple iPhone 15,12-Sep-23,3.2,256,Fair,49199,84900,refurb
Apple,Apple iPhone 15,12-Sep-23,3.2,512,Fair,55799,89900,refurb
Apple,Apple iPhone 15,12-Sep-23,3.2,128,Good,46399,74900,refurb
Apple,Apple iPhone 15,12-Sep-23,3.2,256,Good,51299,84900,refurb
Apple,Apple iPhone 15,12-Sep-23,3.2,512,Good,57599,89900,refurb
Apple,Apple iPhone 15 Plus,12-Sep-23,3.2,128,Excellent,52299,69900,refurb
Apple,Apple iPhone 15 Plus,12-Sep-23,3.2,256,Excellent,57499,79900,refurb
Apple,Apple iPhone 15 Plus,12-Sep-23,3.2,512,Excellent,62899,99900,refurb
Apple,Apple iPhone 15 Plus,12-Sep-23,3.2,128,Fair,48499,69900,refurb
Apple,Apple iPhone 15 Plus,12-Sep-23,3.2,256,Fair,53199,79900,refurb
Apple,Apple iPhone 15 Plus,12-Sep-23,3.2,512,Fair,58199,99900,refurb
Apple,Apple iPhone 15 Plus,12-Sep-23,3.2,128,Good,50299,69900,refurb
Apple,Apple iPhone 15 Plus,12-Sep-23,3.2,256,Good,55299,79900,refurb
Apple,Apple iPhone 15 Plus,12-Sep-23,3.2,512,Good,60399,99900,refurb
Apple,Apple iPhone 15 Pro,12-Sep-23,3.2,128,Excellent,68399,134900,refurb
Apple,Apple iPhone 15 Pro,12-Sep-23,3.2,256,Excellent,72899,144900,refurb
Apple,Apple iPhone 15 Pro,12-Sep-23,3.2,512,Excellent,78799,164900,refurb
Apple,Apple iPhone 15 Pro,12-Sep-23,3.2,1024,Excellent,87499,184900,refurb
Apple,Apple iPhone 15 Pro,12-Sep-23,3.2,128,Fair,63099,134900,refurb
Apple,Apple iPhone 15 Pro,12-Sep-23,3.2,256,Fair,67199,144900,refurb
Apple,Apple iPhone 15 Pro,12-Sep-23,3.2,512,Fair,72699,164900,refurb
Apple,Apple iPhone 15 Pro,12-Sep-23,3.2,1024,Fair,80699,184900,refurb
Apple,Apple iPhone 15 Pro,12-Sep-23,3.2,128,Good,65599,134900,refurb
Apple,Apple iPhone 15 Pro,12-Sep-23,3.2,256,Good,69999,144900,refurb
Apple,Apple iPhone 15 Pro,12-Sep-23,3.2,512,Good,75699,164900,refurb
Apple,Apple iPhone 15 Pro,12-Sep-23,3.2,1024,Good,83999,184900,refurb
Apple,Apple iPhone 15 Pro Max,12-Sep-23,3.2,256,Excellent,76599,159900,refurb
Apple,Apple iPhone 15 Pro Max,12-Sep-23,3.2,512,Excellent,81499,179900,refurb
Apple,Apple iPhone 15 Pro Max,12-Sep-23,3.2,1024,Excellent,94099,199900,refurb
Apple,Apple iPhone 15 Pro Max,12-Sep-23,3.2,256,Fair,70799,159900,refurb
Apple,Apple iPhone 15 Pro Max,12-Sep-23,3.2,512,Fair,75199,179900,refurb
Apple,Apple iPhone 15 Pro Max,12-Sep-23,3.2,1024,Fair,86799,199900,refurb
Apple,Apple iPhone 15 Pro Max,12-Sep-23,3.2,256,Good,73699,159900,refurb
Apple,Apple iPhone 15 Pro Max,12-Sep-23,3.2,512,Good,78299,179900,refurb
Apple,Apple iPhone 15 Pro Max,12-Sep-23,3.2,1024,Good,90399,199900,refurb
Apple,Apple iPhone 16,9-Sep-24,2.2,128,Excellent,61199,89900,refurb
Apple,Apple iPhone 16,9-Sep-24,2.2,256,Excellent,68299,99900,refurb
Apple,Apple iPhone 16,9-Sep-24,2.2,512,Excellent,78199,109900,refurb
Apple,Apple iPhone 16,9-Sep-24,2.2,128,Fair,56799,89900,refurb
Apple,Apple iPhone 16,9-Sep-24,2.2,256,Fair,62999,99900,refurb
Apple,Apple iPhone 16,9-Sep-24,2.2,512,Fair,72099,109900,refurb
Apple,Apple iPhone 16,9-Sep-24,2.2,128,Good,58999,89900,refurb
Apple,Apple iPhone 16,9-Sep-24,2.2,256,Good,65599,99900,refurb
Apple,Apple iPhone 16,9-Sep-24,2.2,512,Good,75099,109900,refurb
Apple,Apple iPhone 16 Plus,9-Sep-24,2.2,128,Excellent,63699,79900,refurb
Apple,Apple iPhone 16 Plus,9-Sep-24,2.2,256,Excellent,72899,89900,refurb
Apple,Apple iPhone 16 Plus,9-Sep-24,2.2,512,Excellent,81199,109900,refurb
Apple,Apple iPhone 16 Plus,9-Sep-24,2.2,128,Fair,59099,79900,refurb
Apple,Apple iPhone 16 Plus,9-Sep-24,2.2,256,Fair,67199,89900,refurb
Apple,Apple iPhone 16 Plus,9-Sep-24,2.2,512,Fair,75199,109900,refurb
Apple,Apple iPhone 16 Plus,9-Sep-24,2.2,128,Good,61399,79900,refurb
Apple,Apple iPhone 16 Plus,9-Sep-24,2.2,256,Good,68799,89900,refurb
Apple,Apple iPhone 16 Plus,9-Sep-24,2.2,512,Good,78299,109900,refurb
Apple,Apple iPhone 16 Pro,9-Sep-24,2.2,128,Excellent,80099,109900,refurb
Apple,Apple iPhone 16 Pro,9-Sep-24,2.2,256,Excellent,86699,119900,refurb
Apple,Apple iPhone 16 Pro,9-Sep-24,2.2,512,Excellent,91999,139900,refurb
Apple,Apple iPhone 16 Pro,9-Sep-24,2.2,1024,Excellent,104799,159900,refurb
Apple,Apple iPhone 16 Pro,9-Sep-24,2.2,128,Fair,73899,109900,refurb
Apple,Apple iPhone 16 Pro,9-Sep-24,2.2,256,Fair,79999,119900,refurb
Apple,Apple iPhone 16 Pro,9-Sep-24,2.2,512,Fair,84899,139900,refurb
Apple,Apple iPhone 16 Pro,9-Sep-24,2.2,1024,Fair,96699,159900,refurb
Apple,Apple iPhone 16 Pro,9-Sep-24,2.2,128,Good,76899,109900,refurb
Apple,Apple iPhone 16 Pro,9-Sep-24,2.2,256,Good,83299,119900,refurb
Apple,Apple iPhone 16 Pro,9-Sep-24,2.2,512,Good,88399,139900,refurb
Apple,Apple iPhone 16 Pro,9-Sep-24,2.2,1024,Good,100699,159900,refurb
Apple,Apple iPhone 16 Pro Max,9-Sep-24,2.2,256,Excellent,94099,134900,refurb
Apple,Apple iPhone 16 Pro Max,9-Sep-24,2.2,512,Excellent,101099,154900,refurb
Apple,Apple iPhone 16 Pro Max,9-Sep-24,2.2,1024,Excellent,113999,174900,refurb
Apple,Apple iPhone 16 Pro Max,9-Sep-24,2.2,256,Fair,86799,134900,refurb
Apple,Apple iPhone 16 Pro Max,9-Sep-24,2.2,512,Fair,93299,154900,refurb
Apple,Apple iPhone 16 Pro Max,9-Sep-24,2.2,1024,Fair,105199,174900,refurb
Apple,Apple iPhone 16 Pro Max,9-Sep-24,2.2,256,Good,90399,134900,refurb
Apple,Apple iPhone 16 Pro Max,9-Sep-24,2.2,512,Good,97099,154900,refurb
Apple,Apple iPhone 16 Pro Max,9-Sep-24,2.2,1024,Good,109499,174900,refurb
Apple,Apple iPhone 16e,19-Feb-25,1.8,128,Excellent,46199,59900,refurb
Apple,Apple iPhone 16e,19-Feb-25,1.8,256,Excellent,52499,69900,refurb
Apple,Apple iPhone 16e,19-Feb-25,1.8,512,Excellent,60799,89900,refurb
Apple,Apple iPhone 16e,19-Feb-25,1.8,128,Fair,42699,59900,refurb
Apple,Apple iPhone 16e,19-Feb-25,1.8,256,Fair,48499,69900,refurb
Apple,Apple iPhone 16e,19-Feb-25,1.8,512,Fair,56399,89900,refurb
Apple,Apple iPhone 16e,19-Feb-25,1.8,128,Good,44399,59900,refurb
Apple,Apple iPhone 16e,19-Feb-25,1.8,256,Good,49999,69900,refurb
Apple,Apple iPhone 16e,19-Feb-25,1.8,512,Good,58249,89900,refurb
Apple,Apple iPhone 17,9-Sep-25,1.2,256,Excellent,78599,99900,refurb
Apple,Apple iPhone 17,9-Sep-25,1.2,512,Excellent,92399,124900,refurb
Apple,Apple iPhone 17,9-Sep-25,1.2,256,Fair,72499,99900,refurb
Apple,Apple iPhone 17,9-Sep-25,1.2,512,Fair,85299,124900,refurb
Apple,Apple iPhone 17,9-Sep-25,1.2,256,Good,75499,99900,refurb
Apple,Apple iPhone 17,9-Sep-25,1.2,512,Good,88699,124900,refurb
Apple,Apple iPhone 17 Pro,9-Sep-25,1.2,256,Excellent,108399,134900,refurb
Apple,Apple iPhone 17 Pro,9-Sep-25,1.2,512,Excellent,124299,154900,refurb
Apple,Apple iPhone 17 Pro,9-Sep-25,1.2,1024,Excellent,140199,174900,refurb
Apple,Apple iPhone 17 Pro,9-Sep-25,1.2,256,Fair,99599,134900,refurb
Apple,Apple iPhone 17 Pro,9-Sep-25,1.2,512,Fair,114699,154900,refurb
Apple,Apple iPhone 17 Pro,9-Sep-25,1.2,1024,Fair,129299,174900,refurb
Apple,Apple iPhone 17 Pro,9-Sep-25,1.2,256,Good,103999,134900,refurb
Apple,Apple iPhone 17 Pro,9-Sep-25,1.2,512,Good,118999,154900,refurb
Apple,Apple iPhone 17 Pro,9-Sep-25,1.2,1024,Good,134899,174900,refurb
Apple,Apple iPhone 17 Pro Max,9-Sep-25,1.2,256,Excellent,120199,149900,refurb
Apple,Apple iPhone 17 Pro Max,9-Sep-25,1.2,512,Excellent,136499,169900,refurb
Apple,Apple iPhone 17 Pro Max,9-Sep-25,1.2,1024,Excellent,152399,189900,refurb
Apple,Apple iPhone 17 Pro Max,9-Sep-25,1.2,2048,Excellent,195499,229900,refurb
Apple,Apple iPhone 17 Pro Max,9-Sep-25,1.2,256,Fair,110999,149900,refurb
Apple,Apple iPhone 17 Pro Max,9-Sep-25,1.2,512,Fair,125699,169900,refurb
Apple,Apple iPhone 17 Pro Max,9-Sep-25,1.2,1024,Fair,140299,189900,refurb
Apple,Apple iPhone 17 Pro Max,9-Sep-25,1.2,2048,Fair,180599,229900,refurb
Apple,Apple iPhone 17 Pro Max,9-Sep-25,1.2,256,Good,115699,149900,refurb
Apple,Apple iPhone 17 Pro Max,9-Sep-25,1.2,512,Good,129899,169900,refurb
Apple,Apple iPhone 17 Pro Max,9-Sep-25,1.2,1024,Good,146299,189900,refurb
Apple,Apple iPhone 17 Pro Max,9-Sep-25,1.2,2048,Good,187999,229900,refurb
Apple,Apple iPhone 17e,2-Mar-26,0.8,256,Excellent,57299,64900,refurb
Apple,Apple iPhone 17e,2-Mar-26,0.8,512,Excellent,69099,84900,refurb
Apple,Apple iPhone 17e,2-Mar-26,0.8,256,Fair,52799,64900,refurb
Apple,Apple iPhone 17e,2-Mar-26,0.8,512,Fair,63899,84900,refurb
Apple,Apple iPhone 17e,2-Mar-26,0.8,256,Good,54999,64900,refurb
Apple,Apple iPhone 17e,2-Mar-26,0.8,512,Good,66499,84900,refurb
Apple,Apple iPhone 18 Pro,9-Sep-26,0.2,256,Excellent,147299,164900,refurb
Apple,Apple iPhone 18 Pro,9-Sep-26,0.2,512,Excellent,168499,189900,refurb
Apple,Apple iPhone 18 Pro,9-Sep-26,0.2,256,Fair,136799,164900,refurb
Apple,Apple iPhone 18 Pro,9-Sep-26,0.2,512,Fair,156999,189900,refurb
Apple,Apple iPhone 18 Pro,9-Sep-26,0.2,256,Good,141399,164900,refurb
Apple,Apple iPhone 18 Pro Max,9-Sep-26,0.2,256,Excellent,159799,255499,refurb
Apple,Apple iPhone 18 Pro Max,9-Sep-26,0.2,256,Fair,148599,255499,refurb
Apple,Apple iPhone 18 Pro Max,9-Sep-26,0.2,256,Good,153599,255499,refurb
Apple,Apple iPhone Air,9-Sep-25,1.2,256,Excellent,78599,119900,refurb
Apple,Apple iPhone Air,9-Sep-25,1.2,512,Excellent,101699,139900,refurb
Apple,Apple iPhone Air,9-Sep-25,1.2,1024,Excellent,117999,159900,refurb
Apple,Apple iPhone Air,9-Sep-25,1.2,256,Fair,72799,119900,refurb
Apple,Apple iPhone Air,9-Sep-25,1.2,512,Fair,94199,139900,refurb
Apple,Apple iPhone Air,9-Sep-25,1.2,1024,Fair,109099,159900,refurb
Apple,Apple iPhone Air,9-Sep-25,1.2,256,Good,75799,119900,refurb
Apple,Apple iPhone Air,9-Sep-25,1.2,512,Good,97999,139900,refurb
Apple,Apple iPhone Air,9-Sep-25,1.2,1024,Good,113799,159900,refurb
Apple,Apple iPhone SE 2020,15-Apr-20,6.6,64,Excellent,16599,39900,refurb
Apple,Apple iPhone SE 2020,15-Apr-20,6.6,128,Excellent,17999,27799,refurb
Apple,Apple iPhone SE 2020,15-Apr-20,6.6,256,Excellent,19699,54900,refurb
Apple,Apple iPhone SE 2020,15-Apr-20,6.6,64,Fair,15399,39900,refurb
Apple,Apple iPhone SE 2020,15-Apr-20,6.6,128,Fair,16699,27799,refurb
Apple,Apple iPhone SE 2020,15-Apr-20,6.6,256,Fair,18499,54900,refurb
Apple,Apple iPhone SE 2020,15-Apr-20,6.6,64,Good,15999,39900,refurb
Apple,Apple iPhone SE 2020,15-Apr-20,6.6,128,Good,17299,27799,refurb
Apple,Apple iPhone SE 2020,15-Apr-20,6.6,256,Good,19199,54900,refurb
Apple,Apple iPhone SE 2022,11-Mar-22,4.7,64,Excellent,23999,47900,refurb
Apple,Apple iPhone SE 2022,11-Mar-22,4.7,128,Excellent,26599,52900,refurb
Apple,Apple iPhone SE 2022,11-Mar-22,4.7,256,Excellent,28699,62900,refurb
Apple,Apple iPhone SE 2022,11-Mar-22,4.7,64,Fair,22199,47900,refurb
Apple,Apple iPhone SE 2022,11-Mar-22,4.7,128,Fair,24599,52900,refurb
Apple,Apple iPhone SE 2022,11-Mar-22,4.7,256,Fair,26499,62900,refurb
Apple,Apple iPhone SE 2022,11-Mar-22,4.7,64,Good,23099,47900,refurb
Apple,Apple iPhone SE 2022,11-Mar-22,4.7,128,Good,25599,52900,refurb
Apple,Apple iPhone SE 2022,11-Mar-22,4.7,256,Good,27599,62900,refurb
Google,Google Pixel 10,20-Aug-25,1.3,256,Excellent,57299,86499,refurb
Google,Google Pixel 10,20-Aug-25,1.3,256,Fair,52999,86499,refurb
Google,Google Pixel 10,20-Aug-25,1.3,256,Good,55099,86499,refurb
Google,Google Pixel 10 Pro,20-Aug-25,1.3,256,Excellent,79199,118899,refurb
Google,Google Pixel 10 Pro,20-Aug-25,1.3,256,Fair,73099,118899,refurb
Google,Google Pixel 10 Pro,20-Aug-25,1.3,256,Good,76099,118899,refurb
Google,Google Pixel 10 Pro Fold,20-Aug-25,1.3,256,Excellent,116099,160299,refurb
Google,Google Pixel 10 Pro Fold,20-Aug-25,1.3,256,Good,114799,160299,refurb
Google,Google Pixel 10 Pro XL,20-Aug-25,1.3,256,Excellent,89299,139999,refurb
Google,Google Pixel 10 Pro XL,20-Aug-25,1.3,256,Fair,82499,139999,refurb
Google,Google Pixel 10 Pro XL,20-Aug-25,1.3,256,Good,84799,139999,refurb
Google,Google Pixel 10a,18-Feb-26,0.8,256,Excellent,39699,46099,refurb
Google,Google Pixel 10a,18-Feb-26,0.8,256,Fair,37099,46099,refurb
Google,Google Pixel 10a,18-Feb-26,0.8,256,Good,38599,46099,refurb
Google,Google Pixel 11,12-Aug-26,0.3,256,Excellent,67399,93799,refurb
Google,Google Pixel 11,12-Aug-26,0.3,512,Excellent,77599,121099,refurb
Google,Google Pixel 11,12-Aug-26,0.3,256,Fair,61799,93799,refurb
Google,Google Pixel 11,12-Aug-26,0.3,256,Good,64299,93799,refurb
Google,Google Pixel 11,12-Aug-26,0.3,512,Good,72699,121099,refurb
Google,Google Pixel 11 Pro,12-Aug-26,0.3,256,Excellent,98599,151999,refurb
Google,Google Pixel 4A,3-Aug-20,6.3,128,Excellent,19799,22499,refurb
Google,Google Pixel 4A,3-Aug-20,6.3,128,Fair,19199,22499,refurb
Google,Google Pixel 4A,3-Aug-20,6.3,128,Good,19799,22499,refurb
Google,Google Pixel 4A 5G,30-Sep-20,6.2,128,Excellent,19099,25099,refurb
Google,Google Pixel 4A 5G,30-Sep-20,6.2,128,Good,18399,25099,refurb
Google,Google Pixel 5,30-Sep-20,6.2,128,Excellent,30099,58099,refurb
Google,Google Pixel 5,30-Sep-20,6.2,128,Fair,27899,58099,refurb
Google,Google Pixel 5,30-Sep-20,6.2,128,Good,28999,58099,refurb
Google,Google Pixel 5a 5G,17-Aug-21,5.3,128,Excellent,15899,39299,refurb
Google,Google Pixel 5a 5G,17-Aug-21,5.3,128,Good,15399,39299,refurb
Google,Google Pixel 6,19-Oct-21,5.1,128,Excellent,19799,62899,refurb
Google,Google Pixel 6,19-Oct-21,5.1,128,Fair,19399,62899,refurb
Google,Google Pixel 6,19-Oct-21,5.1,128,Good,19799,62899,refurb
Google,Google Pixel 6a,21-Jul-22,4.4,128,Excellent,19599,43999,refurb
Google,Google Pixel 6a,21-Jul-22,4.4,128,Fair,18199,43999,refurb
Google,Google Pixel 6a,21-Jul-22,4.4,128,Good,18899,43999,refurb
Google,Google Pixel 7,6-Oct-22,4.2,128,Excellent,23999,58199,refurb
Google,Google Pixel 7,6-Oct-22,4.2,256,Excellent,27899,60999,refurb
Google,Google Pixel 7,6-Oct-22,4.2,128,Fair,22199,58199,refurb
Google,Google Pixel 7,6-Oct-22,4.2,256,Fair,25899,60999,refurb
Google,Google Pixel 7,6-Oct-22,4.2,128,Good,23099,58199,refurb
Google,Google Pixel 7,6-Oct-22,4.2,256,Good,26899,60999,refurb
Google,Google Pixel 7 Pro,6-Oct-22,4.2,128,Excellent,31999,69999,refurb
Google,Google Pixel 7 Pro,6-Oct-22,4.2,256,Excellent,34399,114399,refurb
Google,Google Pixel 7 Pro,6-Oct-22,4.2,512,Excellent,37599,47499,refurb
Google,Google Pixel 7 Pro,6-Oct-22,4.2,128,Fair,29499,69999,refurb
Google,Google Pixel 7 Pro,6-Oct-22,4.2,256,Fair,31899,114399,refurb
Google,Google Pixel 7 Pro,6-Oct-22,4.2,512,Fair,34799,47499,refurb
Google,Google Pixel 7 Pro,6-Oct-22,4.2,128,Good,30699,69999,refurb
Google,Google Pixel 7 Pro,6-Oct-22,4.2,256,Good,33099,114399,refurb
Google,Google Pixel 7 Pro,6-Oct-22,4.2,512,Good,36199,47499,refurb
Google,Google Pixel 7a,11-May-23,3.6,128,Excellent,25499,45099,refurb
Google,Google Pixel 7a,11-May-23,3.6,128,Fair,23699,45099,refurb
Google,Google Pixel 7a,11-May-23,3.6,128,Good,24599,45099,refurb
Google,Google Pixel 8,4-Oct-23,3.2,128,Excellent,32599,79499,refurb
Google,Google Pixel 8,4-Oct-23,3.2,256,Excellent,35599,80799,refurb
Google,Google Pixel 8,4-Oct-23,3.2,128,Fair,30099,79499,refurb
Google,Google Pixel 8,4-Oct-23,3.2,256,Fair,32999,80799,refurb
Google,Google Pixel 8,4-Oct-23,3.2,128,Good,31399,79499,refurb
Google,Google Pixel 8,4-Oct-23,3.2,256,Good,34299,80799,refurb
Google,Google Pixel 8 Pro,4-Oct-23,3.2,128,Excellent,47499,111099,refurb
Google,Google Pixel 8 Pro,4-Oct-23,3.2,256,Excellent,50799,115799,refurb
Google,Google Pixel 8 Pro,4-Oct-23,3.2,512,Excellent,57899,93199,refurb
Google,Google Pixel 8 Pro,4-Oct-23,3.2,128,Fair,43899,111099,refurb
Google,Google Pixel 8 Pro,4-Oct-23,3.2,256,Fair,46899,115799,refurb
Google,Google Pixel 8 Pro,4-Oct-23,3.2,512,Fair,53599,93199,refurb
Google,Google Pixel 8 Pro,4-Oct-23,3.2,128,Good,45699,111099,refurb
Google,Google Pixel 8 Pro,4-Oct-23,3.2,256,Good,48799,115799,refurb
Google,Google Pixel 8 Pro,4-Oct-23,3.2,512,Good,55699,93199,refurb
Google,Google Pixel 8a,7-May-24,2.6,128,Excellent,27499,57799,refurb
Google,Google Pixel 8a,7-May-24,2.6,256,Excellent,29999,61199,refurb
Google,Google Pixel 8a,7-May-24,2.6,128,Fair,25499,57799,refurb
Google,Google Pixel 8a,7-May-24,2.6,256,Fair,27799,61199,refurb
Google,Google Pixel 8a,7-May-24,2.6,128,Good,26499,57799,refurb
Google,Google Pixel 8a,7-May-24,2.6,256,Good,28899,61199,refurb
Google,Google Pixel 9,14-Aug-24,2.3,128,Excellent,44399,60599,refurb
Google,Google Pixel 9,14-Aug-24,2.3,256,Excellent,47299,79999,refurb
Google,Google Pixel 9,14-Aug-24,2.3,128,Fair,41099,60599,refurb
Google,Google Pixel 9,14-Aug-24,2.3,256,Fair,43799,79999,refurb
Google,Google Pixel 9,14-Aug-24,2.3,128,Good,42699,60599,refurb
Google,Google Pixel 9,14-Aug-24,2.3,256,Good,45499,79999,refurb
Google,Google Pixel 9 Pro,14-Aug-24,2.3,128,Excellent,63199,76599,refurb
Google,Google Pixel 9 Pro,14-Aug-24,2.3,256,Excellent,67799,141099,refurb
Google,Google Pixel 9 Pro,14-Aug-24,2.3,512,Excellent,74999,86199,refurb
Google,Google Pixel 9 Pro,14-Aug-24,2.3,128,Fair,58399,76599,refurb
Google,Google Pixel 9 Pro,14-Aug-24,2.3,256,Fair,62249,141099,refurb
Google,Google Pixel 9 Pro,14-Aug-24,2.3,512,Fair,69199,86199,refurb
Google,Google Pixel 9 Pro,14-Aug-24,2.3,128,Good,60699,76599,refurb
Google,Google Pixel 9 Pro,14-Aug-24,2.3,256,Good,65199,141099,refurb
Google,Google Pixel 9 Pro,14-Aug-24,2.3,512,Good,72099,86199,refurb
Google,Google Pixel 9 Pro Fold,14-Aug-24,2.3,256,Excellent,98799,198799,refurb
Google,Google Pixel 9 Pro Fold,14-Aug-24,2.3,256,Fair,91199,198799,refurb
Google,Google Pixel 9 Pro Fold,14-Aug-24,2.3,256,Good,94399,198799,refurb
Google,Google Pixel 9 Pro XL,14-Aug-24,2.3,256,Excellent,71399,166399,refurb
Google,Google Pixel 9 Pro XL,14-Aug-24,2.3,512,Excellent,77699,186199,refurb
Google,Google Pixel 9 Pro XL,14-Aug-24,2.3,256,Fair,65899,166399,refurb
Google,Google Pixel 9 Pro XL,14-Aug-24,2.3,512,Fair,71699,186199,refurb
Google,Google Pixel 9 Pro XL,14-Aug-24,2.3,256,Good,68599,166399,refurb
Google,Google Pixel 9 Pro XL,14-Aug-24,2.3,512,Good,74599,186199,refurb
Google,Google Pixel 9a,19-Mar-24,2.7,256,Excellent,34199,54399,refurb
Google,Google Pixel 9a,19-Mar-24,2.7,256,Fair,31699,54399,refurb
Google,Google Pixel 9a,19-Mar-24,2.7,256,Good,32899,54399,refurb
Motorola,Motorola Moto E13,8-Feb-23,3.8,64,Excellent,7999,14699,refurb
Motorola,Motorola Moto E13,8-Feb-23,3.8,128,Excellent,8699,9099,refurb
Motorola,Motorola Moto E13,8-Feb-23,3.8,64,Fair,7799,14699,refurb
Motorola,Motorola Moto E13,8-Feb-23,3.8,128,Fair,8099,9099,refurb
Motorola,Motorola Moto E13,8-Feb-23,3.8,64,Good,7799,14699,refurb
Motorola,Motorola Moto E13,8-Feb-23,3.8,128,Good,8399,9099,refurb
Motorola,Motorola Moto E40,12-Oct-21,5.1,64,Excellent,7599,10999,refurb
Motorola,Motorola Moto E40,12-Oct-21,5.1,64,Fair,7199,10999,refurb
Motorola,Motorola Moto E40,12-Oct-21,5.1,64,Good,7399,10999,refurb
Motorola,Motorola Moto E6s,23-Sep-19,7.2,64,Excellent,8699,10099,refurb
Motorola,Motorola Moto E6s,23-Sep-19,7.2,64,Fair,8099,10099,refurb
Motorola,Motorola Moto E6s,23-Sep-19,7.2,64,Good,8399,10099,refurb
Motorola,Motorola Moto E7 Plus,23-Sep-20,6.2,64,Excellent,8799,9499,refurb
Motorola,Motorola Moto E7 Plus,23-Sep-20,6.2,64,Fair,8199,9499,refurb
Motorola,Motorola Moto E7 Plus,23-Sep-20,6.2,64,Good,8499,9499,refurb
Motorola,Motorola Moto E7 Power,19-Feb-21,5.8,32,Excellent,8099,8900,refurb
Motorola,Motorola Moto E7 Power,19-Feb-21,5.8,64,Excellent,9399,10300,refurb
Motorola,Motorola Moto E7 Power,19-Feb-21,5.8,32,Fair,7699,8900,refurb
Motorola,Motorola Moto E7 Power,19-Feb-21,5.8,64,Fair,8799,10300,refurb
Motorola,Motorola Moto E7 Power,19-Feb-21,5.8,32,Good,7899,8900,refurb
Motorola,Motorola Moto E7 Power,19-Feb-21,5.8,64,Good,9099,10300,refurb
Motorola,Motorola Moto Edge 20,17-Aug-21,5.3,128,Excellent,17299,34999,refurb
Motorola,Motorola Moto Edge 20,17-Aug-21,5.3,128,Fair,16099,34999,refurb
Motorola,Motorola Moto Edge 20,17-Aug-21,5.3,128,Good,16699,34999,refurb
Motorola,Motorola Moto Edge 20 Fusion,17-Aug-21,5.3,128,Excellent,14999,21600,refurb
Motorola,Motorola Moto Edge 20 Fusion,17-Aug-21,5.3,128,Fair,14399,21600,refurb
Motorola,Motorola Moto Edge 20 Fusion,17-Aug-21,5.3,128,Good,14499,21600,refurb
Motorola,Motorola Moto Edge 20 Pro,1-Oct-21,5.2,128,Excellent,19799,45999,refurb
Motorola,Motorola Moto Edge 20 Pro,1-Oct-21,5.2,128,Fair,18399,45999,refurb
Motorola,Motorola Moto Edge 20 Pro,1-Oct-21,5.2,128,Good,19099,45999,refurb
Motorola,Motorola Moto Edge 30,12-May-22,4.6,128,Excellent,16349,28600,refurb
Motorola,Motorola Moto Edge 30,12-May-22,4.6,128,Fair,15599,28600,refurb
Motorola,Motorola Moto Edge 30,12-May-22,4.6,128,Good,15749,28600,refurb
Motorola,Motorola Moto Edge 30 Fusion,13-Sep-22,4.2,128,Excellent,17599,39999,refurb
Motorola,Motorola Moto Edge 30 Fusion,13-Sep-22,4.2,128,Fair,16399,39999,refurb
Motorola,Motorola Moto Edge 30 Fusion,13-Sep-22,4.2,128,Good,16999,39999,refurb
Motorola,Motorola Moto Edge 30 Pro,24-Feb-22,4.8,128,Excellent,19799,55999,refurb
Motorola,Motorola Moto Edge 30 Pro,24-Feb-22,4.8,128,Fair,19399,55999,refurb
Motorola,Motorola Moto Edge 30 Pro,24-Feb-22,4.8,128,Good,19799,55999,refurb
Motorola,Motorola Moto Edge 30 Ultra,13-Sep-22,4.2,128,Excellent,29599,61800,refurb
Motorola,Motorola Moto Edge 30 Ultra,13-Sep-22,4.2,256,Excellent,31899,48199,refurb
Motorola,Motorola Moto Edge 30 Ultra,13-Sep-22,4.2,128,Fair,27399,61800,refurb
Motorola,Motorola Moto Edge 30 Ultra,13-Sep-22,4.2,256,Fair,29499,48199,refurb
Motorola,Motorola Moto Edge 30 Ultra,13-Sep-22,4.2,128,Good,28499,61800,refurb
Motorola,Motorola Moto Edge 30 Ultra,13-Sep-22,4.2,256,Good,30599,48199,refurb
Motorola,Motorola Moto Edge 40,23-May-23,3.5,256,Excellent,19799,31899,refurb
Motorola,Motorola Moto Edge 40,23-May-23,3.5,256,Fair,18599,31899,refurb
Motorola,Motorola Moto Edge 40,23-May-23,3.5,256,Good,19299,31899,refurb
Motorola,Motorola Moto Edge 40 Neo,21-Sep-23,3.2,128,Excellent,16299,28699,refurb
Motorola,Motorola Moto Edge 40 Neo,21-Sep-23,3.2,256,Excellent,17399,30999,refurb
Motorola,Motorola Moto Edge 40 Neo,21-Sep-23,3.2,128,Fair,15099,28699,refurb
Motorola,Motorola Moto Edge 40 Neo,21-Sep-23,3.2,256,Fair,16199,30999,refurb
Motorola,Motorola Moto Edge 40 Neo,21-Sep-23,3.2,128,Good,15699,28699,refurb
Motorola,Motorola Moto Edge 40 Neo,21-Sep-23,3.2,256,Good,16799,30999,refurb
Motorola,Motorola Moto Edge 50,1-Aug-24,2.3,256,Excellent,19799,29999,refurb
Motorola,Motorola Moto Edge 50,1-Aug-24,2.3,256,Fair,18499,29999,refurb
Motorola,Motorola Moto Edge 50,1-Aug-24,2.3,256,Good,19199,29999,refurb
Motorola,Motorola Moto Edge 50 Fusion,16-May-24,2.5,128,Excellent,17099,30699,refurb
Motorola,Motorola Moto Edge 50 Fusion,16-May-24,2.5,256,Excellent,18199,33399,refurb
Motorola,Motorola Moto Edge 50 Fusion,16-May-24,2.5,128,Fair,15899,30699,refurb
Motorola,Motorola Moto Edge 50 Fusion,16-May-24,2.5,256,Fair,16899,33399,refurb
Motorola,Motorola Moto Edge 50 Fusion,16-May-24,2.5,128,Good,16499,30699,refurb
Motorola,Motorola Moto Edge 50 Fusion,16-May-24,2.5,256,Good,17499,33399,refurb
Motorola,Motorola Moto Edge 50 Neo,16-Sep-24,2.2,256,Excellent,18799,27999,refurb
Motorola,Motorola Moto Edge 50 Neo,16-Sep-24,2.2,256,Fair,17399,27999,refurb
Motorola,Motorola Moto Edge 50 Neo,16-Sep-24,2.2,256,Good,18099,27999,refurb
Motorola,Motorola Moto Edge 50 Pro,3-Apr-24,2.7,256,Excellent,24049,36999,refurb
Motorola,Motorola Moto Edge 50 Pro,3-Apr-24,2.7,256,Fair,21399,36999,refurb
Motorola,Motorola Moto Edge 50 Pro,3-Apr-24,2.7,256,Good,23199,36999,refurb
Motorola,Motorola Moto Edge 50 Ultra,18-Jun-24,2.5,512,Excellent,39499,75599,refurb
Motorola,Motorola Moto Edge 50 Ultra,18-Jun-24,2.5,512,Fair,36599,75599,refurb
Motorola,Motorola Moto Edge 50 Ultra,18-Jun-24,2.5,512,Good,37999,75599,refurb
Motorola,Motorola Moto Edge 60,10-Jun-25,1.5,256,Excellent,25499,32039,refurb
Motorola,Motorola Moto Edge 60,10-Jun-25,1.5,256,Fair,23699,32039,refurb
Motorola,Motorola Moto Edge 60,10-Jun-25,1.5,256,Good,24599,32039,refurb
Motorola,Motorola Moto Edge 60 Fusion,2-Apr-25,1.7,128,Excellent,19799,24999,refurb
Motorola,Motorola Moto Edge 60 Fusion,2-Apr-25,1.7,256,Excellent,22649,30499,refurb
Motorola,Motorola Moto Edge 60 Fusion,2-Apr-25,1.7,128,Fair,18999,24999,refurb
Motorola,Motorola Moto Edge 60 Fusion,2-Apr-25,1.7,256,Fair,19799,30499,refurb
Motorola,Motorola Moto Edge 60 Fusion,2-Apr-25,1.7,128,Good,19699,24999,refurb
Motorola,Motorola Moto Edge 60 Fusion,2-Apr-25,1.7,256,Good,21799,30499,refurb
Motorola,Motorola Moto Edge 60 Pro,30-Apr-25,1.6,256,Excellent,27299,40999,refurb
Motorola,Motorola Moto Edge 60 Pro,30-Apr-25,1.6,512,Excellent,33399,46799,refurb
Motorola,Motorola Moto Edge 60 Pro,30-Apr-25,1.6,256,Fair,24099,40999,refurb
Motorola,Motorola Moto Edge 60 Pro,30-Apr-25,1.6,512,Fair,30999,46799,refurb
Motorola,Motorola Moto Edge 60 Pro,30-Apr-25,1.6,256,Good,26249,40999,refurb
Motorola,Motorola Moto Edge 60 Pro,30-Apr-25,1.6,512,Good,32199,46799,refurb
Motorola,Motorola Moto Edge 60 Stylus,15-Apr-25,1.6,256,Excellent,18899,25899,refurb
Motorola,Motorola Moto Edge 60 Stylus,15-Apr-25,1.6,256,Fair,17499,25899,refurb
Motorola,Motorola Moto Edge 60 Stylus,15-Apr-25,1.6,256,Good,18199,25899,refurb
Motorola,Motorola Moto Edge 70,15-Dec-25,1.0,256,Excellent,26699,34999,refurb
Motorola,Motorola Moto Edge 70,15-Dec-25,1.0,256,Fair,24699,34999,refurb
Motorola,Motorola Moto Edge 70,15-Dec-25,1.0,256,Good,25699,34999,refurb
Motorola,Motorola Moto Edge 70 Fusion,6-Mar-26,0.7,128,Excellent,25099,42999,refurb
Motorola,Motorola Moto Edge 70 Fusion,6-Mar-26,0.7,256,Excellent,28449,49999,refurb
Motorola,Motorola Moto Edge 70 Fusion,6-Mar-26,0.7,128,Fair,23299,42999,refurb
Motorola,Motorola Moto Edge 70 Fusion,6-Mar-26,0.7,256,Fair,25599,49999,refurb
Motorola,Motorola Moto Edge 70 Fusion,6-Mar-26,0.7,128,Good,24199,42999,refurb
Motorola,Motorola Moto Edge 70 Fusion,6-Mar-26,0.7,256,Good,27399,49999,refurb
Motorola,Motorola Moto Edge 70 Pro 5G,22-Apr-26,0.6,256,Excellent,33999,68999,refurb
Motorola,Motorola Moto Edge 70 Pro 5G,22-Apr-26,0.6,256,Fair,31499,68999,refurb
Motorola,Motorola Moto Edge 70 Pro 5G,22-Apr-26,0.6,256,Good,30899,68999,refurb
Motorola,Motorola Moto Edge 70 Pro Plus 5G,4-Jun-26,0.5,256,Excellent,40899,58244,refurb
Motorola,Motorola Moto Edge 70 Pro Plus 5G,4-Jun-26,0.5,256,Good,39299,58244,refurb
Motorola,Motorola Moto Edge Plus,22-Apr-20,6.6,256,Excellent,42899,49999,refurb
Motorola,Motorola Moto Edge Plus,22-Apr-20,6.6,256,Fair,39699,49999,refurb
Motorola,Motorola Moto Edge Plus,22-Apr-20,6.6,256,Good,41299,49999,refurb
Motorola,Motorola Moto G 5G,5-Nov-20,6.1,128,Excellent,15199,24999,refurb
Motorola,Motorola Moto G 5G,5-Nov-20,6.1,128,Fair,14199,24999,refurb
Motorola,Motorola Moto G 5G,5-Nov-20,6.1,128,Good,14699,24999,refurb
Motorola,Motorola Moto G04,15-Feb-24,2.8,64,Excellent,7299,9399,refurb
Motorola,Motorola Moto G04,15-Feb-24,2.8,128,Excellent,7899,8879,refurb
Motorola,Motorola Moto G04,15-Feb-24,2.8,64,Fair,6899,9399,refurb
Motorola,Motorola Moto G04,15-Feb-24,2.8,128,Fair,7499,8879,refurb
Motorola,Motorola Moto G04,15-Feb-24,2.8,64,Good,7099,9399,refurb
Motorola,Motorola Moto G04,15-Feb-24,2.8,128,Good,7699,8879,refurb
Motorola,Motorola Moto G04s,30-May-24,2.5,64,Excellent,8799,12899,refurb
Motorola,Motorola Moto G04s,30-May-24,2.5,64,Fair,8199,12899,refurb
Motorola,Motorola Moto G04s,30-May-24,2.5,64,Good,8499,12899,refurb
Motorola,Motorola Moto G05,7-Jan-25,1.9,64,Excellent,8399,9599,refurb
Motorola,Motorola Moto G05,7-Jan-25,1.9,64,Fair,7899,9599,refurb
Motorola,Motorola Moto G05,7-Jan-25,1.9,64,Good,8099,9599,refurb
Motorola,Motorola Moto G06 Power,7-Oct-25,1.2,64,Excellent,9799,10399,refurb
Motorola,Motorola Moto G06 Power,7-Oct-25,1.2,64,Fair,9199,10399,refurb
Motorola,Motorola Moto G06 Power,7-Oct-25,1.2,64,Good,9499,10399,refurb
Motorola,Motorola Moto G10 Power,09-Mar-21,5.7,64,Excellent,9199,12099,refurb
Motorola,Motorola Moto G10 Power,09-Mar-21,5.7,64,Fair,8599,12099,refurb
Motorola,Motorola Moto G10 Power,09-Mar-21,5.7,64,Good,8899,12099,refurb
Motorola,Motorola Moto G13,29-Mar-23,3.7,64,Excellent,8299,13699,refurb
Motorola,Motorola Moto G13,29-Mar-23,3.7,128,Excellent,8899,10799,refurb
Motorola,Motorola Moto G13,29-Mar-23,3.7,64,Fair,7699,13699,refurb
Motorola,Motorola Moto G13,29-Mar-23,3.7,128,Fair,8299,10799,refurb
Motorola,Motorola Moto G13,29-Mar-23,3.7,64,Good,7999,13699,refurb
Motorola,Motorola Moto G13,29-Mar-23,3.7,128,Good,8599,10799,refurb
Motorola,Motorola Moto G14,1-Aug-23,3.3,128,Excellent,9599,15999,refurb
Motorola,Motorola Moto G14,1-Aug-23,3.3,128,Fair,8999,15999,refurb
Motorola,Motorola Moto G14,1-Aug-23,3.3,128,Good,9299,15999,refurb
Motorola,Motorola Moto G22,8-Apr-22,4.7,64,Excellent,8699,17099,refurb
Motorola,Motorola Moto G22,8-Apr-22,4.7,64,Fair,8099,17099,refurb
Motorola,Motorola Moto G22,8-Apr-22,4.7,64,Good,8399,17099,refurb
Motorola,Motorola Moto G24 Power,30-Jan-24,2.8,128,Excellent,9499,17499,refurb
Motorola,Motorola Moto G24 Power,30-Jan-24,2.8,128,Fair,9199,17499,refurb
Motorola,Motorola Moto G24 Power,30-Jan-24,2.8,128,Good,9199,17499,refurb
Motorola,Motorola Moto G30,09-Mar-20,6.7,64,Excellent,10699,14999,refurb
Motorola,Motorola Moto G30,09-Mar-20,6.7,64,Fair,9999,14999,refurb
Motorola,Motorola Moto G30,09-Mar-20,6.7,64,Good,10299,14999,refurb
Motorola,Motorola Moto G31,29-Nov-21,5.0,64,Excellent,10099,11500,refurb
Motorola,Motorola Moto G31,29-Nov-21,5.0,128,Excellent,10899,13900,refurb
Motorola,Motorola Moto G31,29-Nov-21,5.0,64,Fair,9499,11500,refurb
Motorola,Motorola Moto G31,29-Nov-21,5.0,128,Fair,10199,13900,refurb
Motorola,Motorola Moto G31,29-Nov-21,5.0,64,Good,9799,11500,refurb
Motorola,Motorola Moto G31,29-Nov-21,5.0,128,Good,10599,13900,refurb
Motorola,Motorola Moto G32,9-Aug-22,4.3,64,Excellent,10299,14299,refurb
Motorola,Motorola Moto G32,9-Aug-22,4.3,128,Excellent,11099,14699,refurb
Motorola,Motorola Moto G32,9-Aug-22,4.3,64,Fair,9599,14299,refurb
Motorola,Motorola Moto G32,9-Aug-22,4.3,128,Fair,10199,14699,refurb
Motorola,Motorola Moto G32,9-Aug-22,4.3,64,Good,9899,14299,refurb
Motorola,Motorola Moto G32,9-Aug-22,4.3,128,Good,10699,14699,refurb
Motorola,Motorola Moto G34 5G,9-Jan-24,2.9,128,Excellent,11799,14999,refurb
Motorola,Motorola Moto G34 5G,9-Jan-24,2.9,128,Fair,11099,14999,refurb
Motorola,Motorola Moto G34 5G,9-Jan-24,2.9,128,Good,11399,14999,refurb
Motorola,Motorola Moto G35 5G,10-Dec-24,2.0,128,Excellent,13699,15499,refurb
Motorola,Motorola Moto G35 5G,10-Dec-24,2.0,128,Fair,12699,15499,refurb
Motorola,Motorola Moto G35 5G,10-Dec-24,2.0,128,Good,13199,15499,refurb
Motorola,Motorola Moto G37 5G,19-May-26,0.5,64,Excellent,12449,18799,refurb
Motorola,Motorola Moto G37 5G,19-May-26,0.5,64,Fair,10899,18799,refurb
Motorola,Motorola Moto G37 5G,19-May-26,0.5,64,Good,12499,18799,refurb
Motorola,Motorola Moto G37 Power 5G,19-May-26,0.5,64,Excellent,13099,19999,refurb
Motorola,Motorola Moto G37 Power 5G,19-May-26,0.5,128,Excellent,17299,37999,refurb
Motorola,Motorola Moto G37 Power 5G,19-May-26,0.5,128,Fair,16099,37999,refurb
Motorola,Motorola Moto G37 Power 5G,19-May-26,0.5,64,Good,13099,19999,refurb
Motorola,Motorola Moto G37 Power 5G,19-May-26,0.5,128,Good,14199,37999,refurb
Motorola,Motorola Moto G40 Fusion,1-May-21,5.6,64,Excellent,11599,13800,refurb
Motorola,Motorola Moto G40 Fusion,1-May-21,5.6,128,Excellent,13399,16079,refurb
Motorola,Motorola Moto G40 Fusion,1-May-21,5.6,64,Fair,10799,13800,refurb
Motorola,Motorola Moto G40 Fusion,1-May-21,5.6,128,Fair,12599,16079,refurb
Motorola,Motorola Moto G40 Fusion,1-May-21,5.6,64,Good,11199,13800,refurb
Motorola,Motorola Moto G40 Fusion,1-May-21,5.6,128,Good,12999,16079,refurb
Motorola,Motorola Moto G42,4-Jul-22,4.4,64,Excellent,10699,16999,refurb
Motorola,Motorola Moto G42,4-Jul-22,4.4,64,Fair,9999,16999,refurb
Motorola,Motorola Moto G42,4-Jul-22,4.4,64,Good,10299,16999,refurb
Motorola,Motorola Moto G45 5G,21-Aug-24,2.3,128,Excellent,11849,14999,refurb
Motorola,Motorola Moto G45 5G,21-Aug-24,2.3,128,Fair,11099,14999,refurb
Motorola,Motorola Moto G45 5G,21-Aug-24,2.3,128,Good,11449,14999,refurb
Motorola,Motorola Moto G51 5G,10-Dec-21,5.0,64,Excellent,11899,17999,refurb
Motorola,Motorola Moto G51 5G,10-Dec-21,5.0,64,Fair,11099,17999,refurb
Motorola,Motorola Moto G51 5G,10-Dec-21,5.0,64,Good,11499,17999,refurb
Motorola,Motorola Moto G52,25-Apr-22,4.6,64,Excellent,11199,13800,refurb
Motorola,Motorola Moto G52,25-Apr-22,4.6,128,Excellent,11999,15200,refurb
Motorola,Motorola Moto G52,25-Apr-22,4.6,64,Fair,10299,13800,refurb
Motorola,Motorola Moto G52,25-Apr-22,4.6,128,Fair,11199,15200,refurb
Motorola,Motorola Moto G52,25-Apr-22,4.6,64,Good,10799,13800,refurb
Motorola,Motorola Moto G52,25-Apr-22,4.6,128,Good,11599,15200,refurb
Motorola,Motorola Moto G54 5G,6-Sep-23,3.2,128,Excellent,13499,14199,refurb
Motorola,Motorola Moto G54 5G,6-Sep-23,3.2,256,Excellent,14399,15999,refurb
Motorola,Motorola Moto G54 5G,6-Sep-23,3.2,128,Fair,12499,14199,refurb
Motorola,Motorola Moto G54 5G,6-Sep-23,3.2,256,Fair,13399,15999,refurb
Motorola,Motorola Moto G54 5G,6-Sep-23,3.2,128,Good,12999,14199,refurb
Motorola,Motorola Moto G54 5G,6-Sep-23,3.2,256,Good,13899,15999,refurb
Motorola,Motorola Moto G57 Power 5G,24-Nov-25,1.0,128,Excellent,14799,17999,refurb
Motorola,Motorola Moto G57 Power 5G,24-Nov-25,1.0,128,Fair,13799,17999,refurb
Motorola,Motorola Moto G57 Power 5G,24-Nov-25,1.0,128,Good,14299,17999,refurb
Motorola,Motorola Moto G60,27-Apr-21,5.6,128,Excellent,14099,21999,refurb
Motorola,Motorola Moto G60,27-Apr-21,5.6,128,Fair,13099,21999,refurb
Motorola,Motorola Moto G60,27-Apr-21,5.6,128,Good,13599,21999,refurb
Motorola,Motorola Moto G62 5G,11-Aug-22,4.3,128,Excellent,12349,28499,refurb
Motorola,Motorola Moto G62 5G,11-Aug-22,4.3,128,Fair,12399,28499,refurb
Motorola,Motorola Moto G62 5G,11-Aug-22,4.3,128,Good,11949,28499,refurb
Motorola,Motorola Moto G64 5G,16-Apr-24,2.6,128,Excellent,12099,14999,refurb
Motorola,Motorola Moto G64 5G,16-Apr-24,2.6,256,Excellent,15099,16999,refurb
Motorola,Motorola Moto G64 5G,16-Apr-24,2.6,128,Fair,11299,14999,refurb
Motorola,Motorola Moto G64 5G,16-Apr-24,2.6,256,Fair,14099,16999,refurb
Motorola,Motorola Moto G64 5G,16-Apr-24,2.6,128,Good,11699,14999,refurb
Motorola,Motorola Moto G64 5G,16-Apr-24,2.6,256,Good,14599,16999,refurb
Motorola,Motorola Moto G67 Power 5G,5-Nov-25,1.1,128,Excellent,15599,16999,refurb
Motorola,Motorola Moto G67 Power 5G,5-Nov-25,1.1,256,Excellent,16699,18299,refurb
Motorola,Motorola Moto G67 Power 5G,5-Nov-25,1.1,128,Fair,14499,16999,refurb
Motorola,Motorola Moto G67 Power 5G,5-Nov-25,1.1,256,Fair,15499,18299,refurb
Motorola,Motorola Moto G67 Power 5G,5-Nov-25,1.1,128,Good,14999,16999,refurb
Motorola,Motorola Moto G67 Power 5G,5-Nov-25,1.1,256,Good,16099,18299,refurb
Motorola,Motorola Moto G71 5G,10-Jan-22,4.9,128,Excellent,13899,18699,refurb
Motorola,Motorola Moto G71 5G,10-Jan-22,4.9,128,Fair,12899,18699,refurb
Motorola,Motorola Moto G71 5G,10-Jan-22,4.9,128,Good,13399,18699,refurb
Motorola,Motorola Moto G72,3-Oct-22,4.2,128,Excellent,14599,15999,refurb
Motorola,Motorola Moto G72,3-Oct-22,4.2,128,Fair,13599,15999,refurb
Motorola,Motorola Moto G72,3-Oct-22,4.2,128,Good,14099,15999,refurb
Motorola,Motorola Moto G73 5G,10-Mar-23,3.7,128,Excellent,14599,16999,refurb
Motorola,Motorola Moto G73 5G,10-Mar-23,3.7,128,Fair,13599,16999,refurb
Motorola,Motorola Moto G73 5G,10-Mar-23,3.7,128,Good,14099,16999,refurb
Motorola,Motorola Moto G8 Plus,24-Oct-19,7.1,64,Excellent,9199,15999,refurb
Motorola,Motorola Moto G8 Plus,24-Oct-19,7.1,64,Fair,8599,15999,refurb
Motorola,Motorola Moto G8 Plus,24-Oct-19,7.1,64,Good,8899,15999,refurb
Motorola,Motorola Moto G8 Power Lite,3-Apr-20,6.7,64,Excellent,9099,10099,refurb
Motorola,Motorola Moto G8 Power Lite,3-Apr-20,6.7,64,Fair,8499,10099,refurb
Motorola,Motorola Moto G8 Power Lite,3-Apr-20,6.7,64,Good,8799,10099,refurb
Motorola,Motorola Moto G82 5G,7-Jun-22,4.5,128,Excellent,14549,24299,refurb
Motorola,Motorola Moto G82 5G,7-Jun-22,4.5,128,Fair,14299,24299,refurb
Motorola,Motorola Moto G82 5G,7-Jun-22,4.5,128,Good,14049,24299,refurb
Motorola,Motorola Moto G84 5G,1-Sep-23,3.3,256,Excellent,16699,23599,refurb
Motorola,Motorola Moto G84 5G,1-Sep-23,3.3,256,Fair,15499,23599,refurb
Motorola,Motorola Moto G84 5G,1-Sep-23,3.3,256,Good,16099,23599,refurb
Motorola,Motorola Moto G85 5G,10-Jul-24,2.4,128,Excellent,13799,21899,refurb
Motorola,Motorola Moto G85 5G,10-Jul-24,2.4,256,Excellent,15499,25699,refurb
Motorola,Motorola Moto G85 5G,10-Jul-24,2.4,128,Fair,12799,21899,refurb
Motorola,Motorola Moto G85 5G,10-Jul-24,2.4,256,Fair,14399,25699,refurb
Motorola,Motorola Moto G85 5G,10-Jul-24,2.4,128,Good,13299,21899,refurb
Motorola,Motorola Moto G85 5G,10-Jul-24,2.4,256,Good,14899,25699,refurb
Motorola,Motorola Moto G86 Power 5G,30-May-25,1.5,128,Excellent,17199,19999,refurb
Motorola,Motorola Moto G86 Power 5G,30-May-25,1.5,128,Fair,15999,19999,refurb
Motorola,Motorola Moto G86 Power 5G,30-May-25,1.5,128,Good,16599,19999,refurb
Motorola,Motorola Moto G9,24-Aug-20,6.3,64,Excellent,9199,11499,refurb
Motorola,Motorola Moto G9,24-Aug-20,6.3,64,Fair,8599,11499,refurb
Motorola,Motorola Moto G9,24-Aug-20,6.3,64,Good,8899,11499,refurb
Motorola,Motorola Moto G9 Power,8-Dec-20,6.0,64,Excellent,9399,11999,refurb
Motorola,Motorola Moto G9 Power,8-Dec-20,6.0,64,Fair,8799,11999,refurb
Motorola,Motorola Moto G9 Power,8-Dec-20,6.0,64,Good,9099,11999,refurb
Motorola,Motorola Moto G96 5G,9-Jul-25,1.4,128,Excellent,15199,20999,refurb
Motorola,Motorola Moto G96 5G,9-Jul-25,1.4,256,Excellent,17399,22999,refurb
Motorola,Motorola Moto G96 5G,9-Jul-25,1.4,128,Fair,14099,20999,refurb
Motorola,Motorola Moto G96 5G,9-Jul-25,1.4,256,Fair,16199,22999,refurb
Motorola,Motorola Moto G96 5G,9-Jul-25,1.4,128,Good,14599,20999,refurb
Motorola,Motorola Moto G96 5G,9-Jul-25,1.4,256,Good,16799,22999,refurb
Motorola,Motorola Moto Razr,5-Nov-19,7.1,128,Excellent,48299,149999,refurb
Motorola,Motorola Moto Razr,5-Nov-19,7.1,128,Fair,44599,149999,refurb
Motorola,Motorola Moto Razr,5-Nov-19,7.1,128,Good,46399,149999,refurb
Motorola,Motorola Moto Razr 40,3-Jul-23,3.4,256,Excellent,30199,46799,refurb
Motorola,Motorola Moto Razr 40,3-Jul-23,3.4,256,Fair,27999,46799,refurb
Motorola,Motorola Moto Razr 40,3-Jul-23,3.4,256,Good,29099,46799,refurb
Motorola,Motorola Moto Razr 40 Ultra,3-Jul-23,3.4,256,Excellent,37799,79299,refurb
Motorola,Motorola Moto Razr 40 Ultra,3-Jul-23,3.4,256,Fair,34999,79299,refurb
Motorola,Motorola Moto Razr 40 Ultra,3-Jul-23,3.4,256,Good,36399,79299,refurb
Motorola,Motorola Moto Razr 50,9-Sep-24,2.2,256,Excellent,33399,70699,refurb
Motorola,Motorola Moto Razr 50,9-Sep-24,2.2,256,Fair,30899,70699,refurb
Motorola,Motorola Moto Razr 50,9-Sep-24,2.2,256,Good,32099,70699,refurb
Motorola,Motorola Moto Razr 50 Ultra,4-Jul-24,2.4,512,Excellent,48699,102999,refurb
Motorola,Motorola Moto Razr 50 Ultra,4-Jul-24,2.4,512,Fair,44999,102999,refurb
Motorola,Motorola Moto Razr 50 Ultra,4-Jul-24,2.4,512,Good,46799,102999,refurb
Motorola,Motorola Moto Razr 5G,9-Sep-20,6.2,256,Excellent,58399,93299,refurb
Motorola,Motorola Moto Razr 5G,9-Sep-20,6.2,256,Good,56099,93299,refurb
Motorola,Motorola Moto Razr 60,28-May-25,1.5,256,Excellent,35899,56099,refurb
Motorola,Motorola Moto Razr 60,28-May-25,1.5,256,Fair,33199,56099,refurb
Motorola,Motorola Moto Razr 60,28-May-25,1.5,256,Good,34499,56099,refurb
Motorola,Motorola Moto Razr 60 Ultra,13-May-25,1.6,512,Excellent,66099,109000,refurb
Motorola,Motorola Moto Razr 60 Ultra,13-May-25,1.6,512,Fair,60999,109000,refurb
Motorola,Motorola Moto Razr 60 Ultra,13-May-25,1.6,512,Good,62999,109000,refurb
Motorola,Motorola Moto Signature,23-Jan-25,1.9,256,Excellent,50399,74999,refurb
Motorola,Motorola Moto Signature,23-Jan-25,1.9,512,Excellent,54799,79999,refurb
Motorola,Motorola Moto Signature,23-Jan-25,1.9,1024,Excellent,58899,84999,refurb
Motorola,Motorola Moto Signature,23-Jan-25,1.9,256,Fair,46599,74999,refurb
Motorola,Motorola Moto Signature,23-Jan-25,1.9,512,Fair,50599,79999,refurb
Motorola,Motorola Moto Signature,23-Jan-25,1.9,1024,Fair,54399,84999,refurb
Motorola,Motorola Moto Signature,23-Jan-25,1.9,256,Good,48499,74999,refurb
Motorola,Motorola Moto Signature,23-Jan-25,1.9,512,Good,52699,79999,refurb
Motorola,Motorola Moto Signature,23-Jan-25,1.9,1024,Good,56599,84999,refurb
Motorola,Motorola Moto e22s,17-Oct-22,4.1,64,Excellent,8999,10099,refurb
Motorola,Motorola Moto e22s,17-Oct-22,4.1,64,Fair,8399,10099,refurb
Motorola,Motorola Moto e22s,17-Oct-22,4.1,64,Good,8699,10099,refurb
Motorola,Motorola Moto e32,7-Oct-22,4.2,64,Excellent,8799,10799,refurb
Motorola,Motorola Moto e32,7-Oct-22,4.2,64,Fair,8199,10799,refurb
Motorola,Motorola Moto e32,7-Oct-22,4.2,64,Good,8499,10799,refurb
Motorola,Motorola Moto e32s,2-Jun-22,4.5,32,Excellent,7899,12299,refurb
Motorola,Motorola Moto e32s,2-Jun-22,4.5,64,Excellent,8399,12099,refurb
Motorola,Motorola Moto e32s,2-Jun-22,4.5,32,Fair,7399,12299,refurb
Motorola,Motorola Moto e32s,2-Jun-22,4.5,64,Fair,7899,12099,refurb
Motorola,Motorola Moto e32s,2-Jun-22,4.5,32,Good,7599,12299,refurb
Motorola,Motorola Moto e32s,2-Jun-22,4.5,64,Good,8099,12099,refurb
Motorola,Motorola One Action,5-Aug-19,7.3,128,Excellent,11299,16999,refurb
Motorola,Motorola One Action,5-Aug-19,7.3,128,Fair,10599,16999,refurb
Motorola,Motorola One Action,5-Aug-19,7.3,128,Good,10899,16999,refurb
Motorola,Motorola One Fusion Plus,8-Jun-20,6.5,128,Excellent,14099,16999,refurb
Motorola,Motorola One Fusion Plus,8-Jun-20,6.5,128,Fair,13099,16999,refurb
Motorola,Motorola One Fusion Plus,8-Jun-20,6.5,128,Good,13599,16999,refurb
Motorola,Motorola One Macro,9-Oct-19,7.2,64,Excellent,9799,11699,refurb
Motorola,Motorola One Macro,9-Oct-19,7.2,64,Good,9499,11699,refurb
Nothing,Nothing Phone 1,12-Jul-22,4.4,128,Excellent,17699,30600,refurb
Nothing,Nothing Phone 1,12-Jul-22,4.4,256,Excellent,19349,41800,refurb
Nothing,Nothing Phone 1,12-Jul-22,4.4,128,Fair,16499,30600,refurb
Nothing,Nothing Phone 1,12-Jul-22,4.4,256,Fair,17499,41800,refurb
Nothing,Nothing Phone 1,12-Jul-22,4.4,128,Good,17099,30600,refurb
Nothing,Nothing Phone 1,12-Jul-22,4.4,256,Good,18999,41800,refurb
Nothing,Nothing Phone 2,11-Jul-23,3.4,128,Excellent,25999,35899,refurb
Nothing,Nothing Phone 2,11-Jul-23,3.4,256,Excellent,28599,41399,refurb
Nothing,Nothing Phone 2,11-Jul-23,3.4,512,Excellent,30599,45899,refurb
Nothing,Nothing Phone 2,11-Jul-23,3.4,128,Fair,24099,35899,refurb
Nothing,Nothing Phone 2,11-Jul-23,3.4,256,Fair,26499,41399,refurb
Nothing,Nothing Phone 2,11-Jul-23,3.4,512,Fair,28299,45899,refurb
Nothing,Nothing Phone 2,11-Jul-23,3.4,128,Good,24999,35899,refurb
Nothing,Nothing Phone 2,11-Jul-23,3.4,256,Good,27499,41399,refurb
Nothing,Nothing Phone 2,11-Jul-23,3.4,512,Good,29399,45899,refurb
Nothing,Nothing Phone 2a 5G,5-Mar-24,2.7,128,Excellent,18199,26599,refurb
Nothing,Nothing Phone 2a 5G,5-Mar-24,2.7,256,Excellent,20299,30999,refurb
Nothing,Nothing Phone 2a 5G,5-Mar-24,2.7,128,Fair,16899,26599,refurb
Nothing,Nothing Phone 2a 5G,5-Mar-24,2.7,256,Fair,18099,30999,refurb
Nothing,Nothing Phone 2a 5G,5-Mar-24,2.7,128,Good,17499,26599,refurb
Nothing,Nothing Phone 2a 5G,5-Mar-24,2.7,256,Good,19299,30999,refurb
Nothing,Nothing Phone 2a Plus,31-Jul-24,2.3,256,Excellent,22649,33399,refurb
Nothing,Nothing Phone 2a Plus,31-Jul-24,2.3,256,Fair,19399,33399,refurb
Nothing,Nothing Phone 2a Plus,31-Jul-24,2.3,256,Good,22199,33399,refurb
Nothing,Nothing Phone 3,1-Jul-25,1.4,256,Excellent,43199,86499,refurb
Nothing,Nothing Phone 3,1-Jul-25,1.4,512,Excellent,47499,97399,refurb
Nothing,Nothing Phone 3,1-Jul-25,1.4,256,Fair,39699,86499,refurb
Nothing,Nothing Phone 3,1-Jul-25,1.4,512,Fair,43899,97399,refurb
Nothing,Nothing Phone 3,1-Jul-25,1.4,256,Good,41499,86499,refurb
Nothing,Nothing Phone 3,1-Jul-25,1.4,512,Good,45699,97399,refurb
Nothing,Nothing Phone 3a,4-Mar-25,1.7,128,Excellent,19499,29799,refurb
Nothing,Nothing Phone 3a,4-Mar-25,1.7,256,Excellent,23599,32199,refurb
Nothing,Nothing Phone 3a,4-Mar-25,1.7,128,Fair,18099,29799,refurb
Nothing,Nothing Phone 3a,4-Mar-25,1.7,256,Fair,21899,32199,refurb
Nothing,Nothing Phone 3a,4-Mar-25,1.7,128,Good,18799,29799,refurb
Nothing,Nothing Phone 3a,4-Mar-25,1.7,256,Good,22699,32199,refurb
Nothing,Nothing Phone 3a Lite,27-Nov-25,1.0,128,Excellent,19999,21599,refurb
Nothing,Nothing Phone 3a Lite,27-Nov-25,1.0,256,Excellent,22699,23799,refurb
Nothing,Nothing Phone 3a Lite,27-Nov-25,1.0,128,Fair,18899,21599,refurb
Nothing,Nothing Phone 3a Lite,27-Nov-25,1.0,256,Fair,21099,23799,refurb
Nothing,Nothing Phone 3a Lite,27-Nov-25,1.0,128,Good,19599,21599,refurb
Nothing,Nothing Phone 3a Lite,27-Nov-25,1.0,256,Good,21899,23799,refurb
Nothing,Nothing Phone 3a Pro,4-Mar-25,1.7,128,Excellent,25199,35699,refurb
Nothing,Nothing Phone 3a Pro,4-Mar-25,1.7,128,Fair,23399,35699,refurb
Nothing,Nothing Phone 3a Pro,4-Mar-25,1.7,256,Fair,23599,30299,refurb
Nothing,Nothing Phone 3a Pro,4-Mar-25,1.7,128,Good,24299,35699,refurb
Nothing,Nothing Phone 4a,5-Mar-26,0.7,128,Excellent,33399,40999,refurb
Nothing,Nothing Phone 4a,5-Mar-26,0.7,256,Excellent,38149,43999,refurb
Nothing,Nothing Phone 4a,5-Mar-26,0.7,128,Fair,30899,40999,refurb
Nothing,Nothing Phone 4a,5-Mar-26,0.7,256,Fair,33899,43999,refurb
Nothing,Nothing Phone 4a,5-Mar-26,0.7,128,Good,32099,40999,refurb
Nothing,Nothing Phone 4a,5-Mar-26,0.7,256,Good,36949,43999,refurb
Nothing,Nothing Phone 4a Pro,5-Mar-26,0.7,128,Excellent,39099,43099,refurb
Nothing,Nothing Phone 4a Pro,5-Mar-26,0.7,256,Excellent,45999,46799,refurb
Nothing,Nothing Phone 4a Pro,5-Mar-26,0.7,128,Fair,36199,43099,refurb
Nothing,Nothing Phone 4a Pro,5-Mar-26,0.7,256,Fair,40099,46799,refurb
Nothing,Nothing Phone 4a Pro,5-Mar-26,0.7,128,Good,37599,43099,refurb
Nothing,Nothing Phone 4a Pro,5-Mar-26,0.7,256,Good,44199,46799,refurb
Nothing,Nothing Phone 4b,7-Jul-26,0.4,128,Excellent,26699,46599,refurb
Nothing,Nothing Phone 4b,7-Jul-26,0.4,256,Excellent,34199,49599,refurb
Nothing,Nothing Phone 4b,7-Jul-26,0.4,128,Fair,23499,46599,refurb
Nothing,Nothing Phone 4b,7-Jul-26,0.4,256,Fair,26099,49599,refurb
Nothing,Nothing Phone 4b,7-Jul-26,0.4,128,Good,28899,46599,refurb
Nothing,Nothing Phone 4b,7-Jul-26,0.4,256,Good,32899,49599,refurb
OnePlus,OnePlus 10 Pro 5G,31-Mar-22,4.7,128,Excellent,25099,69300,refurb
OnePlus,OnePlus 10 Pro 5G,31-Mar-22,4.7,256,Excellent,27949,74600,refurb
OnePlus,OnePlus 10 Pro 5G,31-Mar-22,4.7,512,Excellent,31099,38399,refurb
OnePlus,OnePlus 10 Pro 5G,31-Mar-22,4.7,128,Fair,23299,69300,refurb
OnePlus,OnePlus 10 Pro 5G,31-Mar-22,4.7,256,Fair,24999,74600,refurb
OnePlus,OnePlus 10 Pro 5G,31-Mar-22,4.7,512,Fair,28699,38399,refurb
OnePlus,OnePlus 10 Pro 5G,31-Mar-22,4.7,128,Good,24199,69300,refurb
OnePlus,OnePlus 10 Pro 5G,31-Mar-22,4.7,256,Good,26899,74600,refurb
OnePlus,OnePlus 10 Pro 5G,31-Mar-22,4.7,512,Good,29799,38399,refurb
OnePlus,OnePlus 10R 5G,28-Apr-22,4.6,128,Excellent,18799,35099,refurb
OnePlus,OnePlus 10R 5G,28-Apr-22,4.6,256,Excellent,19799,41599,refurb
OnePlus,OnePlus 10R 5G,28-Apr-22,4.6,128,Fair,17399,35099,refurb
OnePlus,OnePlus 10R 5G,28-Apr-22,4.6,256,Fair,18699,41599,refurb
OnePlus,OnePlus 10R 5G,28-Apr-22,4.6,128,Good,18099,35099,refurb
OnePlus,OnePlus 10R 5G,28-Apr-22,4.6,256,Good,19399,41599,refurb
OnePlus,OnePlus 10T 5G,3-Aug-22,4.3,128,Excellent,22599,47999,refurb
OnePlus,OnePlus 10T 5G,3-Aug-22,4.3,256,Excellent,24949,68500,refurb
OnePlus,OnePlus 10T 5G,3-Aug-22,4.3,128,Fair,20999,47999,refurb
OnePlus,OnePlus 10T 5G,3-Aug-22,4.3,256,Fair,23899,68500,refurb
OnePlus,OnePlus 10T 5G,3-Aug-22,4.3,128,Good,21799,47999,refurb
OnePlus,OnePlus 10T 5G,3-Aug-22,4.3,256,Good,23999,68500,refurb
OnePlus,OnePlus 11 5G,7-Feb-23,3.8,128,Excellent,28599,56999,refurb
OnePlus,OnePlus 11 5G,7-Feb-23,3.8,256,Excellent,28899,61999,refurb
OnePlus,OnePlus 11 5G,7-Feb-23,3.8,512,Excellent,32099,32999,refurb
OnePlus,OnePlus 11 5G,7-Feb-23,3.8,128,Fair,26399,56999,refurb
OnePlus,OnePlus 11 5G,7-Feb-23,3.8,256,Fair,25899,61999,refurb
OnePlus,OnePlus 11 5G,7-Feb-23,3.8,512,Fair,29599,32999,refurb
OnePlus,OnePlus 11 5G,7-Feb-23,3.8,128,Good,25099,56999,refurb
OnePlus,OnePlus 11 5G,7-Feb-23,3.8,256,Good,29099,61999,refurb
OnePlus,OnePlus 11 5G,7-Feb-23,3.8,512,Good,30899,32999,refurb
OnePlus,OnePlus 11R 5G,7-Feb-23,3.8,128,Excellent,23299,39999,refurb
OnePlus,OnePlus 11R 5G,7-Feb-23,3.8,256,Excellent,24899,44999,refurb
OnePlus,OnePlus 11R 5G,7-Feb-23,3.8,512,Excellent,26599,43499,refurb
OnePlus,OnePlus 11R 5G,7-Feb-23,3.8,128,Fair,21599,39999,refurb
OnePlus,OnePlus 11R 5G,7-Feb-23,3.8,256,Fair,23099,44999,refurb
OnePlus,OnePlus 11R 5G,7-Feb-23,3.8,512,Fair,24599,43499,refurb
OnePlus,OnePlus 11R 5G,7-Feb-23,3.8,128,Good,22399,39999,refurb
OnePlus,OnePlus 11R 5G,7-Feb-23,3.8,256,Good,23999,44999,refurb
OnePlus,OnePlus 11R 5G,7-Feb-23,3.8,512,Good,25599,43499,refurb
OnePlus,OnePlus 12,23-Jan-24,2.9,256,Excellent,41999,64999,refurb
OnePlus,OnePlus 12,23-Jan-24,2.9,512,Excellent,44999,69999,refurb
OnePlus,OnePlus 12,23-Jan-24,2.9,256,Fair,38899,64999,refurb
OnePlus,OnePlus 12,23-Jan-24,2.9,512,Fair,41599,69999,refurb
OnePlus,OnePlus 12,23-Jan-24,2.9,256,Good,39899,64999,refurb
OnePlus,OnePlus 12,23-Jan-24,2.9,512,Good,43299,69999,refurb
OnePlus,OnePlus 12R,23-Jan-24,2.9,128,Excellent,28199,43699,refurb
OnePlus,OnePlus 12R,23-Jan-24,2.9,256,Excellent,31749,54599,refurb
OnePlus,OnePlus 12R,23-Jan-24,2.9,128,Fair,26099,43699,refurb
OnePlus,OnePlus 12R,23-Jan-24,2.9,256,Fair,30699,54599,refurb
OnePlus,OnePlus 12R,23-Jan-24,2.9,128,Good,27099,43699,refurb
OnePlus,OnePlus 12R,23-Jan-24,2.9,256,Good,31999,54599,refurb
OnePlus,OnePlus 13,7-Jan-25,1.9,256,Excellent,51399,72999,refurb
OnePlus,OnePlus 13,7-Jan-25,1.9,512,Excellent,57299,79999,refurb
OnePlus,OnePlus 13,7-Jan-25,1.9,1024,Excellent,70499,93000,refurb
OnePlus,OnePlus 13,7-Jan-25,1.9,256,Fair,47399,72999,refurb
OnePlus,OnePlus 13,7-Jan-25,1.9,512,Fair,52999,79999,refurb
OnePlus,OnePlus 13,7-Jan-25,1.9,1024,Fair,65199,93000,refurb
OnePlus,OnePlus 13,7-Jan-25,1.9,256,Good,49299,72999,refurb
OnePlus,OnePlus 13,7-Jan-25,1.9,512,Good,55099,79999,refurb
OnePlus,OnePlus 13,7-Jan-25,1.9,1024,Good,67799,93000,refurb
OnePlus,OnePlus 13R,7-Jan-25,1.9,256,Excellent,33899,50999,refurb
OnePlus,OnePlus 13R,7-Jan-25,1.9,512,Excellent,37199,61099,refurb
OnePlus,OnePlus 13R,7-Jan-25,1.9,256,Fair,31399,50999,refurb
OnePlus,OnePlus 13R,7-Jan-25,1.9,512,Fair,34399,61099,refurb
OnePlus,OnePlus 13R,7-Jan-25,1.9,256,Good,32599,50999,refurb
OnePlus,OnePlus 13R,7-Jan-25,1.9,512,Good,35799,61099,refurb
OnePlus,OnePlus 13s,5-Jun-25,1.5,256,Excellent,47099,57999,refurb
OnePlus,OnePlus 13s,5-Jun-25,1.5,512,Excellent,51099,62999,refurb
OnePlus,OnePlus 13s,5-Jun-25,1.5,256,Fair,43599,57999,refurb
OnePlus,OnePlus 13s,5-Jun-25,1.5,512,Fair,47099,62999,refurb
OnePlus,OnePlus 13s,5-Jun-25,1.5,256,Good,45299,57999,refurb
OnePlus,OnePlus 13s,5-Jun-25,1.5,512,Good,48999,62999,refurb
OnePlus,OnePlus 15,13-Nov-25,1.1,256,Excellent,70899,76999,refurb
OnePlus,OnePlus 15,13-Nov-25,1.1,512,Excellent,77699,83999,refurb
OnePlus,OnePlus 15,13-Nov-25,1.1,256,Fair,65499,76999,refurb
OnePlus,OnePlus 15,13-Nov-25,1.1,512,Fair,71799,83999,refurb
OnePlus,OnePlus 15,13-Nov-25,1.1,256,Good,68099,76999,refurb
OnePlus,OnePlus 15,13-Nov-25,1.1,512,Good,74699,83999,refurb
OnePlus,OnePlus 7,5-May-19,7.6,128,Excellent,14399,21900,refurb
OnePlus,OnePlus 7,5-May-19,7.6,256,Excellent,15949,24300,refurb
OnePlus,OnePlus 7,5-May-19,7.6,128,Fair,13399,21900,refurb
OnePlus,OnePlus 7,5-May-19,7.6,256,Fair,14299,24300,refurb
OnePlus,OnePlus 7,5-May-19,7.6,128,Good,13899,21900,refurb
OnePlus,OnePlus 7,5-May-19,7.6,256,Good,15349,24300,refurb
OnePlus,OnePlus 7 Pro,16-May-19,7.6,128,Excellent,17699,34300,refurb
OnePlus,OnePlus 7 Pro,16-May-19,7.6,256,Excellent,19549,43800,refurb
OnePlus,OnePlus 7 Pro,16-May-19,7.6,128,Fair,16499,34300,refurb
OnePlus,OnePlus 7 Pro,16-May-19,7.6,256,Fair,17599,43800,refurb
OnePlus,OnePlus 7 Pro,16-May-19,7.6,128,Good,17099,34300,refurb
OnePlus,OnePlus 7 Pro,16-May-19,7.6,256,Good,18949,43800,refurb
OnePlus,OnePlus 7T,26-Sep-19,7.2,128,Excellent,14799,25799,refurb
OnePlus,OnePlus 7T,26-Sep-19,7.2,256,Excellent,15899,28300,refurb
OnePlus,OnePlus 7T,26-Sep-19,7.2,128,Fair,13799,25799,refurb
OnePlus,OnePlus 7T,26-Sep-19,7.2,256,Fair,14799,28300,refurb
OnePlus,OnePlus 7T,26-Sep-19,7.2,128,Good,14299,25799,refurb
OnePlus,OnePlus 7T,26-Sep-19,7.2,256,Good,15299,28300,refurb
OnePlus,OnePlus 8,14-Apr-20,6.6,128,Excellent,18649,39500,refurb
OnePlus,OnePlus 8,14-Apr-20,6.6,256,Excellent,19399,36199,refurb
OnePlus,OnePlus 8,14-Apr-20,6.6,128,Fair,17349,39500,refurb
OnePlus,OnePlus 8,14-Apr-20,6.6,256,Fair,17999,36199,refurb
OnePlus,OnePlus 8,14-Apr-20,6.6,128,Good,17999,39500,refurb
OnePlus,OnePlus 8,14-Apr-20,6.6,256,Good,18699,36199,refurb
OnePlus,OnePlus 8 Pro,14-Apr-20,6.6,128,Excellent,18899,45200,refurb
OnePlus,OnePlus 8 Pro,14-Apr-20,6.6,256,Excellent,19799,47599,refurb
OnePlus,OnePlus 8 Pro,14-Apr-20,6.6,128,Fair,17499,45200,refurb
OnePlus,OnePlus 8 Pro,14-Apr-20,6.6,256,Fair,19599,47599,refurb
OnePlus,OnePlus 8 Pro,14-Apr-20,6.6,128,Good,18199,45200,refurb
OnePlus,OnePlus 8 Pro,14-Apr-20,6.6,256,Good,19799,47599,refurb
OnePlus,OnePlus 8T,14-Oct-20,6.1,128,Excellent,16399,32099,refurb
OnePlus,OnePlus 8T,14-Oct-20,6.1,256,Excellent,17599,32399,refurb
OnePlus,OnePlus 8T,14-Oct-20,6.1,128,Fair,15199,32099,refurb
OnePlus,OnePlus 8T,14-Oct-20,6.1,256,Fair,16399,32399,refurb
OnePlus,OnePlus 8T,14-Oct-20,6.1,128,Good,15799,32099,refurb
OnePlus,OnePlus 8T,14-Oct-20,6.1,256,Good,16999,32399,refurb
OnePlus,OnePlus 9 5G,14-Apr-21,5.6,128,Excellent,18799,40600,refurb
OnePlus,OnePlus 9 5G,14-Apr-21,5.6,256,Excellent,19799,48600,refurb
OnePlus,OnePlus 9 5G,14-Apr-21,5.6,128,Fair,17399,40600,refurb
OnePlus,OnePlus 9 5G,14-Apr-21,5.6,256,Fair,18699,48600,refurb
OnePlus,OnePlus 9 5G,14-Apr-21,5.6,128,Good,18099,40600,refurb
OnePlus,OnePlus 9 5G,14-Apr-21,5.6,256,Good,19399,48600,refurb
OnePlus,OnePlus 9 Pro 5G,23-Mar-21,5.7,128,Excellent,22599,56300,refurb
OnePlus,OnePlus 9 Pro 5G,23-Mar-21,5.7,256,Excellent,25199,57200,refurb
OnePlus,OnePlus 9 Pro 5G,23-Mar-21,5.7,128,Fair,20999,56300,refurb
OnePlus,OnePlus 9 Pro 5G,23-Mar-21,5.7,256,Fair,23399,57200,refurb
OnePlus,OnePlus 9 Pro 5G,23-Mar-21,5.7,128,Good,21799,56300,refurb
OnePlus,OnePlus 9 Pro 5G,23-Mar-21,5.7,256,Good,24299,57200,refurb
OnePlus,OnePlus 9R 5G,14-Apr-21,5.6,128,Excellent,17399,34999,refurb
OnePlus,OnePlus 9R 5G,14-Apr-21,5.6,256,Excellent,19449,43699,refurb
OnePlus,OnePlus 9R 5G,14-Apr-21,5.6,128,Fair,16199,34999,refurb
OnePlus,OnePlus 9R 5G,14-Apr-21,5.6,256,Fair,17799,43699,refurb
OnePlus,OnePlus 9R 5G,14-Apr-21,5.6,128,Good,16799,34999,refurb
OnePlus,OnePlus 9R 5G,14-Apr-21,5.6,256,Good,18899,43699,refurb
OnePlus,OnePlus 9RT 5G,14-Jan-22,4.9,128,Excellent,17599,42900,refurb
OnePlus,OnePlus 9RT 5G,14-Jan-22,4.9,256,Excellent,19299,55800,refurb
OnePlus,OnePlus 9RT 5G,14-Jan-22,4.9,128,Fair,16399,42900,refurb
OnePlus,OnePlus 9RT 5G,14-Jan-22,4.9,256,Fair,17399,55800,refurb
OnePlus,OnePlus 9RT 5G,14-Jan-22,4.9,128,Good,16999,42900,refurb
OnePlus,OnePlus 9RT 5G,14-Jan-22,4.9,256,Good,18749,55800,refurb
OnePlus,OnePlus N6,30-Jun-26,0.4,128,Excellent,20899,27874,refurb
OnePlus,OnePlus N6,30-Jun-26,0.4,128,Fair,19199,27874,refurb
OnePlus,OnePlus N6,30-Jun-26,0.4,128,Good,20449,27874,refurb
OnePlus,OnePlus N6x,30-Jun-26,0.4,64,Excellent,8149,26999,refurb
OnePlus,OnePlus N6x,30-Jun-26,0.4,128,Excellent,18399,24599,refurb
OnePlus,OnePlus N6x,30-Jun-26,0.4,64,Fair,14999,26999,refurb
OnePlus,OnePlus N6x,30-Jun-26,0.4,128,Fair,14399,24599,refurb
OnePlus,OnePlus N6x,30-Jun-26,0.4,64,Good,15299,26999,refurb
OnePlus,OnePlus Nord,21-Jul-20,6.4,64,Excellent,14399,25799,refurb
OnePlus,OnePlus Nord,21-Jul-20,6.4,128,Excellent,15399,25999,refurb
OnePlus,OnePlus Nord,21-Jul-20,6.4,256,Excellent,16799,27000,refurb
OnePlus,OnePlus Nord,21-Jul-20,6.4,64,Fair,13399,25799,refurb
OnePlus,OnePlus Nord,21-Jul-20,6.4,128,Fair,14299,25999,refurb
OnePlus,OnePlus Nord,21-Jul-20,6.4,256,Fair,15599,27000,refurb
OnePlus,OnePlus Nord,21-Jul-20,6.4,64,Good,13899,25799,refurb
OnePlus,OnePlus Nord,21-Jul-20,6.4,128,Good,14799,25999,refurb
OnePlus,OnePlus Nord,21-Jul-20,6.4,256,Good,16199,27000,refurb
OnePlus,OnePlus Nord 2 5G,26-Jul-21,5.4,128,Excellent,16749,33300,refurb
OnePlus,OnePlus Nord 2 5G,26-Jul-21,5.4,256,Excellent,18399,36200,refurb
OnePlus,OnePlus Nord 2 5G,26-Jul-21,5.4,128,Fair,15399,33300,refurb
OnePlus,OnePlus Nord 2 5G,26-Jul-21,5.4,256,Fair,17099,36200,refurb
OnePlus,OnePlus Nord 2 5G,26-Jul-21,5.4,128,Good,16149,33300,refurb
OnePlus,OnePlus Nord 2 5G,26-Jul-21,5.4,256,Good,17699,36200,refurb
OnePlus,OnePlus Nord 2T 5G,1-Jul-22,4.4,128,Excellent,17299,34800,refurb
OnePlus,OnePlus Nord 2T 5G,1-Jul-22,4.4,256,Excellent,18899,39200,refurb
OnePlus,OnePlus Nord 2T 5G,1-Jul-22,4.4,128,Fair,16099,34800,refurb
OnePlus,OnePlus Nord 2T 5G,1-Jul-22,4.4,256,Fair,17499,39200,refurb
OnePlus,OnePlus Nord 2T 5G,1-Jul-22,4.4,128,Good,16699,34800,refurb
OnePlus,OnePlus Nord 2T 5G,1-Jul-22,4.4,256,Good,18199,39200,refurb
OnePlus,OnePlus Nord 3 5G,5-Jul-23,3.4,128,Excellent,18199,39899,refurb
OnePlus,OnePlus Nord 3 5G,5-Jul-23,3.4,256,Excellent,19799,40999,refurb
OnePlus,OnePlus Nord 3 5G,5-Jul-23,3.4,128,Fair,16899,39899,refurb
OnePlus,OnePlus Nord 3 5G,5-Jul-23,3.4,256,Fair,18599,40999,refurb
OnePlus,OnePlus Nord 3 5G,5-Jul-23,3.4,128,Good,17499,39899,refurb
OnePlus,OnePlus Nord 3 5G,5-Jul-23,3.4,256,Good,19299,40999,refurb
OnePlus,OnePlus Nord 4,16-Jul-24,2.4,128,Excellent,23499,35999,refurb
OnePlus,OnePlus Nord 4,16-Jul-24,2.4,256,Excellent,25849,42399,refurb
OnePlus,OnePlus Nord 4,16-Jul-24,2.4,128,Fair,21799,35999,refurb
OnePlus,OnePlus Nord 4,16-Jul-24,2.4,256,Fair,23299,42399,refurb
OnePlus,OnePlus Nord 4,16-Jul-24,2.4,128,Good,22599,35999,refurb
OnePlus,OnePlus Nord 4,16-Jul-24,2.4,256,Good,24899,42399,refurb
OnePlus,OnePlus Nord 5,8-Jul-25,1.4,256,Excellent,35899,40499,refurb
OnePlus,OnePlus Nord 5,8-Jul-25,1.4,512,Excellent,41099,44899,refurb
OnePlus,OnePlus Nord 5,8-Jul-25,1.4,256,Fair,34699,40499,refurb
OnePlus,OnePlus Nord 5,8-Jul-25,1.4,512,Fair,37999,44899,refurb
OnePlus,OnePlus Nord 5,8-Jul-25,1.4,256,Good,34849,40499,refurb
OnePlus,OnePlus Nord 5,8-Jul-25,1.4,512,Good,39499,44899,refurb
OnePlus,OnePlus Nord 6 5G,7-Apr-26,0.7,256,Excellent,44599,45199,refurb
OnePlus,OnePlus Nord 6 5G,7-Apr-26,0.7,256,Fair,41299,45199,refurb
OnePlus,OnePlus Nord 6 5G,7-Apr-26,0.7,256,Good,42899,45199,refurb
OnePlus,OnePlus Nord CE 2 5G,17-Feb-22,4.8,128,Excellent,15349,29600,refurb
OnePlus,OnePlus Nord CE 2 5G,17-Feb-22,4.8,128,Fair,14299,29600,refurb
OnePlus,OnePlus Nord CE 2 5G,17-Feb-22,4.8,128,Good,14399,29600,refurb
OnePlus,OnePlus Nord CE 2 Lite 5G,28-Apr-22,4.6,128,Excellent,13799,24599,refurb
OnePlus,OnePlus Nord CE 2 Lite 5G,28-Apr-22,4.6,128,Fair,12399,24599,refurb
OnePlus,OnePlus Nord CE 2 Lite 5G,28-Apr-22,4.6,128,Good,12849,24599,refurb
OnePlus,OnePlus Nord CE 3 5G,5-Jul-23,3.4,128,Excellent,15799,24299,refurb
OnePlus,OnePlus Nord CE 3 5G,5-Jul-23,3.4,256,Excellent,16999,26199,refurb
OnePlus,OnePlus Nord CE 3 5G,5-Jul-23,3.4,128,Fair,14699,24299,refurb
OnePlus,OnePlus Nord CE 3 5G,5-Jul-23,3.4,256,Fair,15799,26199,refurb
OnePlus,OnePlus Nord CE 3 5G,5-Jul-23,3.4,128,Good,15199,24299,refurb
OnePlus,OnePlus Nord CE 3 5G,5-Jul-23,3.4,256,Good,16399,26199,refurb
OnePlus,OnePlus Nord CE 3 Lite 5G,4-Apr-23,3.7,128,Excellent,14199,19999,refurb
OnePlus,OnePlus Nord CE 3 Lite 5G,4-Apr-23,3.7,256,Excellent,15799,20999,refurb
OnePlus,OnePlus Nord CE 3 Lite 5G,4-Apr-23,3.7,128,Fair,13199,19999,refurb
OnePlus,OnePlus Nord CE 3 Lite 5G,4-Apr-23,3.7,256,Fair,14699,20999,refurb
OnePlus,OnePlus Nord CE 3 Lite 5G,4-Apr-23,3.7,128,Good,13699,19999,refurb
OnePlus,OnePlus Nord CE 3 Lite 5G,4-Apr-23,3.7,256,Good,15199,20999,refurb
OnePlus,OnePlus Nord CE 5,8-Jul-25,1.4,128,Excellent,21899,28399,refurb
OnePlus,OnePlus Nord CE 5,8-Jul-25,1.4,256,Excellent,25149,31699,refurb
OnePlus,OnePlus Nord CE 5,8-Jul-25,1.4,128,Fair,19199,28399,refurb
OnePlus,OnePlus Nord CE 5,8-Jul-25,1.4,256,Fair,22299,31699,refurb
OnePlus,OnePlus Nord CE 5,8-Jul-25,1.4,128,Good,21099,28399,refurb
OnePlus,OnePlus Nord CE 5,8-Jul-25,1.4,256,Good,24199,31699,refurb
OnePlus,OnePlus Nord CE 5G,11-Jun-21,5.5,128,Excellent,13699,25999,refurb
OnePlus,OnePlus Nord CE 5G,11-Jun-21,5.5,256,Excellent,15399,27900,refurb
OnePlus,OnePlus Nord CE 5G,11-Jun-21,5.5,128,Fair,13099,25999,refurb
OnePlus,OnePlus Nord CE 5G,11-Jun-21,5.5,256,Fair,14299,27900,refurb
OnePlus,OnePlus Nord CE 5G,11-Jun-21,5.5,128,Good,13599,25999,refurb
OnePlus,OnePlus Nord CE 5G,11-Jun-21,5.5,256,Good,14799,27900,refurb
OnePlus,OnePlus Nord CE 6 5G,7-May-26,0.6,128,Excellent,31799,32099,refurb
OnePlus,OnePlus Nord CE 6 5G,7-May-26,0.6,256,Excellent,35099,34999,refurb
OnePlus,OnePlus Nord CE 6 5G,7-May-26,0.6,128,Fair,29399,32099,refurb
OnePlus,OnePlus Nord CE 6 5G,7-May-26,0.6,256,Fair,32499,34999,refurb
OnePlus,OnePlus Nord CE 6 5G,7-May-26,0.6,128,Good,30499,32099,refurb
OnePlus,OnePlus Nord CE 6 5G,7-May-26,0.6,256,Good,33799,34999,refurb
OnePlus,OnePlus Nord CE 6 Lite 5G,7-May-26,0.6,128,Excellent,25149,26299,refurb
OnePlus,OnePlus Nord CE 6 Lite 5G,7-May-26,0.6,256,Excellent,28999,29299,refurb
OnePlus,OnePlus Nord CE 6 Lite 5G,7-May-26,0.6,128,Fair,24099,26299,refurb
OnePlus,OnePlus Nord CE 6 Lite 5G,7-May-26,0.6,256,Fair,26899,29299,refurb
OnePlus,OnePlus Nord CE 6 Lite 5G,7-May-26,0.6,128,Good,24199,26299,refurb
OnePlus,OnePlus Nord CE 6 Lite 5G,7-May-26,0.6,256,Good,27899,29299,refurb
OnePlus,OnePlus Nord CE4 Lite 5G,24-Jun-24,2.4,128,Excellent,17499,21599,refurb
OnePlus,OnePlus Nord CE4 Lite 5G,24-Jun-24,2.4,256,Excellent,18999,26999,refurb
OnePlus,OnePlus Nord CE4 Lite 5G,24-Jun-24,2.4,128,Fair,16299,21599,refurb
OnePlus,OnePlus Nord CE4 Lite 5G,24-Jun-24,2.4,256,Fair,17599,26999,refurb
OnePlus,OnePlus Nord CE4 Lite 5G,24-Jun-24,2.4,128,Good,16899,21599,refurb
OnePlus,OnePlus Nord CE4 Lite 5G,24-Jun-24,2.4,256,Good,18299,26999,refurb
OnePlus,OnePlus Nord N10 5G,26-Oct-20,6.1,128,Excellent,19399,27599,refurb
OnePlus,OnePlus Nord N10 5G,26-Oct-20,6.1,128,Good,18699,27599,refurb
OnePlus,Oneplus 15R,17-Dec-25,1.0,256,Excellent,49799,47099,refurb
OnePlus,Oneplus 15R,17-Dec-25,1.0,512,Excellent,60699,51599,refurb
OnePlus,Oneplus 15R,17-Dec-25,1.0,256,Fair,46099,47099,refurb
OnePlus,Oneplus 15R,17-Dec-25,1.0,512,Fair,56099,51599,refurb
OnePlus,Oneplus 15R,17-Dec-25,1.0,256,Good,47899,47099,refurb
OnePlus,Oneplus 15R,17-Dec-25,1.0,512,Good,58299,51599,refurb
OnePlus,Oneplus 7T PRO,5-Oct-19,7.2,256,Excellent,19799,61499,refurb
OnePlus,Oneplus 7T PRO,5-Oct-19,7.2,256,Fair,19399,61499,refurb
OnePlus,Oneplus 7T PRO,5-Oct-19,7.2,256,Good,19799,61499,refurb
OnePlus,Oneplus Nord CE4 5G,1-Apr-24,2.7,128,Excellent,18799,33999,refurb
OnePlus,Oneplus Nord CE4 5G,1-Apr-24,2.7,256,Excellent,19799,35999,refurb
OnePlus,Oneplus Nord CE4 5G,1-Apr-24,2.7,128,Fair,17399,33999,refurb
OnePlus,Oneplus Nord CE4 5G,1-Apr-24,2.7,256,Fair,18699,35999,refurb
OnePlus,Oneplus Nord CE4 5G,1-Apr-24,2.7,128,Good,18099,33999,refurb
OnePlus,Oneplus Nord CE4 5G,1-Apr-24,2.7,256,Good,19399,35999,refurb
OnePlus,Oneplus Open,19-Oct-23,3.1,512,Excellent,82199,129799,refurb
OnePlus,Oneplus Open,19-Oct-23,3.1,512,Fair,76199,129799,refurb
OnePlus,Oneplus Open,19-Oct-23,3.1,512,Good,79299,129799,refurb
Oppo,OPPO A11K,22-Jun-20,6.4,32,Excellent,8399,9699,refurb
Oppo,OPPO A11K,22-Jun-20,6.4,32,Fair,7899,9699,refurb
Oppo,OPPO A11K,22-Jun-20,6.4,32,Good,8099,9699,refurb
Oppo,OPPO A12,20-Apr-20,6.6,32,Excellent,7599,10000,refurb
Oppo,OPPO A12,20-Apr-20,6.6,64,Excellent,8099,12600,refurb
Oppo,OPPO A12,20-Apr-20,6.6,32,Fair,7199,10000,refurb
Oppo,OPPO A12,20-Apr-20,6.6,64,Fair,7699,12600,refurb
Oppo,OPPO A12,20-Apr-20,6.6,32,Good,7399,10000,refurb
Oppo,OPPO A12,20-Apr-20,6.6,64,Good,7899,12600,refurb
Oppo,OPPO A15,15-Oct-20,6.1,32,Excellent,8499,10500,refurb
Oppo,OPPO A15,15-Oct-20,6.1,32,Fair,7999,10500,refurb
Oppo,OPPO A15,15-Oct-20,6.1,32,Good,8249,10500,refurb
Oppo,OPPO A15s,18-Dec-20,6.0,64,Excellent,10299,12500,refurb
Oppo,OPPO A15s,18-Dec-20,6.0,128,Excellent,11099,14200,refurb
Oppo,OPPO A15s,18-Dec-20,6.0,64,Fair,9599,12500,refurb
Oppo,OPPO A15s,18-Dec-20,6.0,128,Fair,10199,14200,refurb
Oppo,OPPO A15s,18-Dec-20,6.0,64,Good,9899,12500,refurb
Oppo,OPPO A15s,18-Dec-20,6.0,128,Good,10699,14200,refurb
Oppo,OPPO A16,20-Sep-21,5.2,64,Excellent,8799,15990,refurb
Oppo,OPPO A16,20-Sep-21,5.2,64,Fair,8199,15990,refurb
Oppo,OPPO A16,20-Sep-21,5.2,64,Good,8499,15990,refurb
Oppo,OPPO A16K,12-Jan-22,4.9,32,Excellent,8799,11000,refurb
Oppo,OPPO A16K,12-Jan-22,4.9,64,Excellent,9399,11800,refurb
Oppo,OPPO A16K,12-Jan-22,4.9,32,Fair,8199,11000,refurb
Oppo,OPPO A16K,12-Jan-22,4.9,64,Fair,8799,11800,refurb
Oppo,OPPO A16K,12-Jan-22,4.9,32,Good,8499,11000,refurb
Oppo,OPPO A16K,12-Jan-22,4.9,64,Good,9099,11800,refurb
Oppo,OPPO A16e,17-Mar-22,4.7,32,Excellent,7699,11300,refurb
Oppo,OPPO A16e,17-Mar-22,4.7,64,Excellent,8999,12800,refurb
Oppo,OPPO A16e,17-Mar-22,4.7,32,Fair,7299,11300,refurb
Oppo,OPPO A16e,17-Mar-22,4.7,64,Fair,8399,12800,refurb
Oppo,OPPO A16e,17-Mar-22,4.7,32,Good,7499,11300,refurb
Oppo,OPPO A16e,17-Mar-22,4.7,64,Good,8699,12800,refurb
Oppo,OPPO A17,29-Sep-22,4.2,64,Excellent,9399,13099,refurb
Oppo,OPPO A17,29-Sep-22,4.2,64,Fair,8799,13099,refurb
Oppo,OPPO A17,29-Sep-22,4.2,64,Good,9099,13099,refurb
Oppo,OPPO A17K,13-Oct-22,4.1,64,Excellent,7799,16199,refurb
Oppo,OPPO A17K,13-Oct-22,4.1,64,Fair,7399,16199,refurb
Oppo,OPPO A17K,13-Oct-22,4.1,64,Good,7599,16199,refurb
Oppo,OPPO A3 5G,19-Aug-24,2.3,128,Excellent,13399,19399,refurb
Oppo,OPPO A3 5G,19-Aug-24,2.3,128,Fair,12399,19399,refurb
Oppo,OPPO A3 5G,19-Aug-24,2.3,128,Good,12899,19399,refurb
Oppo,OPPO A3 Pro 5G,21-Jun-24,2.5,128,Excellent,15299,20699,refurb
Oppo,OPPO A3 Pro 5G,21-Jun-24,2.5,256,Excellent,16299,25699,refurb
Oppo,OPPO A3 Pro 5G,21-Jun-24,2.5,128,Fair,14299,20699,refurb
Oppo,OPPO A3 Pro 5G,21-Jun-24,2.5,256,Fair,15199,25699,refurb
Oppo,OPPO A3 Pro 5G,21-Jun-24,2.5,128,Good,14799,20699,refurb
Oppo,OPPO A3 Pro 5G,21-Jun-24,2.5,256,Good,15699,25699,refurb
Oppo,OPPO A31,13-Feb-20,6.8,64,Excellent,11099,12600,refurb
Oppo,OPPO A31,13-Feb-20,6.8,128,Excellent,11799,14500,refurb
Oppo,OPPO A31,13-Feb-20,6.8,64,Fair,10199,12600,refurb
Oppo,OPPO A31,13-Feb-20,6.8,128,Fair,10999,14500,refurb
Oppo,OPPO A31,13-Feb-20,6.8,64,Good,10699,12600,refurb
Oppo,OPPO A31,13-Feb-20,6.8,128,Good,11399,14500,refurb
Oppo,OPPO A33 2020,28-Sep-20,6.2,32,Excellent,9499,12990,refurb
Oppo,OPPO A33 2020,28-Sep-20,6.2,32,Fair,8899,12990,refurb
Oppo,OPPO A33 2020,28-Sep-20,6.2,32,Good,9199,12990,refurb
Oppo,OPPO A38,8-Sep-23,3.2,128,Excellent,11449,14159,refurb
Oppo,OPPO A38,8-Sep-23,3.2,128,Fair,10599,14159,refurb
Oppo,OPPO A38,8-Sep-23,3.2,128,Good,10999,14159,refurb
Oppo,OPPO A3x,30-Sep-24,2.2,64,Excellent,7999,14899,refurb
Oppo,OPPO A3x,30-Sep-24,2.2,128,Excellent,8599,16099,refurb
Oppo,OPPO A3x,30-Sep-24,2.2,64,Fair,7499,14899,refurb
Oppo,OPPO A3x,30-Sep-24,2.2,128,Fair,7999,16099,refurb
Oppo,OPPO A3x,30-Sep-24,2.2,64,Good,7699,14899,refurb
Oppo,OPPO A3x,30-Sep-24,2.2,128,Good,8299,16099,refurb
Oppo,OPPO A3x 5G,1-Aug-24,2.3,64,Excellent,7999,13799,refurb
Oppo,OPPO A3x 5G,1-Aug-24,2.3,128,Excellent,8599,14999,refurb
Oppo,OPPO A3x 5G,1-Aug-24,2.3,64,Fair,7499,13799,refurb
Oppo,OPPO A3x 5G,1-Aug-24,2.3,128,Fair,7999,14999,refurb
Oppo,OPPO A3x 5G,1-Aug-24,2.3,64,Good,7699,13799,refurb
Oppo,OPPO A3x 5G,1-Aug-24,2.3,128,Good,8299,14999,refurb
Oppo,OPPO A5 2020,21-Sep-19,7.2,64,Excellent,9299,13200,refurb
Oppo,OPPO A5 2020,21-Sep-19,7.2,128,Excellent,11249,16900,refurb
Oppo,OPPO A5 2020,21-Sep-19,7.2,64,Fair,9049,13200,refurb
Oppo,OPPO A5 2020,21-Sep-19,7.2,128,Fair,10399,16900,refurb
Oppo,OPPO A5 2020,21-Sep-19,7.2,64,Good,8999,13200,refurb
Oppo,OPPO A5 2020,21-Sep-19,7.2,128,Good,10799,16900,refurb
Oppo,OPPO A5 5G,20-Jun-25,1.5,128,Excellent,15649,18599,refurb
Oppo,OPPO A5 5G,20-Jun-25,1.5,128,Fair,14899,18599,refurb
Oppo,OPPO A5 5G,20-Jun-25,1.5,128,Good,15099,18599,refurb
Oppo,OPPO A5 Pro 5G,24-Apr-25,1.6,128,Excellent,16299,20599,refurb
Oppo,OPPO A5 Pro 5G,24-Apr-25,1.6,256,Excellent,17799,22799,refurb
Oppo,OPPO A5 Pro 5G,24-Apr-25,1.6,128,Fair,15099,20599,refurb
Oppo,OPPO A5 Pro 5G,24-Apr-25,1.6,256,Fair,16599,22799,refurb
Oppo,OPPO A5 Pro 5G,24-Apr-25,1.6,128,Good,15699,20599,refurb
Oppo,OPPO A5 Pro 5G,24-Apr-25,1.6,256,Good,17199,22799,refurb
Oppo,OPPO A52,20-Apr-20,6.6,128,Excellent,10199,19800,refurb
Oppo,OPPO A52,20-Apr-20,6.6,128,Fair,9599,19800,refurb
Oppo,OPPO A52,20-Apr-20,6.6,128,Good,9899,19800,refurb
Oppo,OPPO A53,20-Aug-20,6.3,64,Excellent,7899,13300,refurb
Oppo,OPPO A53,20-Aug-20,6.3,128,Excellent,8499,15200,refurb
Oppo,OPPO A53,20-Aug-20,6.3,64,Fair,7399,13300,refurb
Oppo,OPPO A53,20-Aug-20,6.3,128,Fair,7899,15200,refurb
Oppo,OPPO A53,20-Aug-20,6.3,64,Good,7599,13300,refurb
Oppo,OPPO A53,20-Aug-20,6.3,128,Good,8199,15200,refurb
Oppo,OPPO A53s 5G,2-May-21,5.6,128,Excellent,15399,27199,refurb
Oppo,OPPO A53s 5G,2-May-21,5.6,128,Fair,14799,27199,refurb
Oppo,OPPO A53s 5G,2-May-21,5.6,128,Good,14899,27199,refurb
Oppo,OPPO A54,19-Apr-21,5.6,64,Excellent,8699,14300,refurb
Oppo,OPPO A54,19-Apr-21,5.6,128,Excellent,9649,15900,refurb
Oppo,OPPO A54,19-Apr-21,5.6,64,Fair,8099,14300,refurb
Oppo,OPPO A54,19-Apr-21,5.6,128,Fair,9399,15900,refurb
Oppo,OPPO A54,19-Apr-21,5.6,64,Good,8399,14300,refurb
Oppo,OPPO A54,19-Apr-21,5.6,128,Good,9349,15900,refurb
Oppo,OPPO A55,1-Oct-21,5.2,64,Excellent,9599,15200,refurb
Oppo,OPPO A55,1-Oct-21,5.2,128,Excellent,10299,17500,refurb
Oppo,OPPO A55,1-Oct-21,5.2,64,Fair,8999,15200,refurb
Oppo,OPPO A55,1-Oct-21,5.2,128,Fair,9699,17500,refurb
Oppo,OPPO A55,1-Oct-21,5.2,64,Good,9299,15200,refurb
Oppo,OPPO A55,1-Oct-21,5.2,128,Good,9999,17500,refurb
Oppo,OPPO A57 2022,20-Jun-22,4.5,64,Excellent,8899,13199,refurb
Oppo,OPPO A57 2022,20-Jun-22,4.5,64,Fair,8299,13199,refurb
Oppo,OPPO A57 2022,20-Jun-22,4.5,64,Good,8599,13199,refurb
Oppo,OPPO A58,8-Aug-23,3.3,128,Excellent,11799,12699,refurb
Oppo,OPPO A58,8-Aug-23,3.3,128,Fair,10999,12699,refurb
Oppo,OPPO A58,8-Aug-23,3.3,128,Good,11399,12699,refurb
Oppo,OPPO A59 5G,22-Dec-23,2.9,128,Excellent,12149,15999,refurb
Oppo,OPPO A59 5G,22-Dec-23,2.9,128,Fair,11899,15999,refurb
Oppo,OPPO A59 5G,22-Dec-23,2.9,128,Good,11749,15999,refurb
Oppo,OPPO A5X,4-Aug-25,1.3,64,Excellent,8499,12799,refurb
Oppo,OPPO A5X,4-Aug-25,1.3,128,Excellent,9099,13699,refurb
Oppo,OPPO A5X,4-Aug-25,1.3,64,Fair,7899,12799,refurb
Oppo,OPPO A5X,4-Aug-25,1.3,128,Fair,8499,13699,refurb
Oppo,OPPO A5X,4-Aug-25,1.3,64,Good,8199,12799,refurb
Oppo,OPPO A5X,4-Aug-25,1.3,128,Good,8799,13699,refurb
Oppo,OPPO A5s,22-Apr-19,7.6,32,Excellent,9149,9900,refurb
Oppo,OPPO A5s,22-Apr-19,7.6,64,Excellent,9899,10900,refurb
Oppo,OPPO A5s,22-Apr-19,7.6,32,Fair,8549,9900,refurb
Oppo,OPPO A5s,22-Apr-19,7.6,64,Fair,9299,10900,refurb
Oppo,OPPO A5s,22-Apr-19,7.6,32,Good,8849,9900,refurb
Oppo,OPPO A5s,22-Apr-19,7.6,64,Good,9599,10900,refurb
Oppo,OPPO A5x 5G,23-May-25,1.5,64,Excellent,11899,12799,refurb
Oppo,OPPO A5x 5G,23-May-25,1.5,128,Excellent,13899,15399,refurb
Oppo,OPPO A5x 5G,23-May-25,1.5,64,Fair,11099,12799,refurb
Oppo,OPPO A5x 5G,23-May-25,1.5,128,Fair,13199,15399,refurb
Oppo,OPPO A5x 5G,23-May-25,1.5,64,Good,11499,12799,refurb
Oppo,OPPO A5x 5G,23-May-25,1.5,128,Good,13399,15399,refurb
Oppo,OPPO A6 5G,20-Jan-26,0.9,128,Excellent,24199,23799,refurb
Oppo,OPPO A6 5G,20-Jan-26,0.9,256,Excellent,26699,27999,refurb
Oppo,OPPO A6 5G,20-Jan-26,0.9,128,Fair,22249,23799,refurb
Oppo,OPPO A6 5G,20-Jan-26,0.9,256,Fair,24699,27999,refurb
Oppo,OPPO A6 5G,20-Jan-26,0.9,128,Good,23299,23799,refurb
Oppo,OPPO A6 5G,20-Jan-26,0.9,256,Good,25699,27999,refurb
Oppo,OPPO A6 Pro 5G,5-Jan-26,0.9,128,Excellent,27399,26999,refurb
Oppo,OPPO A6 Pro 5G,5-Jan-26,0.9,256,Excellent,30199,28999,refurb
Oppo,OPPO A6 Pro 5G,5-Jan-26,0.9,128,Fair,25399,26999,refurb
Oppo,OPPO A6 Pro 5G,5-Jan-26,0.9,256,Fair,27999,28999,refurb
Oppo,OPPO A6 Pro 5G,5-Jan-26,0.9,128,Good,26399,26999,refurb
Oppo,OPPO A6 Pro 5G,5-Jan-26,0.9,256,Good,29099,28999,refurb
Oppo,OPPO A6c,26-May-26,0.5,64,Excellent,14849,22799,refurb
Oppo,OPPO A6c,26-May-26,0.5,128,Excellent,16399,24199,refurb
Oppo,OPPO A6c,26-May-26,0.5,64,Fair,13899,22799,refurb
Oppo,OPPO A6c,26-May-26,0.5,128,Fair,15299,24199,refurb
Oppo,OPPO A6c,26-May-26,0.5,64,Good,14249,22799,refurb
Oppo,OPPO A6c,26-May-26,0.5,128,Good,15899,24199,refurb
Oppo,OPPO A6s 5G,18-Mar-26,0.7,128,Excellent,21699,29999,refurb
Oppo,OPPO A6s 5G,18-Mar-26,0.7,128,Fair,20349,29999,refurb
Oppo,OPPO A6s 5G,18-Mar-26,0.7,128,Good,21699,29999,refurb
Oppo,OPPO A6x 5G,2-Dec-25,1.0,64,Excellent,17899,34999,refurb
Oppo,OPPO A6x 5G,2-Dec-25,1.0,128,Excellent,20449,43999,refurb
Oppo,OPPO A6x 5G,2-Dec-25,1.0,64,Fair,16599,34999,refurb
Oppo,OPPO A6x 5G,2-Dec-25,1.0,128,Fair,18899,43999,refurb
Oppo,OPPO A6x 5G,2-Dec-25,1.0,64,Good,17199,34999,refurb
Oppo,OPPO A6x 5G,2-Dec-25,1.0,128,Good,19699,43999,refurb
Oppo,OPPO A74 5G,1-May-21,5.6,128,Excellent,13099,20990,refurb
Oppo,OPPO A74 5G,1-May-21,5.6,128,Fair,12199,20990,refurb
Oppo,OPPO A74 5G,1-May-21,5.6,128,Good,12599,20990,refurb
Oppo,OPPO A77 2022,3-Aug-22,4.3,64,Excellent,10299,19299,refurb
Oppo,OPPO A77 2022,3-Aug-22,4.3,128,Excellent,11099,15998,refurb
Oppo,OPPO A77 2022,3-Aug-22,4.3,64,Fair,9599,19299,refurb
Oppo,OPPO A77 2022,3-Aug-22,4.3,128,Fair,10299,15998,refurb
Oppo,OPPO A77 2022,3-Aug-22,4.3,64,Good,9899,19299,refurb
Oppo,OPPO A77 2022,3-Aug-22,4.3,128,Good,10699,15998,refurb
Oppo,OPPO A77s,29-Sep-22,4.2,128,Excellent,11999,17999,refurb
Oppo,OPPO A77s,29-Sep-22,4.2,128,Fair,11199,17999,refurb
Oppo,OPPO A77s,29-Sep-22,4.2,128,Good,11599,17999,refurb
Oppo,OPPO A78,1-Aug-23,3.3,128,Excellent,11899,20900,refurb
Oppo,OPPO A78,1-Aug-23,3.3,128,Fair,11099,20900,refurb
Oppo,OPPO A78,1-Aug-23,3.3,128,Good,11499,20900,refurb
Oppo,OPPO A78 5G,16-Jan-23,3.9,128,Excellent,12049,22499,refurb
Oppo,OPPO A78 5G,16-Jan-23,3.9,128,Fair,11399,22499,refurb
Oppo,OPPO A78 5G,16-Jan-23,3.9,128,Good,11649,22499,refurb
Oppo,OPPO A79 5G,27-Oct-23,3.1,128,Excellent,18399,23999,refurb
Oppo,OPPO A79 5G,27-Oct-23,3.1,128,Fair,16849,23999,refurb
Oppo,OPPO A79 5G,27-Oct-23,3.1,128,Good,17699,23999,refurb
Oppo,OPPO A9 2020,10-Sep-19,7.2,128,Excellent,11599,15900,refurb
Oppo,OPPO A9 2020,10-Sep-19,7.2,128,Fair,11099,15900,refurb
Oppo,OPPO A9 2020,10-Sep-19,7.2,128,Good,11199,15900,refurb
Oppo,OPPO A96,17-Mar-22,4.7,128,Excellent,11999,17299,refurb
Oppo,OPPO A96,17-Mar-22,4.7,128,Fair,11199,17299,refurb
Oppo,OPPO A96,17-Mar-22,4.7,128,Good,11599,17299,refurb
Oppo,OPPO F11,5-Mar-19,7.7,64,Excellent,10699,13299,refurb
Oppo,OPPO F11,5-Mar-19,7.7,128,Excellent,12349,14200,refurb
Oppo,OPPO F11,5-Mar-19,7.7,64,Fair,9899,13299,refurb
Oppo,OPPO F11,5-Mar-19,7.7,128,Fair,11999,14200,refurb
Oppo,OPPO F11,5-Mar-19,7.7,64,Good,10299,13299,refurb
Oppo,OPPO F11,5-Mar-19,7.7,128,Good,11949,14200,refurb
Oppo,OPPO F11 Pro,5-Mar-19,7.7,64,Excellent,13799,15000,refurb
Oppo,OPPO F11 Pro,5-Mar-19,7.7,128,Excellent,14799,16200,refurb
Oppo,OPPO F11 Pro,5-Mar-19,7.7,64,Fair,12799,15000,refurb
Oppo,OPPO F11 Pro,5-Mar-19,7.7,128,Fair,13799,16200,refurb
Oppo,OPPO F11 Pro,5-Mar-19,7.7,64,Good,13299,15000,refurb
Oppo,OPPO F11 Pro,5-Mar-19,7.7,128,Good,14299,16200,refurb
Oppo,OPPO F15,16-Jan-20,6.9,128,Excellent,12849,15800,refurb
Oppo,OPPO F15,16-Jan-20,6.9,128,Fair,12799,15800,refurb
Oppo,OPPO F15,16-Jan-20,6.9,128,Good,12399,15800,refurb
Oppo,OPPO F17,2-Sep-20,6.3,64,Excellent,13199,14399,refurb
Oppo,OPPO F17,2-Sep-20,6.3,128,Excellent,14099,19500,refurb
Oppo,OPPO F17,2-Sep-20,6.3,64,Fair,12299,14399,refurb
Oppo,OPPO F17,2-Sep-20,6.3,128,Fair,13099,19500,refurb
Oppo,OPPO F17,2-Sep-20,6.3,64,Good,12699,14399,refurb
Oppo,OPPO F17,2-Sep-20,6.3,128,Good,13599,19500,refurb
Oppo,OPPO F17 PRO,27-Aug-20,6.3,128,Excellent,15599,19900,refurb
Oppo,OPPO F17 PRO,27-Aug-20,6.3,128,Fair,14499,19900,refurb
Oppo,OPPO F17 PRO,27-Aug-20,6.3,128,Good,14999,19900,refurb
Oppo,OPPO F19,6-Apr-21,5.7,128,Excellent,13699,20990,refurb
Oppo,OPPO F19,6-Apr-21,5.7,128,Fair,12799,20990,refurb
Oppo,OPPO F19,6-Apr-21,5.7,128,Good,13199,20990,refurb
Oppo,OPPO F19 Pro Plus 5G,08-Mar-21,5.7,128,Excellent,18199,25699,refurb
Oppo,OPPO F19 Pro Plus 5G,08-Mar-21,5.7,128,Fair,16899,25699,refurb
Oppo,OPPO F19 Pro Plus 5G,08-Mar-21,5.7,128,Good,17499,25699,refurb
Oppo,OPPO F19s,27-Sep-21,5.2,128,Excellent,12999,22990,refurb
Oppo,OPPO F19s,27-Sep-21,5.2,128,Fair,12199,22990,refurb
Oppo,OPPO F19s,27-Sep-21,5.2,128,Good,12599,22990,refurb
Oppo,OPPO F21 Pro,12-Apr-22,4.6,128,Excellent,15599,21999,refurb
Oppo,OPPO F21 Pro,12-Apr-22,4.6,128,Fair,14499,21999,refurb
Oppo,OPPO F21 Pro,12-Apr-22,4.6,128,Good,14999,21999,refurb
Oppo,OPPO F21 Pro 5G,12-Apr-22,4.6,128,Excellent,17099,24499,refurb
Oppo,OPPO F21 Pro 5G,12-Apr-22,4.6,128,Fair,15899,24499,refurb
Oppo,OPPO F21 Pro 5G,12-Apr-22,4.6,128,Good,16499,24499,refurb
Oppo,OPPO F21s Pro,15-Sep-22,4.2,128,Excellent,14899,20999,refurb
Oppo,OPPO F21s Pro,15-Sep-22,4.2,128,Fair,13899,20999,refurb
Oppo,OPPO F21s Pro,15-Sep-22,4.2,128,Good,14399,20999,refurb
Oppo,OPPO F21s Pro 5G,15-Sep-22,4.2,128,Excellent,13299,23999,refurb
Oppo,OPPO F21s Pro 5G,15-Sep-22,4.2,128,Fair,12499,23999,refurb
Oppo,OPPO F21s Pro 5G,15-Sep-22,4.2,128,Good,12899,23999,refurb
Oppo,OPPO F23 5G,15-May-23,3.6,128,Excellent,15399,16499,refurb
Oppo,OPPO F23 5G,15-May-23,3.6,256,Excellent,16499,22499,refurb
Oppo,OPPO F23 5G,15-May-23,3.6,128,Fair,14399,16499,refurb
Oppo,OPPO F23 5G,15-May-23,3.6,256,Fair,15399,22499,refurb
Oppo,OPPO F23 5G,15-May-23,3.6,128,Good,14899,16499,refurb
Oppo,OPPO F23 5G,15-May-23,3.6,256,Good,15899,22499,refurb
Oppo,OPPO F25 Pro 5G,29-Feb-24,2.8,128,Excellent,17399,29999,refurb
Oppo,OPPO F25 Pro 5G,29-Feb-24,2.8,256,Excellent,18699,34999,refurb
Oppo,OPPO F25 Pro 5G,29-Feb-24,2.8,128,Fair,16199,29999,refurb
Oppo,OPPO F25 Pro 5G,29-Feb-24,2.8,256,Fair,17299,34999,refurb
Oppo,OPPO F25 Pro 5G,29-Feb-24,2.8,128,Good,16799,29999,refurb
Oppo,OPPO F25 Pro 5G,29-Feb-24,2.8,256,Good,17999,34999,refurb
Oppo,OPPO F27 5G,20-Aug-24,2.3,128,Excellent,16599,29999,refurb
Oppo,OPPO F27 5G,20-Aug-24,2.3,256,Excellent,17799,29599,refurb
Oppo,OPPO F27 5G,20-Aug-24,2.3,128,Fair,15399,29999,refurb
Oppo,OPPO F27 5G,20-Aug-24,2.3,256,Fair,16599,29599,refurb
Oppo,OPPO F27 5G,20-Aug-24,2.3,128,Good,15999,29999,refurb
Oppo,OPPO F27 5G,20-Aug-24,2.3,256,Good,17199,29599,refurb
Oppo,OPPO F27 Pro Plus 5G,13-Jun-24,2.5,128,Excellent,18799,28999,refurb
Oppo,OPPO F27 Pro Plus 5G,13-Jun-24,2.5,256,Excellent,19799,30999,refurb
Oppo,OPPO F27 Pro Plus 5G,13-Jun-24,2.5,128,Fair,17399,28999,refurb
Oppo,OPPO F27 Pro Plus 5G,13-Jun-24,2.5,256,Fair,18599,30999,refurb
Oppo,OPPO F27 Pro Plus 5G,13-Jun-24,2.5,128,Good,18099,28999,refurb
Oppo,OPPO F27 Pro Plus 5G,13-Jun-24,2.5,256,Good,19299,30999,refurb
Oppo,OPPO F29 5G,20-Mar-25,1.7,128,Excellent,17799,28499,refurb
Oppo,OPPO F29 5G,20-Mar-25,1.7,256,Excellent,19399,30899,refurb
Oppo,OPPO F29 5G,20-Mar-25,1.7,128,Fair,16599,28499,refurb
Oppo,OPPO F29 5G,20-Mar-25,1.7,256,Fair,17999,30899,refurb
Oppo,OPPO F29 5G,20-Mar-25,1.7,128,Good,17199,28499,refurb
Oppo,OPPO F29 5G,20-Mar-25,1.7,256,Good,18699,30899,refurb
Oppo,OPPO F29 Pro 5G,20-Mar-25,1.7,128,Excellent,18699,33299,refurb
Oppo,OPPO F29 Pro 5G,20-Mar-25,1.7,256,Excellent,20699,37999,refurb
Oppo,OPPO F29 Pro 5G,20-Mar-25,1.7,128,Fair,17299,33299,refurb
Oppo,OPPO F29 Pro 5G,20-Mar-25,1.7,256,Fair,19199,37999,refurb
Oppo,OPPO F29 Pro 5G,20-Mar-25,1.7,128,Good,17999,33299,refurb
Oppo,OPPO F29 Pro 5G,20-Mar-25,1.7,256,Good,20049,37999,refurb
Oppo,OPPO F31 5G,15-Sep-25,1.2,128,Excellent,24999,27999,refurb
Oppo,OPPO F31 5G,15-Sep-25,1.2,256,Excellent,27299,29999,refurb
Oppo,OPPO F31 5G,15-Sep-25,1.2,128,Fair,22899,27999,refurb
Oppo,OPPO F31 5G,15-Sep-25,1.2,256,Fair,25299,29999,refurb
Oppo,OPPO F31 5G,15-Sep-25,1.2,128,Good,24099,27999,refurb
Oppo,OPPO F31 5G,15-Sep-25,1.2,256,Good,26299,29999,refurb
Oppo,OPPO F31 Pro 5G,15-Sep-25,1.2,128,Excellent,26599,31999,refurb
Oppo,OPPO F31 Pro 5G,15-Sep-25,1.2,256,Excellent,30399,42599,refurb
Oppo,OPPO F31 Pro 5G,15-Sep-25,1.2,128,Fair,24599,31999,refurb
Oppo,OPPO F31 Pro 5G,15-Sep-25,1.2,256,Fair,28099,42599,refurb
Oppo,OPPO F31 Pro 5G,15-Sep-25,1.2,128,Good,25599,31999,refurb
Oppo,OPPO F31 Pro 5G,15-Sep-25,1.2,256,Good,29199,42599,refurb
Oppo,OPPO F31 Pro Plus 5G,15-Sep-25,1.2,256,Excellent,28499,39999,refurb
Oppo,OPPO F31 Pro Plus 5G,15-Sep-25,1.2,256,Fair,26399,39999,refurb
Oppo,OPPO F31 Pro Plus 5G,15-Sep-25,1.2,256,Good,26499,39999,refurb
Oppo,OPPO F33 5G,15-Apr-26,0.6,128,Excellent,28899,33599,refurb
Oppo,OPPO F33 5G,15-Apr-26,0.6,256,Excellent,32099,36499,refurb
Oppo,OPPO F33 5G,15-Apr-26,0.6,128,Fair,27499,33599,refurb
Oppo,OPPO F33 5G,15-Apr-26,0.6,256,Fair,29699,36499,refurb
Oppo,OPPO F33 5G,15-Apr-26,0.6,128,Good,27349,33599,refurb
Oppo,OPPO F33 5G,15-Apr-26,0.6,256,Good,30899,36499,refurb
Oppo,OPPO F33 Pro 5G,15-Apr-26,0.6,128,Excellent,31999,55999,refurb
Oppo,OPPO F33 Pro 5G,15-Apr-26,0.6,256,Excellent,35499,58999,refurb
Oppo,OPPO F33 Pro 5G,15-Apr-26,0.6,128,Fair,29599,55999,refurb
Oppo,OPPO F33 Pro 5G,15-Apr-26,0.6,256,Fair,32799,58999,refurb
Oppo,OPPO F33 Pro 5G,15-Apr-26,0.6,128,Good,30799,55999,refurb
Oppo,OPPO F33 Pro 5G,15-Apr-26,0.6,256,Good,34099,58999,refurb
Oppo,OPPO Find N2 Flip 5G,15-Feb-23,3.8,256,Excellent,39699,146099,refurb
Oppo,OPPO Find N2 Flip 5G,15-Feb-23,3.8,256,Fair,37799,146099,refurb
Oppo,OPPO Find N2 Flip 5G,15-Feb-23,3.8,256,Good,39299,146099,refurb
Oppo,OPPO Find N3 Flip 5G,12-Oct-23,3.1,256,Excellent,46199,85299,refurb
Oppo,OPPO Find N3 Flip 5G,12-Oct-23,3.1,256,Fair,42699,85299,refurb
Oppo,OPPO Find N3 Flip 5G,12-Oct-23,3.1,256,Good,44399,85299,refurb
Oppo,OPPO Find X2,6-Mar-20,6.7,256,Excellent,36699,69990,refurb
Oppo,OPPO Find X2,6-Mar-20,6.7,256,Fair,33999,69990,refurb
Oppo,OPPO Find X2,6-Mar-20,6.7,256,Good,35299,69990,refurb
Oppo,OPPO Find X8 5G,21-Nov-24,2.0,256,Excellent,50099,89799,refurb
Oppo,OPPO Find X8 5G,21-Nov-24,2.0,512,Excellent,58599,102599,refurb
Oppo,OPPO Find X8 5G,21-Nov-24,2.0,256,Fair,46299,89799,refurb
Oppo,OPPO Find X8 5G,21-Nov-24,2.0,512,Fair,54099,102599,refurb
Oppo,OPPO Find X8 5G,21-Nov-24,2.0,256,Good,48199,89799,refurb
Oppo,OPPO Find X8 5G,21-Nov-24,2.0,512,Good,56299,102599,refurb
Oppo,OPPO Find X8 Pro 5G,21-Nov-24,2.0,512,Excellent,59599,128299,refurb
Oppo,OPPO Find X8 Pro 5G,21-Nov-24,2.0,512,Fair,55199,128299,refurb
Oppo,OPPO Find X8 Pro 5G,21-Nov-24,2.0,512,Good,57399,128299,refurb
Oppo,OPPO Find X9 5G,16-Oct-25,1.1,256,Excellent,65699,79999,refurb
Oppo,OPPO Find X9 5G,16-Oct-25,1.1,512,Excellent,73899,84999,refurb
Oppo,OPPO Find X9 5G,16-Oct-25,1.1,256,Fair,60699,79999,refurb
Oppo,OPPO Find X9 5G,16-Oct-25,1.1,512,Fair,68099,84999,refurb
Oppo,OPPO Find X9 5G,16-Oct-25,1.1,256,Good,63199,79999,refurb
Oppo,OPPO Find X9 5G,16-Oct-25,1.1,512,Good,70899,84999,refurb
Oppo,OPPO Find X9 Pro,16-Oct-25,1.1,512,Excellent,73899,80899,refurb
Oppo,OPPO Find X9 Pro,16-Oct-25,1.1,512,Fair,68099,80899,refurb
Oppo,OPPO Find X9 Pro,16-Oct-25,1.1,512,Good,70899,80899,refurb
Oppo,OPPO Find X9 Ultra,21-Apr-26,0.6,512,Excellent,138399,165899,refurb
Oppo,OPPO Find X9 Ultra,21-Apr-26,0.6,512,Fair,127699,165899,refurb
Oppo,OPPO Find X9 Ultra,21-Apr-26,0.6,512,Good,132999,165899,refurb
Oppo,OPPO Find X9s,21-May-26,0.5,256,Excellent,69399,75299,refurb
Oppo,OPPO Find X9s,21-May-26,0.5,512,Excellent,77599,84799,refurb
Oppo,OPPO Find X9s,21-May-26,0.5,256,Fair,64099,75299,refurb
Oppo,OPPO Find X9s,21-May-26,0.5,512,Fair,71699,84799,refurb
Oppo,OPPO Find X9s,21-May-26,0.5,256,Good,66699,75299,refurb
Oppo,OPPO Find X9s,21-May-26,0.5,512,Good,74599,84799,refurb
Oppo,OPPO K10,23-Mar-22,4.7,128,Excellent,13949,19300,refurb
Oppo,OPPO K10,23-Mar-22,4.7,128,Fair,12949,19300,refurb
Oppo,OPPO K10,23-Mar-22,4.7,128,Good,13449,19300,refurb
Oppo,OPPO K10 5G,8-Jun-22,4.5,128,Excellent,15899,20600,refurb
Oppo,OPPO K10 5G,8-Jun-22,4.5,128,Fair,14499,20600,refurb
Oppo,OPPO K10 5G,8-Jun-22,4.5,128,Good,15349,20600,refurb
Oppo,OPPO K12x 5G,29-Jul-24,2.3,128,Excellent,11899,16799,refurb
Oppo,OPPO K12x 5G,29-Jul-24,2.3,256,Excellent,13699,20599,refurb
Oppo,OPPO K12x 5G,29-Jul-24,2.3,128,Fair,11099,16799,refurb
Oppo,OPPO K12x 5G,29-Jul-24,2.3,256,Fair,12799,20599,refurb
Oppo,OPPO K12x 5G,29-Jul-24,2.3,128,Good,11499,16799,refurb
Oppo,OPPO K12x 5G,29-Jul-24,2.3,256,Good,13199,20599,refurb
Oppo,OPPO K13 5G,21-Apr-25,1.6,128,Excellent,18099,19799,refurb
Oppo,OPPO K13 5G,21-Apr-25,1.6,256,Excellent,19099,20199,refurb
Oppo,OPPO K13 5G,21-Apr-25,1.6,128,Fair,16799,19799,refurb
Oppo,OPPO K13 5G,21-Apr-25,1.6,256,Fair,17699,20199,refurb
Oppo,OPPO K13 5G,21-Apr-25,1.6,128,Good,17399,19799,refurb
Oppo,OPPO K13 5G,21-Apr-25,1.6,256,Good,18399,20199,refurb
Oppo,OPPO K13 Turbo 5G,11-Aug-25,1.3,128,Excellent,22299,26999,refurb
Oppo,OPPO K13 Turbo 5G,11-Aug-25,1.3,256,Excellent,23899,35999,refurb
Oppo,OPPO K13 Turbo 5G,11-Aug-25,1.3,128,Fair,19799,26999,refurb
Oppo,OPPO K13 Turbo 5G,11-Aug-25,1.3,256,Fair,22199,35999,refurb
Oppo,OPPO K13 Turbo 5G,11-Aug-25,1.3,128,Good,21499,26999,refurb
Oppo,OPPO K13 Turbo 5G,11-Aug-25,1.3,256,Good,22999,35999,refurb
Oppo,OPPO K13 Turbo Pro 5G,11-Aug-25,1.3,256,Excellent,26249,44999,refurb
Oppo,OPPO K13 Turbo Pro 5G,11-Aug-25,1.3,256,Fair,23599,44999,refurb
Oppo,OPPO K13 Turbo Pro 5G,11-Aug-25,1.3,256,Good,25299,44999,refurb
Oppo,OPPO K13x 5G,23-Jun-25,1.4,128,Excellent,13199,16999,refurb
Oppo,OPPO K13x 5G,23-Jun-25,1.4,128,Fair,12299,16999,refurb
Oppo,OPPO K13x 5G,23-Jun-25,1.4,128,Good,12699,16999,refurb
Oppo,OPPO K14 5G,17-Mar-26,0.7,128,Excellent,21499,25999,refurb
Oppo,OPPO K14 5G,17-Mar-26,0.7,256,Excellent,24349,29999,refurb
Oppo,OPPO K14 5G,17-Mar-26,0.7,128,Fair,19799,25999,refurb
Oppo,OPPO K14 5G,17-Mar-26,0.7,256,Fair,22549,29999,refurb
Oppo,OPPO K14 5G,17-Mar-26,0.7,128,Good,20699,25999,refurb
Oppo,OPPO K14 5G,17-Mar-26,0.7,256,Good,23399,29999,refurb
Oppo,OPPO K14x 5G,10-Feb-26,0.8,64,Excellent,15699,14299,refurb
Oppo,OPPO K14x 5G,10-Feb-26,0.8,128,Excellent,19549,18299,refurb
Oppo,OPPO K14x 5G,10-Feb-26,0.8,64,Fair,14499,14299,refurb
Oppo,OPPO K14x 5G,10-Feb-26,0.8,128,Fair,19399,18299,refurb
Oppo,OPPO K14x 5G,10-Feb-26,0.8,64,Good,15099,14299,refurb
Oppo,OPPO K14x 5G,10-Feb-26,0.8,128,Good,18649,18299,refurb
Oppo,OPPO Reno 10x Zoom,5-Apr-19,7.7,128,Excellent,18899,28000,refurb
Oppo,OPPO Reno 10x Zoom,5-Apr-19,7.7,128,Fair,17499,28000,refurb
Oppo,OPPO Reno 10x Zoom,5-Apr-19,7.7,128,Good,18199,28000,refurb
Oppo,OPPO Reno 15c 5G,8-Jan-26,0.9,256,Excellent,35949,54999,refurb
Oppo,OPPO Reno 15c 5G,8-Jan-26,0.9,256,Fair,32099,54999,refurb
Oppo,OPPO Reno 15c 5G,8-Jan-26,0.9,256,Good,34599,54999,refurb
Oppo,OPPO Reno 2,5-Aug-19,7.3,256,Excellent,13499,39900,refurb
Oppo,OPPO Reno 2,5-Aug-19,7.3,256,Fair,12599,39900,refurb
Oppo,OPPO Reno 2,5-Aug-19,7.3,256,Good,12999,39900,refurb
Oppo,OPPO Reno 2Z,5-Aug-19,7.3,128,Excellent,18899,22399,refurb
Oppo,OPPO Reno 2Z,5-Aug-19,7.3,256,Excellent,19799,24999,refurb
Oppo,OPPO Reno 2Z,5-Aug-19,7.3,128,Fair,17499,22399,refurb
Oppo,OPPO Reno 2Z,5-Aug-19,7.3,256,Fair,18999,24999,refurb
Oppo,OPPO Reno 2Z,5-Aug-19,7.3,128,Good,18199,22399,refurb
Oppo,OPPO Reno 2Z,5-Aug-19,7.3,256,Good,19699,24999,refurb
Oppo,OPPO Reno10 5G,10-Jul-23,3.4,256,Excellent,19799,33799,refurb
Oppo,OPPO Reno10 5G,10-Jul-23,3.4,256,Fair,18599,33799,refurb
Oppo,OPPO Reno10 5G,10-Jul-23,3.4,256,Good,19299,33799,refurb
Oppo,OPPO Reno10 Pro 5G,10-Jul-23,3.4,256,Excellent,23699,40999,refurb
Oppo,OPPO Reno10 Pro 5G,10-Jul-23,3.4,256,Fair,21999,40999,refurb
Oppo,OPPO Reno10 Pro 5G,10-Jul-23,3.4,256,Good,22799,40999,refurb
Oppo,OPPO Reno10 Pro Plus 5G,10-Jul-23,3.4,256,Excellent,30299,57999,refurb
Oppo,OPPO Reno10 Pro Plus 5G,10-Jul-23,3.4,256,Fair,28099,57999,refurb
Oppo,OPPO Reno10 Pro Plus 5G,10-Jul-23,3.4,256,Good,29199,57999,refurb
Oppo,OPPO Reno11 5G,12-Jan-24,2.9,128,Excellent,18699,32099,refurb
Oppo,OPPO Reno11 5G,12-Jan-24,2.9,256,Excellent,19799,36399,refurb
Oppo,OPPO Reno11 5G,12-Jan-24,2.9,128,Fair,17299,32099,refurb
Oppo,OPPO Reno11 5G,12-Jan-24,2.9,256,Fair,18599,36399,refurb
Oppo,OPPO Reno11 5G,12-Jan-24,2.9,128,Good,17999,32099,refurb
Oppo,OPPO Reno11 5G,12-Jan-24,2.9,256,Good,19299,36399,refurb
Oppo,OPPO Reno11 Pro 5G,12-Jan-24,2.9,256,Excellent,30099,49999,refurb
Oppo,OPPO Reno11 Pro 5G,12-Jan-24,2.9,256,Fair,27799,49999,refurb
Oppo,OPPO Reno11 Pro 5G,12-Jan-24,2.9,256,Good,28899,49999,refurb
Oppo,OPPO Reno12 5G,12-Jul-24,2.4,256,Excellent,19799,38699,refurb
Oppo,OPPO Reno12 5G,12-Jul-24,2.4,256,Fair,18599,38699,refurb
Oppo,OPPO Reno12 5G,12-Jul-24,2.4,256,Good,19299,38699,refurb
Oppo,OPPO Reno12 Pro 5G,12-Jul-24,2.4,256,Excellent,36099,43099,refurb
Oppo,OPPO Reno12 Pro 5G,12-Jul-24,2.4,512,Excellent,39999,52699,refurb
Oppo,OPPO Reno12 Pro 5G,12-Jul-24,2.4,256,Fair,33399,43099,refurb
Oppo,OPPO Reno12 Pro 5G,12-Jul-24,2.4,512,Fair,36999,52699,refurb
Oppo,OPPO Reno12 Pro 5G,12-Jul-24,2.4,256,Good,34699,43099,refurb
Oppo,OPPO Reno12 Pro 5G,12-Jul-24,2.4,512,Good,38499,52699,refurb
Oppo,OPPO Reno13 5G,9-Jan-25,1.9,128,Excellent,26499,41999,refurb
Oppo,OPPO Reno13 5G,9-Jan-25,1.9,256,Excellent,28399,43999,refurb
Oppo,OPPO Reno13 5G,9-Jan-25,1.9,512,Excellent,30999,39499,refurb
Oppo,OPPO Reno13 5G,9-Jan-25,1.9,128,Fair,24599,41999,refurb
Oppo,OPPO Reno13 5G,9-Jan-25,1.9,256,Fair,26299,43999,refurb
Oppo,OPPO Reno13 5G,9-Jan-25,1.9,512,Fair,28599,39499,refurb
Oppo,OPPO Reno13 5G,9-Jan-25,1.9,128,Good,25499,41999,refurb
Oppo,OPPO Reno13 5G,9-Jan-25,1.9,256,Good,27299,43999,refurb
Oppo,OPPO Reno13 5G,9-Jan-25,1.9,512,Good,29699,39499,refurb
Oppo,OPPO Reno13 Pro 5G,9-Jan-25,1.9,256,Excellent,34699,64199,refurb
Oppo,OPPO Reno13 Pro 5G,9-Jan-25,1.9,512,Excellent,39799,70699,refurb
Oppo,OPPO Reno13 Pro 5G,9-Jan-25,1.9,256,Fair,32099,64199,refurb
Oppo,OPPO Reno13 Pro 5G,9-Jan-25,1.9,512,Fair,37599,70699,refurb
Oppo,OPPO Reno13 Pro 5G,9-Jan-25,1.9,256,Good,33399,64199,refurb
Oppo,OPPO Reno13 Pro 5G,9-Jan-25,1.9,512,Good,39099,70699,refurb
Oppo,OPPO Reno14 5G,3-Jul-25,1.4,256,Excellent,37099,44899,refurb
Oppo,OPPO Reno14 5G,3-Jul-25,1.4,512,Excellent,42199,46899,refurb
Oppo,OPPO Reno14 5G,3-Jul-25,1.4,256,Fair,34299,44899,refurb
Oppo,OPPO Reno14 5G,3-Jul-25,1.4,512,Fair,39099,46899,refurb
Oppo,OPPO Reno14 5G,3-Jul-25,1.4,256,Good,35699,44899,refurb
Oppo,OPPO Reno14 5G,3-Jul-25,1.4,512,Good,40099,46899,refurb
Oppo,OPPO Reno14 Pro 5G,3-Jul-25,1.4,256,Excellent,38999,56699,refurb
Oppo,OPPO Reno14 Pro 5G,3-Jul-25,1.4,512,Excellent,41799,59499,refurb
Oppo,OPPO Reno14 Pro 5G,3-Jul-25,1.4,256,Fair,36099,56699,refurb
Oppo,OPPO Reno14 Pro 5G,3-Jul-25,1.4,512,Fair,38699,59499,refurb
Oppo,OPPO Reno14 Pro 5G,3-Jul-25,1.4,256,Good,37499,56699,refurb
Oppo,OPPO Reno14 Pro 5G,3-Jul-25,1.4,512,Good,39699,59499,refurb
Oppo,OPPO Reno15 5G,8-Jan-26,0.9,256,Excellent,40849,54999,refurb
Oppo,OPPO Reno15 5G,8-Jan-26,0.9,512,Excellent,46199,52099,refurb
Oppo,OPPO Reno15 5G,8-Jan-26,0.9,256,Fair,38899,54999,refurb
Oppo,OPPO Reno15 5G,8-Jan-26,0.9,512,Fair,42699,52099,refurb
Oppo,OPPO Reno15 5G,8-Jan-26,0.9,256,Good,39049,54999,refurb
Oppo,OPPO Reno15 5G,8-Jan-26,0.9,512,Good,44399,52099,refurb
Oppo,OPPO Reno15 Pro 5G,8-Jan-26,0.9,256,Excellent,61099,74999,refurb
Oppo,OPPO Reno15 Pro 5G,8-Jan-26,0.9,512,Excellent,65699,79999,refurb
Oppo,OPPO Reno15 Pro 5G,8-Jan-26,0.9,256,Fair,56399,74999,refurb
Oppo,OPPO Reno15 Pro 5G,8-Jan-26,0.9,512,Fair,60599,79999,refurb
Oppo,OPPO Reno15 Pro 5G,8-Jan-26,0.9,256,Good,58699,74999,refurb
Oppo,OPPO Reno15 Pro 5G,8-Jan-26,0.9,512,Good,63099,79999,refurb
Oppo,OPPO Reno15 Pro Mini 5G,13-Jan-25,1.9,256,Excellent,49399,64999,refurb
Oppo,OPPO Reno15 Pro Mini 5G,13-Jan-25,1.9,512,Excellent,53199,61099,refurb
Oppo,OPPO Reno15 Pro Mini 5G,13-Jan-25,1.9,256,Fair,45699,64999,refurb
Oppo,OPPO Reno15 Pro Mini 5G,13-Jan-25,1.9,512,Fair,49099,61099,refurb
Oppo,OPPO Reno15 Pro Mini 5G,13-Jan-25,1.9,256,Good,47499,64999,refurb
Oppo,OPPO Reno15 Pro Mini 5G,13-Jan-25,1.9,512,Good,51199,61099,refurb
Oppo,OPPO Reno16 5G,2-Jul-26,0.4,256,Excellent,58799,96899,refurb
Oppo,OPPO Reno16 5G,2-Jul-26,0.4,256,Fair,55099,96899,refurb
Oppo,OPPO Reno16 5G,2-Jul-26,0.4,256,Good,57399,96899,refurb
Oppo,OPPO Reno16c 5G,2-Jul-26,0.4,128,Excellent,43699,56099,refurb
Oppo,OPPO Reno16c 5G,2-Jul-26,0.4,256,Excellent,47799,84899,refurb
Oppo,OPPO Reno16c 5G,2-Jul-26,0.4,128,Fair,39599,56099,refurb
Oppo,OPPO Reno16c 5G,2-Jul-26,0.4,256,Fair,55099,84899,refurb
Oppo,OPPO Reno16c 5G,2-Jul-26,0.4,128,Good,41399,56099,refurb
Oppo,OPPO Reno16c 5G,2-Jul-26,0.4,256,Good,45649,84899,refurb
Oppo,OPPO Reno2 F,5-Aug-19,7.3,128,Excellent,16099,20300,refurb
Oppo,OPPO Reno2 F,5-Aug-19,7.3,256,Excellent,17199,19600,refurb
Oppo,OPPO Reno2 F,5-Aug-19,7.3,128,Fair,14899,20300,refurb
Oppo,OPPO Reno2 F,5-Aug-19,7.3,256,Fair,15999,19600,refurb
Oppo,OPPO Reno2 F,5-Aug-19,7.3,128,Good,15499,20300,refurb
Oppo,OPPO Reno2 F,5-Aug-19,7.3,256,Good,16599,19600,refurb
Oppo,OPPO Reno3 Pro,6-Mar-20,6.7,128,Excellent,16599,21800,refurb
Oppo,OPPO Reno3 Pro,6-Mar-20,6.7,256,Excellent,17799,27900,refurb
Oppo,OPPO Reno3 Pro,6-Mar-20,6.7,128,Fair,15399,21800,refurb
Oppo,OPPO Reno3 Pro,6-Mar-20,6.7,256,Fair,16599,27900,refurb
Oppo,OPPO Reno3 Pro,6-Mar-20,6.7,128,Good,15999,21800,refurb
Oppo,OPPO Reno3 Pro,6-Mar-20,6.7,256,Good,17199,27900,refurb
Oppo,OPPO Reno4 Pro,31-Jul-20,6.3,128,Excellent,18199,34990,refurb
Oppo,OPPO Reno4 Pro,31-Jul-20,6.3,128,Fair,16999,34990,refurb
Oppo,OPPO Reno4 Pro,31-Jul-20,6.3,128,Good,17599,34990,refurb
Oppo,OPPO Reno5 Pro 5G,10-Dec-20,6.0,128,Excellent,18499,38990,refurb
Oppo,OPPO Reno5 Pro 5G,10-Dec-20,6.0,256,Excellent,19799,22099,refurb
Oppo,OPPO Reno5 Pro 5G,10-Dec-20,6.0,512,Excellent,21399,23699,refurb
Oppo,OPPO Reno5 Pro 5G,10-Dec-20,6.0,128,Fair,17199,38990,refurb
Oppo,OPPO Reno5 Pro 5G,10-Dec-20,6.0,256,Fair,18399,22099,refurb
Oppo,OPPO Reno5 Pro 5G,10-Dec-20,6.0,512,Fair,19599,23699,refurb
Oppo,OPPO Reno5 Pro 5G,10-Dec-20,6.0,128,Good,17799,38990,refurb
Oppo,OPPO Reno5 Pro 5G,10-Dec-20,6.0,256,Good,19099,22099,refurb
Oppo,OPPO Reno5 Pro 5G,10-Dec-20,6.0,512,Good,20099,23699,refurb
Oppo,OPPO Reno6 5G,23-Jul-21,5.4,128,Excellent,16399,26399,refurb
Oppo,OPPO Reno6 5G,23-Jul-21,5.4,128,Fair,15199,26399,refurb
Oppo,OPPO Reno6 5G,23-Jul-21,5.4,128,Good,15799,26399,refurb
Oppo,OPPO Reno6 Pro 5G,14-Jul-21,5.4,256,Excellent,19799,39990,refurb
Oppo,OPPO Reno6 Pro 5G,14-Jul-21,5.4,256,Fair,18499,39990,refurb
Oppo,OPPO Reno6 Pro 5G,14-Jul-21,5.4,256,Good,19199,39990,refurb
Oppo,OPPO Reno7 5G,4-Feb-22,4.8,256,Excellent,17399,28399,refurb
Oppo,OPPO Reno7 5G,4-Feb-22,4.8,256,Fair,16199,28399,refurb
Oppo,OPPO Reno7 5G,4-Feb-22,4.8,256,Good,16799,28399,refurb
Oppo,OPPO Reno7 Pro 5G,4-Feb-22,4.8,256,Excellent,19799,47990,refurb
Oppo,OPPO Reno7 Pro 5G,4-Feb-22,4.8,256,Fair,18599,47990,refurb
Oppo,OPPO Reno7 Pro 5G,4-Feb-22,4.8,256,Good,19299,47990,refurb
Oppo,OPPO Reno8 5G,18-Jul-22,4.4,128,Excellent,17499,28799,refurb
Oppo,OPPO Reno8 5G,18-Jul-22,4.4,256,Excellent,18899,20799,refurb
Oppo,OPPO Reno8 5G,18-Jul-22,4.4,128,Fair,16299,28799,refurb
Oppo,OPPO Reno8 5G,18-Jul-22,4.4,256,Fair,17599,20799,refurb
Oppo,OPPO Reno8 5G,18-Jul-22,4.4,128,Good,16899,28799,refurb
Oppo,OPPO Reno8 5G,18-Jul-22,4.4,256,Good,18199,20799,refurb
Oppo,OPPO Reno8 Pro 5G,18-Jul-22,4.4,256,Excellent,19799,44999,refurb
Oppo,OPPO Reno8 Pro 5G,18-Jul-22,4.4,256,Fair,19399,44999,refurb
Oppo,OPPO Reno8 Pro 5G,18-Jul-22,4.4,256,Good,19799,44999,refurb
Oppo,OPPO Reno8T 5G,3-Feb-23,3.8,128,Excellent,18599,31799,refurb
Oppo,OPPO Reno8T 5G,3-Feb-23,3.8,256,Excellent,19799,21999,refurb
Oppo,OPPO Reno8T 5G,3-Feb-23,3.8,128,Fair,17199,31799,refurb
Oppo,OPPO Reno8T 5G,3-Feb-23,3.8,256,Fair,18599,21999,refurb
Oppo,OPPO Reno8T 5G,3-Feb-23,3.8,128,Good,17899,31799,refurb
Oppo,OPPO Reno8T 5G,3-Feb-23,3.8,256,Good,19299,21999,refurb
Oppo,Oppo A18,5-Oct-23,3.2,64,Excellent,9599,10399,refurb
Oppo,Oppo A18,5-Oct-23,3.2,128,Excellent,10199,13999,refurb
Oppo,Oppo A18,5-Oct-23,3.2,64,Fair,8999,10399,refurb
Oppo,Oppo A18,5-Oct-23,3.2,128,Fair,9599,13999,refurb
Oppo,Oppo A18,5-Oct-23,3.2,64,Good,9149,10399,refurb
Oppo,Oppo A18,5-Oct-23,3.2,128,Good,9899,13999,refurb
Oppo,Oppo A76,17-Mar-22,4.7,128,Excellent,10999,21499,refurb
Oppo,Oppo A76,17-Mar-22,4.7,128,Fair,10199,21499,refurb
Oppo,Oppo A76,17-Mar-22,4.7,128,Good,10599,21499,refurb
Oppo,Oppo F19 Pro,08-Mar-20,6.7,128,Excellent,16299,20500,refurb
Oppo,Oppo F19 Pro,08-Mar-20,6.7,256,Excellent,17399,24200,refurb
Oppo,Oppo F19 Pro,08-Mar-20,6.7,128,Fair,15099,20500,refurb
Oppo,Oppo F19 Pro,08-Mar-20,6.7,256,Fair,16199,24200,refurb
Oppo,Oppo F19 Pro,08-Mar-20,6.7,128,Good,15699,20500,refurb
Oppo,Oppo F19 Pro,08-Mar-20,6.7,256,Good,16799,24200,refurb
Realme,Realme 10,9-Jan-23,3.9,64,Excellent,10299,17299,refurb
Realme,Realme 10,9-Jan-23,3.9,128,Excellent,11099,16250,refurb
Realme,Realme 10,9-Jan-23,3.9,64,Fair,9599,17299,refurb
Realme,Realme 10,9-Jan-23,3.9,128,Fair,10299,16250,refurb
Realme,Realme 10,9-Jan-23,3.9,64,Good,9899,17299,refurb
Realme,Realme 10,9-Jan-23,3.9,128,Good,10699,16250,refurb
Realme,Realme 10 Pro 5G,8-Dec-22,4.0,128,Excellent,14199,30899,refurb
Realme,Realme 10 Pro 5G,8-Dec-22,4.0,128,Fair,13199,30899,refurb
Realme,Realme 10 Pro 5G,8-Dec-22,4.0,128,Good,13699,30899,refurb
Realme,Realme 10 Pro Plus 5G,8-Dec-22,4.0,128,Excellent,14699,38899,refurb
Realme,Realme 10 Pro Plus 5G,8-Dec-22,4.0,256,Excellent,16299,34999,refurb
Realme,Realme 10 Pro Plus 5G,8-Dec-22,4.0,128,Fair,14199,38899,refurb
Realme,Realme 10 Pro Plus 5G,8-Dec-22,4.0,256,Fair,15099,34999,refurb
Realme,Realme 10 Pro Plus 5G,8-Dec-22,4.0,128,Good,14199,38899,refurb
Realme,Realme 10 Pro Plus 5G,8-Dec-22,4.0,256,Good,15699,34999,refurb
Realme,Realme 11 5G,23-Aug-23,3.3,128,Excellent,12699,17499,refurb
Realme,Realme 11 5G,23-Aug-23,3.3,256,Excellent,13599,19599,refurb
Realme,Realme 11 5G,23-Aug-23,3.3,128,Fair,11899,17499,refurb
Realme,Realme 11 5G,23-Aug-23,3.3,256,Fair,12699,19599,refurb
Realme,Realme 11 5G,23-Aug-23,3.3,128,Good,12299,17499,refurb
Realme,Realme 11 5G,23-Aug-23,3.3,256,Good,13099,19599,refurb
Realme,Realme 11 Pro 5G,8-Jun-23,3.5,128,Excellent,16399,25599,refurb
Realme,Realme 11 Pro 5G,8-Jun-23,3.5,256,Excellent,18099,29599,refurb
Realme,Realme 11 Pro 5G,8-Jun-23,3.5,128,Fair,15199,25599,refurb
Realme,Realme 11 Pro 5G,8-Jun-23,3.5,256,Fair,16299,29599,refurb
Realme,Realme 11 Pro 5G,8-Jun-23,3.5,128,Good,15799,25599,refurb
Realme,Realme 11 Pro 5G,8-Jun-23,3.5,256,Good,17449,29599,refurb
Realme,Realme 11 Pro Plus 5G,8-Jun-23,3.5,256,Excellent,19449,31599,refurb
Realme,Realme 11 Pro Plus 5G,8-Jun-23,3.5,256,Fair,17799,31599,refurb
Realme,Realme 11 Pro Plus 5G,8-Jun-23,3.5,256,Good,18999,31599,refurb
Realme,Realme 11x 5G,23-Aug-23,3.3,128,Excellent,11849,15599,refurb
Realme,Realme 11x 5G,23-Aug-23,3.3,128,Fair,11199,15599,refurb
Realme,Realme 11x 5G,23-Aug-23,3.3,128,Good,11449,15599,refurb
Realme,Realme 12 5G,6-Mar-24,2.7,128,Excellent,13649,22899,refurb
Realme,Realme 12 5G,6-Mar-24,2.7,128,Fair,12999,22899,refurb
Realme,Realme 12 5G,6-Mar-24,2.7,128,Good,13199,22899,refurb
Realme,Realme 12 Plus 5G,6-Mar-24,2.7,128,Excellent,15099,27999,refurb
Realme,Realme 12 Plus 5G,6-Mar-24,2.7,256,Excellent,16699,36999,refurb
Realme,Realme 12 Plus 5G,6-Mar-24,2.7,512,Excellent,17899,19899,refurb
Realme,Realme 12 Plus 5G,6-Mar-24,2.7,128,Fair,14049,27999,refurb
Realme,Realme 12 Plus 5G,6-Mar-24,2.7,256,Fair,15499,36999,refurb
Realme,Realme 12 Plus 5G,6-Mar-24,2.7,512,Fair,16599,19899,refurb
Realme,Realme 12 Plus 5G,6-Mar-24,2.7,128,Good,14549,27999,refurb
Realme,Realme 12 Plus 5G,6-Mar-24,2.7,256,Good,16099,36999,refurb
Realme,Realme 12 Plus 5G,6-Mar-24,2.7,512,Good,17199,19899,refurb
Realme,Realme 12 Pro 5G,29-Jan-24,2.8,128,Excellent,17899,30999,refurb
Realme,Realme 12 Pro 5G,29-Jan-24,2.8,256,Excellent,19449,35899,refurb
Realme,Realme 12 Pro 5G,29-Jan-24,2.8,128,Fair,16699,30999,refurb
Realme,Realme 12 Pro 5G,29-Jan-24,2.8,256,Fair,17799,35899,refurb
Realme,Realme 12 Pro 5G,29-Jan-24,2.8,128,Good,17299,30999,refurb
Realme,Realme 12 Pro 5G,29-Jan-24,2.8,256,Good,18849,35899,refurb
Realme,Realme 12 Pro Plus 5G,29-Jan-24,2.8,128,Excellent,18299,33999,refurb
Realme,Realme 12 Pro Plus 5G,29-Jan-24,2.8,256,Excellent,20399,38699,refurb
Realme,Realme 12 Pro Plus 5G,29-Jan-24,2.8,128,Fair,16999,33999,refurb
Realme,Realme 12 Pro Plus 5G,29-Jan-24,2.8,256,Fair,18199,38699,refurb
Realme,Realme 12 Pro Plus 5G,29-Jan-24,2.8,128,Good,17599,33999,refurb
Realme,Realme 12 Pro Plus 5G,29-Jan-24,2.8,256,Good,19349,38699,refurb
Realme,Realme 12x 5G,2-Apr-24,2.7,128,Excellent,11399,16699,refurb
Realme,Realme 12x 5G,2-Apr-24,2.7,128,Fair,10599,16699,refurb
Realme,Realme 12x 5G,2-Apr-24,2.7,128,Good,10999,16699,refurb
Realme,Realme 13 5G,29-Aug-24,2.3,128,Excellent,14699,19399,refurb
Realme,Realme 13 5G,29-Aug-24,2.3,256,Excellent,15899,21199,refurb
Realme,Realme 13 5G,29-Aug-24,2.3,128,Fair,13699,19399,refurb
Realme,Realme 13 5G,29-Aug-24,2.3,256,Fair,14799,21199,refurb
Realme,Realme 13 5G,29-Aug-24,2.3,128,Good,14199,19399,refurb
Realme,Realme 13 5G,29-Aug-24,2.3,256,Good,15299,21199,refurb
Realme,Realme 13 Plus 5G,29-Aug-24,2.3,128,Excellent,16199,28699,refurb
Realme,Realme 13 Plus 5G,29-Aug-24,2.3,256,Excellent,17999,38699,refurb
Realme,Realme 13 Plus 5G,29-Aug-24,2.3,128,Fair,14999,28699,refurb
Realme,Realme 13 Plus 5G,29-Aug-24,2.3,256,Fair,16699,38699,refurb
Realme,Realme 13 Plus 5G,29-Aug-24,2.3,128,Good,15599,28699,refurb
Realme,Realme 13 Plus 5G,29-Aug-24,2.3,256,Good,17349,38699,refurb
Realme,Realme 13 Pro 5G,30-Jul-24,2.3,128,Excellent,18499,34699,refurb
Realme,Realme 13 Pro 5G,30-Jul-24,2.3,256,Excellent,19699,38699,refurb
Realme,Realme 13 Pro 5G,30-Jul-24,2.3,512,Excellent,19799,41099,refurb
Realme,Realme 13 Pro 5G,30-Jul-24,2.3,128,Fair,17199,34699,refurb
Realme,Realme 13 Pro 5G,30-Jul-24,2.3,256,Fair,18299,38699,refurb
Realme,Realme 13 Pro 5G,30-Jul-24,2.3,512,Fair,19399,41099,refurb
Realme,Realme 13 Pro 5G,30-Jul-24,2.3,128,Good,17799,34699,refurb
Realme,Realme 13 Pro 5G,30-Jul-24,2.3,256,Good,18999,38699,refurb
Realme,Realme 13 Pro 5G,30-Jul-24,2.3,512,Good,19799,41099,refurb
Realme,Realme 13 Pro Plus 5G,30-Jul-24,2.3,256,Excellent,20799,42599,refurb
Realme,Realme 13 Pro Plus 5G,30-Jul-24,2.3,512,Excellent,23599,37299,refurb
Realme,Realme 13 Pro Plus 5G,30-Jul-24,2.3,256,Fair,19399,42599,refurb
Realme,Realme 13 Pro Plus 5G,30-Jul-24,2.3,512,Fair,21899,37299,refurb
Realme,Realme 13 Pro Plus 5G,30-Jul-24,2.3,256,Good,20399,42599,refurb
Realme,Realme 13 Pro Plus 5G,30-Jul-24,2.3,512,Good,22699,37299,refurb
Realme,Realme 14 Pro 5G,16-Jan-25,1.9,128,Excellent,19799,32199,refurb
Realme,Realme 14 Pro 5G,16-Jan-25,1.9,256,Excellent,23599,34699,refurb
Realme,Realme 14 Pro 5G,16-Jan-25,1.9,128,Fair,18699,32199,refurb
Realme,Realme 14 Pro 5G,16-Jan-25,1.9,256,Fair,21899,34699,refurb
Realme,Realme 14 Pro 5G,16-Jan-25,1.9,128,Good,19399,32199,refurb
Realme,Realme 14 Pro 5G,16-Jan-25,1.9,256,Good,22699,34699,refurb
Realme,Realme 14 Pro Lite 5G,3-Mar-25,1.8,128,Excellent,18899,26199,refurb
Realme,Realme 14 Pro Lite 5G,3-Mar-25,1.8,256,Excellent,19799,28499,refurb
Realme,Realme 14 Pro Lite 5G,3-Mar-25,1.8,128,Fair,17499,26199,refurb
Realme,Realme 14 Pro Lite 5G,3-Mar-25,1.8,256,Fair,19399,28499,refurb
Realme,Realme 14 Pro Lite 5G,3-Mar-25,1.8,128,Good,18199,26199,refurb
Realme,Realme 14 Pro Lite 5G,3-Mar-25,1.8,256,Good,19799,28499,refurb
Realme,Realme 14 Pro Plus 5G,16-Jan-25,1.9,128,Excellent,22899,38499,refurb
Realme,Realme 14 Pro Plus 5G,16-Jan-25,1.9,256,Excellent,25349,41099,refurb
Realme,Realme 14 Pro Plus 5G,16-Jan-25,1.9,512,Excellent,27799,41699,refurb
Realme,Realme 14 Pro Plus 5G,16-Jan-25,1.9,128,Fair,21299,38499,refurb
Realme,Realme 14 Pro Plus 5G,16-Jan-25,1.9,256,Fair,22799,41099,refurb
Realme,Realme 14 Pro Plus 5G,16-Jan-25,1.9,512,Fair,25799,41699,refurb
Realme,Realme 14 Pro Plus 5G,16-Jan-25,1.9,128,Good,22099,38499,refurb
Realme,Realme 14 Pro Plus 5G,16-Jan-25,1.9,256,Good,24399,41099,refurb
Realme,Realme 14 Pro Plus 5G,16-Jan-25,1.9,512,Good,26799,41699,refurb
Realme,Realme 14T 5G,25-Apr-25,1.6,128,Excellent,15699,17999,refurb
Realme,Realme 14T 5G,25-Apr-25,1.6,256,Excellent,16799,22999,refurb
Realme,Realme 14T 5G,25-Apr-25,1.6,128,Fair,14599,17999,refurb
Realme,Realme 14T 5G,25-Apr-25,1.6,256,Fair,15599,22999,refurb
Realme,Realme 14T 5G,25-Apr-25,1.6,128,Good,15099,17999,refurb
Realme,Realme 14T 5G,25-Apr-25,1.6,256,Good,16199,22999,refurb
Realme,Realme 14x 5G,18-Dec-24,2.0,128,Excellent,13999,20599,refurb
Realme,Realme 14x 5G,18-Dec-24,2.0,128,Fair,13399,20599,refurb
Realme,Realme 14x 5G,18-Dec-24,2.0,128,Good,13499,20599,refurb
Realme,Realme 15 5G,24-Jul-25,1.4,256,Excellent,26699,34299,refurb
Realme,Realme 15 5G,24-Jul-25,1.4,256,Fair,24599,34299,refurb
Realme,Realme 15 5G,24-Jul-25,1.4,256,Good,25699,34299,refurb
Realme,Realme 15 Pro 5G,24-Jul-25,1.4,128,Excellent,25699,35999,refurb
Realme,Realme 15 Pro 5G,24-Jul-25,1.4,256,Excellent,27699,39999,refurb
Realme,Realme 15 Pro 5G,24-Jul-25,1.4,512,Excellent,31799,42999,refurb
Realme,Realme 15 Pro 5G,24-Jul-25,1.4,128,Fair,23799,35999,refurb
Realme,Realme 15 Pro 5G,24-Jul-25,1.4,256,Fair,25699,39999,refurb
Realme,Realme 15 Pro 5G,24-Jul-25,1.4,512,Fair,29399,42999,refurb
Realme,Realme 15 Pro 5G,24-Jul-25,1.4,128,Good,24699,35999,refurb
Realme,Realme 15 Pro 5G,24-Jul-25,1.4,256,Good,27399,39999,refurb
Realme,Realme 15 Pro 5G,24-Jul-25,1.4,512,Good,30499,42999,refurb
Realme,Realme 15T 5G,2-Sep-25,1.3,128,Excellent,23699,31999,refurb
Realme,Realme 15T 5G,2-Sep-25,1.3,256,Excellent,26449,35999,refurb
Realme,Realme 15T 5G,2-Sep-25,1.3,128,Fair,21999,31999,refurb
Realme,Realme 15T 5G,2-Sep-25,1.3,256,Fair,23599,35999,refurb
Realme,Realme 15T 5G,2-Sep-25,1.3,128,Good,22799,31999,refurb
Realme,Realme 15T 5G,2-Sep-25,1.3,256,Good,25499,35999,refurb
Realme,Realme 15X 5G,1-Oct-25,1.2,128,Excellent,19799,30999,refurb
Realme,Realme 15X 5G,1-Oct-25,1.2,256,Excellent,23599,33999,refurb
Realme,Realme 15X 5G,1-Oct-25,1.2,128,Fair,18699,30999,refurb
Realme,Realme 15X 5G,1-Oct-25,1.2,256,Fair,21899,33999,refurb
Realme,Realme 15X 5G,1-Oct-25,1.2,128,Good,19399,30999,refurb
Realme,Realme 15X 5G,1-Oct-25,1.2,256,Good,22699,33999,refurb
Realme,Realme 16 5G,2-Apr-26,0.7,128,Excellent,34699,41999,refurb
Realme,Realme 16 5G,2-Apr-26,0.7,256,Excellent,38199,49999,refurb
Realme,Realme 16 5G,2-Apr-26,0.7,128,Fair,32099,41999,refurb
Realme,Realme 16 5G,2-Apr-26,0.7,256,Fair,35299,49999,refurb
Realme,Realme 16 5G,2-Apr-26,0.7,128,Good,33399,41999,refurb
Realme,Realme 16 5G,2-Apr-26,0.7,256,Good,35799,49999,refurb
Realme,Realme 16 Pro 5G,6-Jan-26,0.9,128,Excellent,37199,54599,refurb
Realme,Realme 16 Pro 5G,6-Jan-26,0.9,256,Excellent,38899,45899,refurb
Realme,Realme 16 Pro 5G,6-Jan-26,0.9,128,Fair,35799,54599,refurb
Realme,Realme 16 Pro 5G,6-Jan-26,0.9,256,Fair,35999,45899,refurb
Realme,Realme 16 Pro 5G,6-Jan-26,0.9,128,Good,33099,54599,refurb
Realme,Realme 16 Pro 5G,6-Jan-26,0.9,256,Good,37399,45899,refurb
Realme,Realme 16 Pro Plus 5G,6-Jan-26,0.9,128,Excellent,41699,42499,refurb
Realme,Realme 16 Pro Plus 5G,6-Jan-26,0.9,256,Excellent,47599,47699,refurb
Realme,Realme 16 Pro Plus 5G,6-Jan-26,0.9,128,Fair,38599,42499,refurb
Realme,Realme 16 Pro Plus 5G,6-Jan-26,0.9,256,Fair,43649,47699,refurb
Realme,Realme 16 Pro Plus 5G,6-Jan-26,0.9,128,Good,39699,42499,refurb
Realme,Realme 16 Pro Plus 5G,6-Jan-26,0.9,256,Good,45749,47699,refurb
Realme,Realme 16T 5G,22-May-26,0.5,128,Excellent,26999,55999,refurb
Realme,Realme 16T 5G,22-May-26,0.5,256,Excellent,30099,49549,refurb
Realme,Realme 16T 5G,22-May-26,0.5,128,Fair,24099,55999,refurb
Realme,Realme 16T 5G,22-May-26,0.5,256,Fair,27999,49549,refurb
Realme,Realme 16T 5G,22-May-26,0.5,128,Good,26399,55999,refurb
Realme,Realme 16x 5G,12-Aug-26,0.3,128,Excellent,12749,39199,refurb
Realme,Realme 16x 5G,12-Aug-26,0.3,256,Good,25999,38749,refurb
Realme,Realme 3,5-Mar-19,7.7,32,Excellent,8599,9300,refurb
Realme,Realme 3,5-Mar-19,7.7,64,Excellent,9899,11900,refurb
Realme,Realme 3,5-Mar-19,7.7,32,Fair,7999,9300,refurb
Realme,Realme 3,5-Mar-19,7.7,64,Fair,9299,11900,refurb
Realme,Realme 3,5-Mar-19,7.7,32,Good,8299,9300,refurb
Realme,Realme 3,5-Mar-19,7.7,64,Good,9599,11900,refurb
Realme,Realme 3 Pro,5-Apr-19,7.7,64,Excellent,10699,13799,refurb
Realme,Realme 3 Pro,5-Apr-19,7.7,128,Excellent,11899,14800,refurb
Realme,Realme 3 Pro,5-Apr-19,7.7,64,Fair,9899,13799,refurb
Realme,Realme 3 Pro,5-Apr-19,7.7,128,Fair,11099,14800,refurb
Realme,Realme 3 Pro,5-Apr-19,7.7,64,Good,10299,13799,refurb
Realme,Realme 3 Pro,5-Apr-19,7.7,128,Good,11499,14800,refurb
Realme,Realme 3i,23-Jul-19,7.4,32,Excellent,8299,9600,refurb
Realme,Realme 3i,23-Jul-19,7.4,64,Excellent,9499,10500,refurb
Realme,Realme 3i,23-Jul-19,7.4,32,Fair,7899,9600,refurb
Realme,Realme 3i,23-Jul-19,7.4,64,Fair,8899,10500,refurb
Realme,Realme 3i,23-Jul-19,7.4,32,Good,8099,9600,refurb
Realme,Realme 3i,23-Jul-19,7.4,64,Good,9199,10500,refurb
Realme,Realme 5,5-Aug-19,7.3,32,Excellent,9299,10600,refurb
Realme,Realme 5,5-Aug-19,7.3,64,Excellent,10799,11900,refurb
Realme,Realme 5,5-Aug-19,7.3,128,Excellent,11999,13000,refurb
Realme,Realme 5,5-Aug-19,7.3,32,Fair,8699,10600,refurb
Realme,Realme 5,5-Aug-19,7.3,64,Fair,10099,11900,refurb
Realme,Realme 5,5-Aug-19,7.3,128,Fair,11199,13000,refurb
Realme,Realme 5,5-Aug-19,7.3,32,Good,8999,10600,refurb
Realme,Realme 5,5-Aug-19,7.3,64,Good,10399,11900,refurb
Realme,Realme 5,5-Aug-19,7.3,128,Good,11599,13000,refurb
Realme,Realme 5 Pro,5-Aug-19,7.3,64,Excellent,11349,13000,refurb
Realme,Realme 5 Pro,5-Aug-19,7.3,128,Excellent,11999,14200,refurb
Realme,Realme 5 Pro,5-Aug-19,7.3,64,Fair,11199,13000,refurb
Realme,Realme 5 Pro,5-Aug-19,7.3,128,Fair,11199,14200,refurb
Realme,Realme 5 Pro,5-Aug-19,7.3,64,Good,10899,13000,refurb
Realme,Realme 5 Pro,5-Aug-19,7.3,128,Good,11599,14200,refurb
Realme,Realme 5i,5-Dec-19,7.0,64,Excellent,9399,12799,refurb
Realme,Realme 5i,5-Dec-19,7.0,128,Excellent,9999,11500,refurb
Realme,Realme 5i,5-Dec-19,7.0,64,Fair,8799,12799,refurb
Realme,Realme 5i,5-Dec-19,7.0,128,Fair,9399,11500,refurb
Realme,Realme 5i,5-Dec-19,7.0,64,Good,9099,12799,refurb
Realme,Realme 5i,5-Dec-19,7.0,128,Good,9699,11500,refurb
Realme,Realme 5s,20-Nov-19,7.0,64,Excellent,11199,12500,refurb
Realme,Realme 5s,20-Nov-19,7.0,128,Excellent,11999,13800,refurb
Realme,Realme 5s,20-Nov-19,7.0,64,Fair,10299,12500,refurb
Realme,Realme 5s,20-Nov-19,7.0,128,Fair,11199,13800,refurb
Realme,Realme 5s,20-Nov-19,7.0,64,Good,10799,12500,refurb
Realme,Realme 5s,20-Nov-19,7.0,128,Good,11599,13800,refurb
Realme,Realme 6,5-Mar-20,6.7,64,Excellent,9449,14600,refurb
Realme,Realme 6,5-Mar-20,6.7,128,Excellent,10599,15899,refurb
Realme,Realme 6,5-Mar-20,6.7,64,Fair,8849,14600,refurb
Realme,Realme 6,5-Mar-20,6.7,128,Fair,9899,15899,refurb
Realme,Realme 6,5-Mar-20,6.7,64,Good,9149,14600,refurb
Realme,Realme 6,5-Mar-20,6.7,128,Good,10199,15899,refurb
Realme,Realme 6 Pro,5-Mar-20,6.7,64,Excellent,12699,16500,refurb
Realme,Realme 6 Pro,5-Mar-20,6.7,128,Excellent,14099,18600,refurb
Realme,Realme 6 Pro,5-Mar-20,6.7,64,Fair,11899,16500,refurb
Realme,Realme 6 Pro,5-Mar-20,6.7,128,Fair,13599,18600,refurb
Realme,Realme 6 Pro,5-Mar-20,6.7,64,Good,12299,16500,refurb
Realme,Realme 6 Pro,5-Mar-20,6.7,128,Good,13599,18600,refurb
Realme,Realme 6i,24-Jul-20,6.4,64,Excellent,10849,14300,refurb
Realme,Realme 6i,24-Jul-20,6.4,128,Excellent,11599,13679,refurb
Realme,Realme 6i,24-Jul-20,6.4,64,Fair,10199,14300,refurb
Realme,Realme 6i,24-Jul-20,6.4,128,Fair,10799,13679,refurb
Realme,Realme 6i,24-Jul-20,6.4,64,Good,10449,14300,refurb
Realme,Realme 6i,24-Jul-20,6.4,128,Good,11199,13679,refurb
Realme,Realme 7,3-Sep-20,6.2,64,Excellent,10099,14399,refurb
Realme,Realme 7,3-Sep-20,6.2,128,Excellent,11299,16499,refurb
Realme,Realme 7,3-Sep-20,6.2,64,Fair,9499,14399,refurb
Realme,Realme 7,3-Sep-20,6.2,128,Fair,10599,16499,refurb
Realme,Realme 7,3-Sep-20,6.2,64,Good,9799,14399,refurb
Realme,Realme 7,3-Sep-20,6.2,128,Good,10899,16499,refurb
Realme,Realme 7 Pro,3-Sep-20,6.2,128,Excellent,11999,17900,refurb
Realme,Realme 7 Pro,3-Sep-20,6.2,128,Fair,11199,17900,refurb
Realme,Realme 7 Pro,3-Sep-20,6.2,128,Good,11599,17900,refurb
Realme,Realme 7i,17-Sep-20,6.2,64,Excellent,10899,13300,refurb
Realme,Realme 7i,17-Sep-20,6.2,128,Excellent,11699,14800,refurb
Realme,Realme 7i,17-Sep-20,6.2,64,Fair,10199,13300,refurb
Realme,Realme 7i,17-Sep-20,6.2,128,Fair,10899,14800,refurb
Realme,Realme 7i,17-Sep-20,6.2,64,Good,10599,13300,refurb
Realme,Realme 7i,17-Sep-20,6.2,128,Good,11299,14800,refurb
Realme,Realme 8,24-Mar-21,5.7,128,Excellent,10899,18899,refurb
Realme,Realme 8,24-Mar-21,5.7,128,Fair,10199,18899,refurb
Realme,Realme 8,24-Mar-21,5.7,128,Good,10599,18899,refurb
Realme,Realme 8 5G,28-Apr-21,5.6,64,Excellent,11299,17999,refurb
Realme,Realme 8 5G,28-Apr-21,5.6,128,Excellent,12549,20900,refurb
Realme,Realme 8 5G,28-Apr-21,5.6,64,Fair,10599,17999,refurb
Realme,Realme 8 5G,28-Apr-21,5.6,128,Fair,12099,20900,refurb
Realme,Realme 8 5G,28-Apr-21,5.6,64,Good,10899,17999,refurb
Realme,Realme 8 5G,28-Apr-21,5.6,128,Good,12099,20900,refurb
Realme,Realme 8 Pro,24-Mar-21,5.7,128,Excellent,13499,20900,refurb
Realme,Realme 8 Pro,24-Mar-21,5.7,128,Fair,12599,20900,refurb
Realme,Realme 8 Pro,24-Mar-21,5.7,128,Good,12999,20900,refurb
Realme,Realme 8i,11-Sep-21,5.2,64,Excellent,9599,15600,refurb
Realme,Realme 8i,11-Sep-21,5.2,128,Excellent,10299,18500,refurb
Realme,Realme 8i,11-Sep-21,5.2,64,Fair,8999,15600,refurb
Realme,Realme 8i,11-Sep-21,5.2,128,Fair,9699,18500,refurb
Realme,Realme 8i,11-Sep-21,5.2,64,Good,9299,15600,refurb
Realme,Realme 8i,11-Sep-21,5.2,128,Good,9999,18500,refurb
Realme,Realme 8s 5G,13-Sep-21,5.2,128,Excellent,14899,21800,refurb
Realme,Realme 8s 5G,13-Sep-21,5.2,128,Fair,14299,21800,refurb
Realme,Realme 8s 5G,13-Sep-21,5.2,128,Good,14399,21800,refurb
Realme,Realme 9,7-Apr-22,4.7,128,Excellent,13749,18899,refurb
Realme,Realme 9,7-Apr-22,4.7,128,Fair,13099,18899,refurb
Realme,Realme 9,7-Apr-22,4.7,128,Good,13249,18899,refurb
Realme,Realme 9 5G,10-Mar-22,4.7,64,Excellent,11999,18000,refurb
Realme,Realme 9 5G,10-Mar-22,4.7,128,Excellent,13599,20600,refurb
Realme,Realme 9 5G,10-Mar-22,4.7,64,Fair,11199,18000,refurb
Realme,Realme 9 5G,10-Mar-22,4.7,128,Fair,12599,20600,refurb
Realme,Realme 9 5G,10-Mar-22,4.7,64,Good,11599,18000,refurb
Realme,Realme 9 5G,10-Mar-22,4.7,128,Good,13099,20600,refurb
Realme,Realme 9 Pro 5G,16-Feb-22,4.8,128,Excellent,14199,22300,refurb
Realme,Realme 9 Pro 5G,16-Feb-22,4.8,128,Fair,13599,22300,refurb
Realme,Realme 9 Pro 5G,16-Feb-22,4.8,128,Good,13699,22300,refurb
Realme,Realme 9 Pro Plus 5G,16-Feb-22,4.8,128,Excellent,15299,30200,refurb
Realme,Realme 9 Pro Plus 5G,16-Feb-22,4.8,256,Excellent,16899,33200,refurb
Realme,Realme 9 Pro Plus 5G,16-Feb-22,4.8,128,Fair,14699,30200,refurb
Realme,Realme 9 Pro Plus 5G,16-Feb-22,4.8,256,Fair,15699,33200,refurb
Realme,Realme 9 Pro Plus 5G,16-Feb-22,4.8,128,Good,14749,30200,refurb
Realme,Realme 9 Pro Plus 5G,16-Feb-22,4.8,256,Good,16299,33200,refurb
Realme,Realme 9i,18-Jan-22,4.9,64,Excellent,8099,13300,refurb
Realme,Realme 9i,18-Jan-22,4.9,128,Excellent,8899,16399,refurb
Realme,Realme 9i,18-Jan-22,4.9,64,Fair,7699,13300,refurb
Realme,Realme 9i,18-Jan-22,4.9,128,Fair,8599,16399,refurb
Realme,Realme 9i,18-Jan-22,4.9,64,Good,7899,13300,refurb
Realme,Realme 9i,18-Jan-22,4.9,128,Good,8599,16399,refurb
Realme,Realme 9i 5G,18-Aug-22,4.3,64,Excellent,8299,15099,refurb
Realme,Realme 9i 5G,18-Aug-22,4.3,128,Excellent,8899,16599,refurb
Realme,Realme 9i 5G,18-Aug-22,4.3,64,Fair,7699,15099,refurb
Realme,Realme 9i 5G,18-Aug-22,4.3,128,Fair,8299,16599,refurb
Realme,Realme 9i 5G,18-Aug-22,4.3,64,Good,7999,15099,refurb
Realme,Realme 9i 5G,18-Aug-22,4.3,128,Good,8599,16599,refurb
Realme,Realme C1 2019,5-Jan-19,7.9,32,Excellent,9349,9900,refurb
Realme,Realme C1 2019,5-Jan-19,7.9,32,Fair,9099,9900,refurb
Realme,Realme C1 2019,5-Jan-19,7.9,32,Good,9049,9900,refurb
Realme,Realme C100x,16-Jul-26,0.4,64,Excellent,15199,17949,refurb
Realme,Realme C100x,16-Jul-26,0.4,64,Good,13099,17949,refurb
Realme,Realme C11,30-Jun-20,6.4,32,Excellent,7799,8999,refurb
Realme,Realme C11,30-Jun-20,6.4,32,Fair,7399,8999,refurb
Realme,Realme C11,30-Jun-20,6.4,32,Good,7599,8999,refurb
Realme,Realme C11 2021,22-Jun-21,5.4,32,Excellent,8199,9599,refurb
Realme,Realme C11 2021,22-Jun-21,5.4,64,Excellent,8699,10000,refurb
Realme,Realme C11 2021,22-Jun-21,5.4,32,Fair,7599,9599,refurb
Realme,Realme C11 2021,22-Jun-21,5.4,64,Fair,8099,10000,refurb
Realme,Realme C11 2021,22-Jun-21,5.4,32,Good,7899,9599,refurb
Realme,Realme C11 2021,22-Jun-21,5.4,64,Good,8399,10000,refurb
Realme,Realme C12,14-Aug-20,6.3,32,Excellent,7499,10999,refurb
Realme,Realme C12,14-Aug-20,6.3,64,Excellent,7999,16499,refurb
Realme,Realme C12,14-Aug-20,6.3,32,Fair,7099,10999,refurb
Realme,Realme C12,14-Aug-20,6.3,64,Fair,7599,16499,refurb
Realme,Realme C12,14-Aug-20,6.3,32,Good,7299,10999,refurb
Realme,Realme C12,14-Aug-20,6.3,64,Good,7799,16499,refurb
Realme,Realme C15,28-Jul-20,6.3,32,Excellent,8999,11300,refurb
Realme,Realme C15,28-Jul-20,6.3,64,Excellent,9949,12300,refurb
Realme,Realme C15,28-Jul-20,6.3,32,Fair,8399,11300,refurb
Realme,Realme C15,28-Jul-20,6.3,64,Fair,9299,12300,refurb
Realme,Realme C15,28-Jul-20,6.3,32,Good,8699,11300,refurb
Realme,Realme C15,28-Jul-20,6.3,64,Good,9599,12300,refurb
Realme,Realme C15 Qualcomm Edition,29-Oct-20,6.1,32,Excellent,9499,11900,refurb
Realme,Realme C15 Qualcomm Edition,29-Oct-20,6.1,64,Excellent,10199,12800,refurb
Realme,Realme C15 Qualcomm Edition,29-Oct-20,6.1,32,Fair,8899,11900,refurb
Realme,Realme C15 Qualcomm Edition,29-Oct-20,6.1,64,Fair,9599,12800,refurb
Realme,Realme C15 Qualcomm Edition,29-Oct-20,6.1,32,Good,9199,11900,refurb
Realme,Realme C15 Qualcomm Edition,29-Oct-20,6.1,64,Good,9899,12800,refurb
Realme,Realme C2,5-Apr-19,7.7,16,Excellent,7599,7999,refurb
Realme,Realme C2,5-Apr-19,7.7,32,Excellent,8199,9699,refurb
Realme,Realme C2,5-Apr-19,7.7,16,Fair,7199,7999,refurb
Realme,Realme C2,5-Apr-19,7.7,32,Fair,7799,9699,refurb
Realme,Realme C2,5-Apr-19,7.7,16,Good,7399,7999,refurb
Realme,Realme C2,5-Apr-19,7.7,32,Good,7999,9699,refurb
Realme,Realme C20,8-Apr-21,5.7,32,Excellent,7299,9299,refurb
Realme,Realme C20,8-Apr-21,5.7,32,Fair,6899,9299,refurb
Realme,Realme C20,8-Apr-21,5.7,32,Good,7099,9299,refurb
Realme,Realme C21,8-Apr-21,5.7,32,Excellent,8599,10600,refurb
Realme,Realme C21,8-Apr-21,5.7,64,Excellent,9199,12200,refurb
Realme,Realme C21,8-Apr-21,5.7,32,Fair,7999,10600,refurb
Realme,Realme C21,8-Apr-21,5.7,64,Fair,8599,12200,refurb
Realme,Realme C21,8-Apr-21,5.7,32,Good,8299,10600,refurb
Realme,Realme C21,8-Apr-21,5.7,64,Good,8899,12200,refurb
Realme,Realme C21Y,23-Aug-21,5.3,32,Excellent,8099,10600,refurb
Realme,Realme C21Y,23-Aug-21,5.3,64,Excellent,8699,12300,refurb
Realme,Realme C21Y,23-Aug-21,5.3,32,Fair,7699,10600,refurb
Realme,Realme C21Y,23-Aug-21,5.3,64,Fair,8099,12300,refurb
Realme,Realme C21Y,23-Aug-21,5.3,32,Good,7899,10600,refurb
Realme,Realme C21Y,23-Aug-21,5.3,64,Good,8399,12300,refurb
Realme,Realme C25,8-Apr-21,5.7,64,Excellent,10199,12799,refurb
Realme,Realme C25,8-Apr-21,5.7,128,Excellent,11199,13799,refurb
Realme,Realme C25,8-Apr-21,5.7,64,Fair,9599,12799,refurb
Realme,Realme C25,8-Apr-21,5.7,128,Fair,10399,13799,refurb
Realme,Realme C25,8-Apr-21,5.7,64,Good,9899,12799,refurb
Realme,Realme C25,8-Apr-21,5.7,128,Good,10799,13799,refurb
Realme,Realme C25Y,16-Sep-21,5.2,64,Excellent,9299,11800,refurb
Realme,Realme C25Y,16-Sep-21,5.2,128,Excellent,9899,12500,refurb
Realme,Realme C25Y,16-Sep-21,5.2,64,Fair,8699,11800,refurb
Realme,Realme C25Y,16-Sep-21,5.2,128,Fair,9299,12500,refurb
Realme,Realme C25Y,16-Sep-21,5.2,64,Good,8999,11800,refurb
Realme,Realme C25Y,16-Sep-21,5.2,128,Good,9599,12500,refurb
Realme,Realme C25s,8-Jun-21,5.5,64,Excellent,9299,12900,refurb
Realme,Realme C25s,8-Jun-21,5.5,128,Excellent,10799,13800,refurb
Realme,Realme C25s,8-Jun-21,5.5,64,Fair,8699,12900,refurb
Realme,Realme C25s,8-Jun-21,5.5,128,Fair,10099,13800,refurb
Realme,Realme C25s,8-Jun-21,5.5,64,Good,8999,12900,refurb
Realme,Realme C25s,8-Jun-21,5.5,128,Good,10399,13800,refurb
Realme,Realme C3,5-Feb-20,6.8,32,Excellent,9199,10000,refurb
Realme,Realme C3,5-Feb-20,6.8,64,Excellent,10049,11900,refurb
Realme,Realme C3,5-Feb-20,6.8,32,Fair,8599,10000,refurb
Realme,Realme C3,5-Feb-20,6.8,64,Fair,9449,11900,refurb
Realme,Realme C3,5-Feb-20,6.8,32,Good,8899,10000,refurb
Realme,Realme C3,5-Feb-20,6.8,64,Good,9749,11900,refurb
Realme,Realme C30,20-Jun-22,4.5,32,Excellent,7899,8499,refurb
Realme,Realme C30,20-Jun-22,4.5,32,Fair,7599,8499,refurb
Realme,Realme C30,20-Jun-22,4.5,32,Good,7699,8499,refurb
Realme,Realme C30s,14-Sep-22,4.2,32,Excellent,8499,8899,refurb
Realme,Realme C30s,14-Sep-22,4.2,64,Excellent,9099,10299,refurb
Realme,Realme C30s,14-Sep-22,4.2,32,Fair,7899,8899,refurb
Realme,Realme C30s,14-Sep-22,4.2,64,Fair,8499,10299,refurb
Realme,Realme C30s,14-Sep-22,4.2,32,Good,8199,8899,refurb
Realme,Realme C30s,14-Sep-22,4.2,64,Good,8799,10299,refurb
Realme,Realme C31,31-Mar-22,4.7,32,Excellent,8299,10600,refurb
Realme,Realme C31,31-Mar-22,4.7,64,Excellent,8899,11300,refurb
Realme,Realme C31,31-Mar-22,4.7,32,Fair,7899,10600,refurb
Realme,Realme C31,31-Mar-22,4.7,64,Fair,8299,11300,refurb
Realme,Realme C31,31-Mar-22,4.7,32,Good,8099,10600,refurb
Realme,Realme C31,31-Mar-22,4.7,64,Good,8599,11300,refurb
Realme,Realme C33,6-Sep-22,4.2,32,Excellent,8599,14499,refurb
Realme,Realme C33,6-Sep-22,4.2,64,Excellent,9199,15499,refurb
Realme,Realme C33,6-Sep-22,4.2,32,Fair,7999,14499,refurb
Realme,Realme C33,6-Sep-22,4.2,64,Fair,8599,15499,refurb
Realme,Realme C33,6-Sep-22,4.2,32,Good,8299,14499,refurb
Realme,Realme C33,6-Sep-22,4.2,64,Good,8899,15499,refurb
Realme,Realme C33 2023,14-Mar-23,3.7,64,Excellent,9199,9899,refurb
Realme,Realme C33 2023,14-Mar-23,3.7,128,Excellent,9799,10599,refurb
Realme,Realme C33 2023,14-Mar-23,3.7,64,Fair,8599,9899,refurb
Realme,Realme C33 2023,14-Mar-23,3.7,128,Fair,9199,10599,refurb
Realme,Realme C33 2023,14-Mar-23,3.7,64,Good,8899,9899,refurb
Realme,Realme C33 2023,14-Mar-23,3.7,128,Good,9499,10599,refurb
Realme,Realme C35,7-Mar-22,4.7,64,Excellent,9499,13900,refurb
Realme,Realme C35,7-Mar-22,4.7,128,Excellent,11199,16500,refurb
Realme,Realme C35,7-Mar-22,4.7,64,Fair,8899,13900,refurb
Realme,Realme C35,7-Mar-22,4.7,128,Fair,10399,16500,refurb
Realme,Realme C35,7-Mar-22,4.7,64,Good,9199,13900,refurb
Realme,Realme C35,7-Mar-22,4.7,128,Good,10799,16500,refurb
Realme,Realme C51,4-Sep-23,3.2,64,Excellent,9399,9299,refurb
Realme,Realme C51,4-Sep-23,3.2,128,Excellent,9999,10099,refurb
Realme,Realme C51,4-Sep-23,3.2,64,Fair,8799,9299,refurb
Realme,Realme C51,4-Sep-23,3.2,128,Fair,9399,10099,refurb
Realme,Realme C51,4-Sep-23,3.2,64,Good,9099,9299,refurb
Realme,Realme C51,4-Sep-23,3.2,128,Good,9699,10099,refurb
Realme,Realme C53,19-Jul-23,3.4,64,Excellent,8899,12699,refurb
Realme,Realme C53,19-Jul-23,3.4,128,Excellent,9399,14899,refurb
Realme,Realme C53,19-Jul-23,3.4,64,Fair,8299,12699,refurb
Realme,Realme C53,19-Jul-23,3.4,128,Fair,8799,14899,refurb
Realme,Realme C53,19-Jul-23,3.4,64,Good,8599,12699,refurb
Realme,Realme C53,19-Jul-23,3.4,128,Good,9099,14899,refurb
Realme,Realme C55,21-Mar-23,3.7,64,Excellent,9599,15399,refurb
Realme,Realme C55,21-Mar-23,3.7,128,Excellent,11799,18699,refurb
Realme,Realme C55,21-Mar-23,3.7,64,Fair,8999,15399,refurb
Realme,Realme C55,21-Mar-23,3.7,128,Fair,10999,18699,refurb
Realme,Realme C55,21-Mar-23,3.7,64,Good,9299,15399,refurb
Realme,Realme C55,21-Mar-23,3.7,128,Good,11399,18699,refurb
Realme,Realme C61,28-Jun-24,2.4,64,Excellent,7799,8999,refurb
Realme,Realme C61,28-Jun-24,2.4,128,Excellent,8799,9999,refurb
Realme,Realme C61,28-Jun-24,2.4,64,Fair,7299,8999,refurb
Realme,Realme C61,28-Jun-24,2.4,128,Fair,7899,9999,refurb
Realme,Realme C61,28-Jun-24,2.4,64,Good,7499,8999,refurb
Realme,Realme C61,28-Jun-24,2.4,128,Good,8299,9999,refurb
Realme,Realme C63,1-Jul-24,2.4,64,Excellent,8899,12199,refurb
Realme,Realme C63,1-Jul-24,2.4,128,Excellent,9499,12899,refurb
Realme,Realme C63,1-Jul-24,2.4,64,Fair,8299,12199,refurb
Realme,Realme C63,1-Jul-24,2.4,128,Fair,8899,12899,refurb
Realme,Realme C63,1-Jul-24,2.4,64,Good,8599,12199,refurb
Realme,Realme C63,1-Jul-24,2.4,128,Good,9199,12899,refurb
Realme,Realme C63 5G,12-Aug-24,2.3,128,Excellent,9699,17899,refurb
Realme,Realme C63 5G,12-Aug-24,2.3,128,Fair,9099,17899,refurb
Realme,Realme C63 5G,12-Aug-24,2.3,128,Good,9399,17899,refurb
Realme,Realme C65 5G,26-Apr-24,2.6,64,Excellent,8999,14099,refurb
Realme,Realme C65 5G,26-Apr-24,2.6,128,Excellent,10299,17999,refurb
Realme,Realme C65 5G,26-Apr-24,2.6,64,Fair,8399,14099,refurb
Realme,Realme C65 5G,26-Apr-24,2.6,128,Fair,9599,17999,refurb
Realme,Realme C65 5G,26-Apr-24,2.6,64,Good,8699,14099,refurb
Realme,Realme C65 5G,26-Apr-24,2.6,128,Good,9899,17999,refurb
Realme,Realme C67 5G,14-Dec-23,3.0,128,Excellent,10449,17399,refurb
Realme,Realme C67 5G,14-Dec-23,3.0,128,Fair,10099,17399,refurb
Realme,Realme C67 5G,14-Dec-23,3.0,128,Good,10099,17399,refurb
Realme,Realme C71,15-Jul-25,1.4,64,Excellent,8499,9199,refurb
Realme,Realme C71,15-Jul-25,1.4,128,Excellent,10999,11199,refurb
Realme,Realme C71,15-Jul-25,1.4,64,Fair,7999,9199,refurb
Realme,Realme C71,15-Jul-25,1.4,128,Fair,10199,11199,refurb
Realme,Realme C71,15-Jul-25,1.4,64,Good,8199,9199,refurb
Realme,Realme C71,15-Jul-25,1.4,128,Good,10599,11199,refurb
Realme,Realme C73 5G,2-Jun-25,1.5,64,Excellent,11199,11899,refurb
Realme,Realme C73 5G,2-Jun-25,1.5,128,Excellent,11999,13199,refurb
Realme,Realme C73 5G,2-Jun-25,1.5,64,Fair,10399,11899,refurb
Realme,Realme C73 5G,2-Jun-25,1.5,128,Fair,11199,13199,refurb
Realme,Realme C73 5G,2-Jun-25,1.5,64,Good,10799,11899,refurb
Realme,Realme C73 5G,2-Jun-25,1.5,128,Good,11599,13199,refurb
Realme,Realme C75 5G,2-May-25,1.6,128,Excellent,13199,15699,refurb
Realme,Realme C75 5G,2-May-25,1.6,128,Fair,12699,15699,refurb
Realme,Realme C75 5G,2-May-25,1.6,128,Good,12749,15699,refurb
Realme,Realme C83 5G,7-Mar-26,0.7,64,Excellent,14799,19999,refurb
Realme,Realme C83 5G,7-Mar-26,0.7,128,Excellent,17949,23999,refurb
Realme,Realme C83 5G,7-Mar-26,0.7,64,Fair,13799,19999,refurb
Realme,Realme C83 5G,7-Mar-26,0.7,128,Fair,16649,23999,refurb
Realme,Realme C83 5G,7-Mar-26,0.7,64,Good,14299,19999,refurb
Realme,Realme C83 5G,7-Mar-26,0.7,128,Good,17299,23999,refurb
Realme,Realme C85 5G,28-Nov-25,1.0,128,Excellent,18299,18599,refurb
Realme,Realme C85 5G,28-Nov-25,1.0,128,Fair,17949,18599,refurb
Realme,Realme C85 5G,28-Nov-25,1.0,128,Good,19299,18599,refurb
Realme,Realme GT 2,22-Apr-22,4.6,128,Excellent,18899,37800,refurb
Realme,Realme GT 2,22-Apr-22,4.6,256,Excellent,19799,44000,refurb
Realme,Realme GT 2,22-Apr-22,4.6,128,Fair,17499,37800,refurb
Realme,Realme GT 2,22-Apr-22,4.6,256,Fair,19399,44000,refurb
Realme,Realme GT 2,22-Apr-22,4.6,128,Good,18199,37800,refurb
Realme,Realme GT 2,22-Apr-22,4.6,256,Good,19799,44000,refurb
Realme,Realme GT 2 Pro,7-Apr-22,4.7,128,Excellent,18899,53900,refurb
Realme,Realme GT 2 Pro,7-Apr-22,4.7,256,Excellent,19799,61800,refurb
Realme,Realme GT 2 Pro,7-Apr-22,4.7,128,Fair,17499,53900,refurb
Realme,Realme GT 2 Pro,7-Apr-22,4.7,256,Fair,19399,61800,refurb
Realme,Realme GT 2 Pro,7-Apr-22,4.7,128,Good,18199,53900,refurb
Realme,Realme GT 2 Pro,7-Apr-22,4.7,256,Good,19799,61800,refurb
Realme,Realme GT 5G,25-Aug-21,5.3,128,Excellent,17599,42900,refurb
Realme,Realme GT 5G,25-Aug-21,5.3,256,Excellent,18899,47300,refurb
Realme,Realme GT 5G,25-Aug-21,5.3,128,Fair,16399,42900,refurb
Realme,Realme GT 5G,25-Aug-21,5.3,256,Fair,17599,47300,refurb
Realme,Realme GT 5G,25-Aug-21,5.3,128,Good,16999,42900,refurb
Realme,Realme GT 5G,25-Aug-21,5.3,256,Good,18199,47300,refurb
Realme,Realme GT 6,20-Jun-24,2.5,256,Excellent,24699,43699,refurb
Realme,Realme GT 6,20-Jun-24,2.5,512,Excellent,27099,48799,refurb
Realme,Realme GT 6,20-Jun-24,2.5,256,Fair,22199,43699,refurb
Realme,Realme GT 6,20-Jun-24,2.5,512,Fair,25099,48799,refurb
Realme,Realme GT 6,20-Jun-24,2.5,256,Good,23799,43699,refurb
Realme,Realme GT 6,20-Jun-24,2.5,512,Good,26099,48799,refurb
Realme,Realme GT 6T 5G,22-May-24,2.5,128,Excellent,19699,33999,refurb
Realme,Realme GT 6T 5G,22-May-24,2.5,256,Excellent,22049,37999,refurb
Realme,Realme GT 6T 5G,22-May-24,2.5,512,Excellent,24399,41999,refurb
Realme,Realme GT 6T 5G,22-May-24,2.5,128,Fair,18299,33999,refurb
Realme,Realme GT 6T 5G,22-May-24,2.5,256,Fair,19599,37999,refurb
Realme,Realme GT 6T 5G,22-May-24,2.5,512,Fair,22599,41999,refurb
Realme,Realme GT 6T 5G,22-May-24,2.5,128,Good,18999,33999,refurb
Realme,Realme GT 6T 5G,22-May-24,2.5,256,Good,20999,37999,refurb
Realme,Realme GT 6T 5G,22-May-24,2.5,512,Good,23499,41999,refurb
Realme,Realme GT 7,27-May-25,1.5,256,Excellent,29699,48999,refurb
Realme,Realme GT 7,27-May-25,1.5,512,Excellent,36699,52999,refurb
Realme,Realme GT 7,27-May-25,1.5,256,Fair,27499,48999,refurb
Realme,Realme GT 7,27-May-25,1.5,512,Fair,33999,52999,refurb
Realme,Realme GT 7,27-May-25,1.5,256,Good,28599,48999,refurb
Realme,Realme GT 7,27-May-25,1.5,512,Good,35299,52999,refurb
Realme,Realme GT 7 Pro 5G,26-Nov-24,2.0,256,Excellent,39699,49999,refurb
Realme,Realme GT 7 Pro 5G,26-Nov-24,2.0,512,Excellent,45399,56299,refurb
Realme,Realme GT 7 Pro 5G,26-Nov-24,2.0,256,Fair,36999,49999,refurb
Realme,Realme GT 7 Pro 5G,26-Nov-24,2.0,512,Fair,41999,56299,refurb
Realme,Realme GT 7 Pro 5G,26-Nov-24,2.0,256,Good,38499,49999,refurb
Realme,Realme GT 7 Pro 5G,26-Nov-24,2.0,512,Good,43699,56299,refurb
Realme,Realme GT 7T,27-May-25,1.5,256,Excellent,26899,39899,refurb
Realme,Realme GT 7T,27-May-25,1.5,512,Excellent,29699,42399,refurb
Realme,Realme GT 7T,27-May-25,1.5,256,Fair,24099,39899,refurb
Realme,Realme GT 7T,27-May-25,1.5,512,Fair,27499,42399,refurb
Realme,Realme GT 7T,27-May-25,1.5,256,Good,25899,39899,refurb
Realme,Realme GT 7T,27-May-25,1.5,512,Good,28599,42399,refurb
Realme,Realme GT 8 Pro,20-Nov-25,1.0,256,Excellent,59699,70699,refurb
Realme,Realme GT 8 Pro,20-Nov-25,1.0,512,Excellent,66599,76599,refurb
Realme,Realme GT 8 Pro,20-Nov-25,1.0,256,Fair,55699,70699,refurb
Realme,Realme GT 8 Pro,20-Nov-25,1.0,512,Fair,61499,76599,refurb
Realme,Realme GT 8 Pro,20-Nov-25,1.0,256,Good,57899,70699,refurb
Realme,Realme GT 8 Pro,20-Nov-25,1.0,512,Good,63999,76599,refurb
Realme,Realme GT Master Edition,26-Aug-21,5.3,128,Excellent,16149,29800,refurb
Realme,Realme GT Master Edition,26-Aug-21,5.3,256,Excellent,19299,31900,refurb
Realme,Realme GT Master Edition,26-Aug-21,5.3,128,Fair,16299,29800,refurb
Realme,Realme GT Master Edition,26-Aug-21,5.3,256,Fair,17899,31900,refurb
Realme,Realme GT Master Edition,26-Aug-21,5.3,128,Good,15599,29800,refurb
Realme,Realme GT Master Edition,26-Aug-21,5.3,256,Good,18599,31900,refurb
Realme,Realme GT NEO 2,14-Oct-21,5.1,128,Excellent,18699,36000,refurb
Realme,Realme GT NEO 2,14-Oct-21,5.1,256,Excellent,19799,37900,refurb
Realme,Realme GT NEO 2,14-Oct-21,5.1,128,Fair,17399,36000,refurb
Realme,Realme GT NEO 2,14-Oct-21,5.1,256,Fair,18499,37900,refurb
Realme,Realme GT NEO 2,14-Oct-21,5.1,128,Good,17999,36000,refurb
Realme,Realme GT NEO 2,14-Oct-21,5.1,256,Good,19199,37900,refurb
Realme,Realme GT NEO 3T,16-Sep-22,4.2,128,Excellent,16049,44399,refurb
Realme,Realme GT NEO 3T,16-Sep-22,4.2,256,Excellent,17799,36999,refurb
Realme,Realme GT NEO 3T,16-Sep-22,4.2,128,Fair,15399,44399,refurb
Realme,Realme GT NEO 3T,16-Sep-22,4.2,256,Fair,16599,36999,refurb
Realme,Realme GT NEO 3T,16-Sep-22,4.2,128,Good,15449,44399,refurb
Realme,Realme GT NEO 3T,16-Sep-22,4.2,256,Good,17199,36999,refurb
Realme,Realme GT Neo 3,29-Apr-22,4.6,128,Excellent,18899,41000,refurb
Realme,Realme GT Neo 3,29-Apr-22,4.6,256,Excellent,19799,43200,refurb
Realme,Realme GT Neo 3,29-Apr-22,4.6,128,Fair,17499,41000,refurb
Realme,Realme GT Neo 3,29-Apr-22,4.6,256,Fair,19299,43200,refurb
Realme,Realme GT Neo 3,29-Apr-22,4.6,128,Good,18199,41000,refurb
Realme,Realme GT Neo 3,29-Apr-22,4.6,256,Good,19799,43200,refurb
Realme,Realme Narzo 10,5-May-20,6.6,128,Excellent,11999,13199,refurb
Realme,Realme Narzo 10,5-May-20,6.6,128,Fair,11199,13199,refurb
Realme,Realme Narzo 10,5-May-20,6.6,128,Good,11599,13199,refurb
Realme,Realme Narzo 100 Lite 5G,14-Apr-26,0.6,64,Excellent,13299,14099,refurb
Realme,Realme Narzo 100 Lite 5G,14-Apr-26,0.6,128,Excellent,15949,15199,refurb
Realme,Realme Narzo 100 Lite 5G,14-Apr-26,0.6,64,Fair,12299,14099,refurb
Realme,Realme Narzo 100 Lite 5G,14-Apr-26,0.6,128,Fair,16299,15199,refurb
Realme,Realme Narzo 100 Lite 5G,14-Apr-26,0.6,64,Good,12799,14099,refurb
Realme,Realme Narzo 100 Lite 5G,14-Apr-26,0.6,128,Good,15399,15199,refurb
Realme,Realme Narzo 10A,11-May-20,6.6,32,Excellent,8499,11800,refurb
Realme,Realme Narzo 10A,11-May-20,6.6,64,Excellent,9699,12900,refurb
Realme,Realme Narzo 10A,11-May-20,6.6,32,Fair,7999,11800,refurb
Realme,Realme Narzo 10A,11-May-20,6.6,64,Fair,9099,12900,refurb
Realme,Realme Narzo 10A,11-May-20,6.6,32,Good,8199,11800,refurb
Realme,Realme Narzo 10A,11-May-20,6.6,64,Good,9399,12900,refurb
Realme,Realme Narzo 20,21-Sep-20,6.2,64,Excellent,9899,12300,refurb
Realme,Realme Narzo 20,21-Sep-20,6.2,128,Excellent,10699,13200,refurb
Realme,Realme Narzo 20,21-Sep-20,6.2,64,Fair,9299,12300,refurb
Realme,Realme Narzo 20,21-Sep-20,6.2,128,Fair,9899,13200,refurb
Realme,Realme Narzo 20,21-Sep-20,6.2,64,Good,9399,12300,refurb
Realme,Realme Narzo 20,21-Sep-20,6.2,128,Good,10199,13200,refurb
Realme,Realme Narzo 20 Pro,21-Sep-20,6.2,64,Excellent,11199,13900,refurb
Realme,Realme Narzo 20 Pro,21-Sep-20,6.2,128,Excellent,11999,16300,refurb
Realme,Realme Narzo 20 Pro,21-Sep-20,6.2,64,Fair,10299,13900,refurb
Realme,Realme Narzo 20 Pro,21-Sep-20,6.2,128,Fair,11199,16300,refurb
Realme,Realme Narzo 20 Pro,21-Sep-20,6.2,64,Good,10799,13900,refurb
Realme,Realme Narzo 20 Pro,21-Sep-20,6.2,128,Good,11599,16300,refurb
Realme,Realme Narzo 20A,21-Sep-20,6.2,32,Excellent,9399,11000,refurb
Realme,Realme Narzo 20A,21-Sep-20,6.2,64,Excellent,9999,11300,refurb
Realme,Realme Narzo 20A,21-Sep-20,6.2,32,Fair,8799,11000,refurb
Realme,Realme Narzo 20A,21-Sep-20,6.2,64,Fair,9399,11300,refurb
Realme,Realme Narzo 20A,21-Sep-20,6.2,32,Good,9099,11000,refurb
Realme,Realme Narzo 20A,21-Sep-20,6.2,64,Good,9699,11300,refurb
Realme,Realme Narzo 30,29-Jun-21,5.4,64,Excellent,9399,15800,refurb
Realme,Realme Narzo 30,29-Jun-21,5.4,128,Excellent,10399,16600,refurb
Realme,Realme Narzo 30,29-Jun-21,5.4,64,Fair,9099,15800,refurb
Realme,Realme Narzo 30,29-Jun-21,5.4,128,Fair,9699,16600,refurb
Realme,Realme Narzo 30,29-Jun-21,5.4,64,Good,9099,15800,refurb
Realme,Realme Narzo 30,29-Jun-21,5.4,128,Good,9999,16600,refurb
Realme,Realme Narzo 30 5G,30-Jun-21,5.4,64,Excellent,10999,17600,refurb
Realme,Realme Narzo 30 5G,30-Jun-21,5.4,128,Excellent,11799,19000,refurb
Realme,Realme Narzo 30 5G,30-Jun-21,5.4,64,Fair,10199,17600,refurb
Realme,Realme Narzo 30 5G,30-Jun-21,5.4,128,Fair,10999,19000,refurb
Realme,Realme Narzo 30 5G,30-Jun-21,5.4,64,Good,10599,17600,refurb
Realme,Realme Narzo 30 5G,30-Jun-21,5.4,128,Good,11399,19000,refurb
Realme,Realme Narzo 30 Pro 5G,24-Feb-21,5.8,64,Excellent,13899,18200,refurb
Realme,Realme Narzo 30 Pro 5G,24-Feb-21,5.8,128,Excellent,14899,21200,refurb
Realme,Realme Narzo 30 Pro 5G,24-Feb-21,5.8,64,Fair,12899,18200,refurb
Realme,Realme Narzo 30 Pro 5G,24-Feb-21,5.8,128,Fair,13899,21200,refurb
Realme,Realme Narzo 30 Pro 5G,24-Feb-21,5.8,64,Good,13399,18200,refurb
Realme,Realme Narzo 30 Pro 5G,24-Feb-21,5.8,128,Good,14399,21200,refurb
Realme,Realme Narzo 30A,24-Feb-20,6.8,32,Excellent,7999,10500,refurb
Realme,Realme Narzo 30A,24-Feb-20,6.8,64,Excellent,8499,11800,refurb
Realme,Realme Narzo 30A,24-Feb-20,6.8,32,Fair,7599,10500,refurb
Realme,Realme Narzo 30A,24-Feb-20,6.8,64,Fair,7999,11800,refurb
Realme,Realme Narzo 30A,24-Feb-20,6.8,32,Good,7799,10500,refurb
Realme,Realme Narzo 30A,24-Feb-20,6.8,64,Good,8199,11800,refurb
Realme,Realme Narzo 50,3-Mar-22,4.8,64,Excellent,10099,14900,refurb
Realme,Realme Narzo 50,3-Mar-22,4.8,128,Excellent,10899,18200,refurb
Realme,Realme Narzo 50,3-Mar-22,4.8,64,Fair,9499,14900,refurb
Realme,Realme Narzo 50,3-Mar-22,4.8,128,Fair,10199,18200,refurb
Realme,Realme Narzo 50,3-Mar-22,4.8,64,Good,9799,14900,refurb
Realme,Realme Narzo 50,3-Mar-22,4.8,128,Good,10599,18200,refurb
Realme,Realme Narzo 50 5G,18-May-22,4.5,64,Excellent,12099,20999,refurb
Realme,Realme Narzo 50 5G,18-May-22,4.5,128,Excellent,14199,26199,refurb
Realme,Realme Narzo 50 5G,18-May-22,4.5,64,Fair,11299,20999,refurb
Realme,Realme Narzo 50 5G,18-May-22,4.5,128,Fair,13599,26199,refurb
Realme,Realme Narzo 50 5G,18-May-22,4.5,64,Good,11699,20999,refurb
Realme,Realme Narzo 50 5G,18-May-22,4.5,128,Good,13699,26199,refurb
Realme,Realme Narzo 50 Pro 5G,18-May-22,4.5,128,Excellent,16849,34599,refurb
Realme,Realme Narzo 50 Pro 5G,18-May-22,4.5,128,Fair,15649,34599,refurb
Realme,Realme Narzo 50 Pro 5G,18-May-22,4.5,128,Good,16249,34599,refurb
Realme,Realme Narzo 50A,24-Sep-21,5.2,64,Excellent,8699,13300,refurb
Realme,Realme Narzo 50A,24-Sep-21,5.2,128,Excellent,9299,13800,refurb
Realme,Realme Narzo 50A,24-Sep-21,5.2,64,Fair,8099,13300,refurb
Realme,Realme Narzo 50A,24-Sep-21,5.2,128,Fair,8699,13800,refurb
Realme,Realme Narzo 50A,24-Sep-21,5.2,64,Good,8399,13300,refurb
Realme,Realme Narzo 50A,24-Sep-21,5.2,128,Good,8999,13800,refurb
Realme,Realme Narzo 50A Prime,25-Apr-22,4.6,64,Excellent,10299,16399,refurb
Realme,Realme Narzo 50A Prime,25-Apr-22,4.6,128,Excellent,11099,18999,refurb
Realme,Realme Narzo 50A Prime,25-Apr-22,4.6,64,Fair,9699,16399,refurb
Realme,Realme Narzo 50A Prime,25-Apr-22,4.6,128,Fair,10199,18999,refurb
Realme,Realme Narzo 50A Prime,25-Apr-22,4.6,64,Good,9999,16399,refurb
Realme,Realme Narzo 50A Prime,25-Apr-22,4.6,128,Good,10699,18999,refurb
Realme,Realme Narzo 50i,24-Sep-21,5.2,32,Excellent,8299,8600,refurb
Realme,Realme Narzo 50i,24-Sep-21,5.2,64,Excellent,8799,10500,refurb
Realme,Realme Narzo 50i,24-Sep-21,5.2,32,Fair,7899,8600,refurb
Realme,Realme Narzo 50i,24-Sep-21,5.2,64,Fair,8199,10500,refurb
Realme,Realme Narzo 50i,24-Sep-21,5.2,32,Good,8099,8600,refurb
Realme,Realme Narzo 50i,24-Sep-21,5.2,64,Good,8499,10500,refurb
Realme,Realme Narzo 50i Prime,13-Sep-22,4.2,32,Excellent,7899,8899,refurb
Realme,Realme Narzo 50i Prime,13-Sep-22,4.2,64,Excellent,8399,14499,refurb
Realme,Realme Narzo 50i Prime,13-Sep-22,4.2,32,Fair,7399,8899,refurb
Realme,Realme Narzo 50i Prime,13-Sep-22,4.2,64,Fair,7899,14499,refurb
Realme,Realme Narzo 50i Prime,13-Sep-22,4.2,32,Good,7599,8899,refurb
Realme,Realme Narzo 50i Prime,13-Sep-22,4.2,64,Good,8099,14499,refurb
Realme,Realme Narzo 60 5G,6-Jul-23,3.4,128,Excellent,13899,15199,refurb
Realme,Realme Narzo 60 5G,6-Jul-23,3.4,256,Excellent,14899,17499,refurb
Realme,Realme Narzo 60 5G,6-Jul-23,3.4,128,Fair,12899,15199,refurb
Realme,Realme Narzo 60 5G,6-Jul-23,3.4,256,Fair,13899,17499,refurb
Realme,Realme Narzo 60 5G,6-Jul-23,3.4,128,Good,13399,15199,refurb
Realme,Realme Narzo 60 5G,6-Jul-23,3.4,256,Good,14399,17499,refurb
Realme,Realme Narzo 60 Pro 5G,6-Jul-23,3.4,128,Excellent,19799,30399,refurb
Realme,Realme Narzo 60 Pro 5G,6-Jul-23,3.4,256,Excellent,19799,35399,refurb
Realme,Realme Narzo 60 Pro 5G,6-Jul-23,3.4,1024,Excellent,23599,35999,refurb
Realme,Realme Narzo 60 Pro 5G,6-Jul-23,3.4,128,Fair,19399,30399,refurb
Realme,Realme Narzo 60 Pro 5G,6-Jul-23,3.4,256,Fair,19399,35399,refurb
Realme,Realme Narzo 60 Pro 5G,6-Jul-23,3.4,1024,Fair,21899,35999,refurb
Realme,Realme Narzo 60 Pro 5G,6-Jul-23,3.4,128,Good,19799,30399,refurb
Realme,Realme Narzo 60 Pro 5G,6-Jul-23,3.4,256,Good,19799,35399,refurb
Realme,Realme Narzo 60 Pro 5G,6-Jul-23,3.4,1024,Good,22699,35999,refurb
Realme,Realme Narzo 60X 5G,6-Sep-23,3.2,128,Excellent,11549,15999,refurb
Realme,Realme Narzo 60X 5G,6-Sep-23,3.2,128,Fair,11099,15999,refurb
Realme,Realme Narzo 60X 5G,6-Sep-23,3.2,128,Good,11149,15999,refurb
Realme,Realme Narzo 70 5G,24-Apr-24,2.6,128,Excellent,14999,21299,refurb
Realme,Realme Narzo 70 5G,24-Apr-24,2.6,128,Fair,14399,21299,refurb
Realme,Realme Narzo 70 5G,24-Apr-24,2.6,128,Good,14499,21299,refurb
Realme,Realme Narzo 70 Pro 5G,19-Mar-24,2.7,128,Excellent,15499,20799,refurb
Realme,Realme Narzo 70 Pro 5G,19-Mar-24,2.7,256,Excellent,16599,22699,refurb
Realme,Realme Narzo 70 Pro 5G,19-Mar-24,2.7,128,Fair,14399,20799,refurb
Realme,Realme Narzo 70 Pro 5G,19-Mar-24,2.7,256,Fair,15399,22699,refurb
Realme,Realme Narzo 70 Pro 5G,19-Mar-24,2.7,128,Good,14899,20799,refurb
Realme,Realme Narzo 70 Pro 5G,19-Mar-24,2.7,256,Good,15999,22699,refurb
Realme,Realme Narzo 70 Turbo 5G,9-Sep-24,2.2,128,Excellent,15449,21899,refurb
Realme,Realme Narzo 70 Turbo 5G,9-Sep-24,2.2,256,Excellent,16799,26999,refurb
Realme,Realme Narzo 70 Turbo 5G,9-Sep-24,2.2,128,Fair,14449,21899,refurb
Realme,Realme Narzo 70 Turbo 5G,9-Sep-24,2.2,256,Fair,15599,26999,refurb
Realme,Realme Narzo 70 Turbo 5G,9-Sep-24,2.2,128,Good,14949,21899,refurb
Realme,Realme Narzo 70 Turbo 5G,9-Sep-24,2.2,256,Good,16199,26999,refurb
Realme,Realme Narzo 70x 5G,24-Apr-24,2.6,128,Excellent,11799,17099,refurb
Realme,Realme Narzo 70x 5G,24-Apr-24,2.6,128,Fair,10999,17099,refurb
Realme,Realme Narzo 70x 5G,24-Apr-24,2.6,128,Good,11399,17099,refurb
Realme,Realme Narzo 80 Lite 4G,23-Jul-25,1.4,64,Excellent,6999,8999,refurb
Realme,Realme Narzo 80 Lite 4G,23-Jul-25,1.4,128,Excellent,7499,7999,refurb
Realme,Realme Narzo 80 Lite 4G,23-Jul-25,1.4,64,Fair,6599,8999,refurb
Realme,Realme Narzo 80 Lite 4G,23-Jul-25,1.4,128,Fair,7099,7999,refurb
Realme,Realme Narzo 80 Lite 4G,23-Jul-25,1.4,64,Good,6799,8999,refurb
Realme,Realme Narzo 80 Lite 4G,23-Jul-25,1.4,128,Good,7299,7999,refurb
Realme,Realme Narzo 80 Lite 5G,16-Jun-25,1.5,128,Excellent,12349,14999,refurb
Realme,Realme Narzo 80 Lite 5G,16-Jun-25,1.5,128,Fair,11199,14999,refurb
Realme,Realme Narzo 80 Lite 5G,16-Jun-25,1.5,128,Good,11949,14999,refurb
Realme,Realme Narzo 80 Pro 5G,9-Apr-25,1.7,128,Excellent,16899,23999,refurb
Realme,Realme Narzo 80 Pro 5G,9-Apr-25,1.7,256,Excellent,18499,27999,refurb
Realme,Realme Narzo 80 Pro 5G,9-Apr-25,1.7,128,Fair,15699,23999,refurb
Realme,Realme Narzo 80 Pro 5G,9-Apr-25,1.7,256,Fair,17199,27999,refurb
Realme,Realme Narzo 80 Pro 5G,9-Apr-25,1.7,128,Good,16299,23999,refurb
Realme,Realme Narzo 80 Pro 5G,9-Apr-25,1.7,256,Good,18599,27999,refurb
Realme,Realme Narzo 80x 5G,9-Apr-25,1.7,128,Excellent,13099,17399,refurb
Realme,Realme Narzo 80x 5G,9-Apr-25,1.7,128,Fair,13099,17399,refurb
Realme,Realme Narzo 80x 5G,9-Apr-25,1.7,128,Good,12649,17399,refurb
Realme,Realme Narzo 90 5G,16-Dec-25,1.0,128,Excellent,17449,21899,refurb
Realme,Realme Narzo 90 5G,16-Dec-25,1.0,128,Fair,14599,21899,refurb
Realme,Realme Narzo 90 5G,16-Dec-25,1.0,128,Good,16749,21899,refurb
Realme,Realme Narzo 90x 5G,16-Dec-25,1.0,128,Excellent,15099,17999,refurb
Realme,Realme Narzo 90x 5G,16-Dec-25,1.0,128,Fair,14099,17999,refurb
Realme,Realme Narzo 90x 5G,16-Dec-25,1.0,128,Good,14599,17999,refurb
Realme,Realme Narzo N53,18-May-23,3.5,64,Excellent,8099,9599,refurb
Realme,Realme Narzo N53,18-May-23,3.5,128,Excellent,8999,11999,refurb
Realme,Realme Narzo N53,18-May-23,3.5,64,Fair,7699,9599,refurb
Realme,Realme Narzo N53,18-May-23,3.5,128,Fair,8399,11999,refurb
Realme,Realme Narzo N53,18-May-23,3.5,64,Good,7899,9599,refurb
Realme,Realme Narzo N53,18-May-23,3.5,128,Good,8699,11999,refurb
Realme,Realme Narzo N55,12-Apr-23,3.6,64,Excellent,8699,14899,refurb
Realme,Realme Narzo N55,12-Apr-23,3.6,128,Excellent,9299,13799,refurb
Realme,Realme Narzo N55,12-Apr-23,3.6,64,Fair,8099,14899,refurb
Realme,Realme Narzo N55,12-Apr-23,3.6,128,Fair,8699,13799,refurb
Realme,Realme Narzo N55,12-Apr-23,3.6,64,Good,8399,14899,refurb
Realme,Realme Narzo N55,12-Apr-23,3.6,128,Good,8999,13799,refurb
Realme,Realme Narzo N61,29-Jul-24,2.3,64,Excellent,8099,9799,refurb
Realme,Realme Narzo N61,29-Jul-24,2.3,128,Excellent,8599,10999,refurb
Realme,Realme Narzo N61,29-Jul-24,2.3,64,Fair,7499,9799,refurb
Realme,Realme Narzo N61,29-Jul-24,2.3,128,Fair,8099,10999,refurb
Realme,Realme Narzo N61,29-Jul-24,2.3,64,Good,7799,9799,refurb
Realme,Realme Narzo N61,29-Jul-24,2.3,128,Good,8299,10999,refurb
Realme,Realme Narzo N63,4-Jun-24,2.5,64,Excellent,9299,9399,refurb
Realme,Realme Narzo N63,4-Jun-24,2.5,128,Excellent,9899,11699,refurb
Realme,Realme Narzo N63,4-Jun-24,2.5,64,Fair,8699,9399,refurb
Realme,Realme Narzo N63,4-Jun-24,2.5,128,Fair,9299,11699,refurb
Realme,Realme Narzo N63,4-Jun-24,2.5,64,Good,8999,9399,refurb
Realme,Realme Narzo N63,4-Jun-24,2.5,128,Good,9599,11699,refurb
Realme,Realme Narzo N65 5G,27-May-24,2.5,128,Excellent,11999,14299,refurb
Realme,Realme Narzo N65 5G,27-May-24,2.5,128,Fair,11199,14299,refurb
Realme,Realme Narzo N65 5G,27-May-24,2.5,128,Good,11599,14299,refurb
Realme,Realme Narzo Power 5G,5-Mar-26,0.7,128,Excellent,24699,27399,refurb
Realme,Realme Narzo Power 5G,5-Mar-26,0.7,256,Excellent,29399,32899,refurb
Realme,Realme Narzo Power 5G,5-Mar-26,0.7,128,Fair,22899,27399,refurb
Realme,Realme Narzo Power 5G,5-Mar-26,0.7,256,Fair,27299,32899,refurb
Realme,Realme Narzo Power 5G,5-Mar-26,0.7,128,Good,23799,27399,refurb
Realme,Realme Narzo Power 5G,5-Mar-26,0.7,256,Good,28299,32899,refurb
Realme,Realme P1 5G,15-Apr-24,2.6,128,Excellent,11949,20599,refurb
Realme,Realme P1 5G,15-Apr-24,2.6,256,Excellent,14899,20599,refurb
Realme,Realme P1 5G,15-Apr-24,2.6,128,Fair,11199,20599,refurb
Realme,Realme P1 5G,15-Apr-24,2.6,256,Fair,13899,20599,refurb
Realme,Realme P1 5G,15-Apr-24,2.6,128,Good,11549,20599,refurb
Realme,Realme P1 5G,15-Apr-24,2.6,256,Good,14399,20599,refurb
Realme,Realme P1 Pro 5G,15-Apr-24,2.6,128,Excellent,14799,18999,refurb
Realme,Realme P1 Pro 5G,15-Apr-24,2.6,256,Excellent,16349,23099,refurb
Realme,Realme P1 Pro 5G,15-Apr-24,2.6,128,Fair,13799,18999,refurb
Realme,Realme P1 Pro 5G,15-Apr-24,2.6,256,Fair,14799,23099,refurb
Realme,Realme P1 Pro 5G,15-Apr-24,2.6,128,Good,14299,18999,refurb
Realme,Realme P1 Pro 5G,15-Apr-24,2.6,256,Good,15799,23099,refurb
Realme,Realme P1 Speed 5G,15-Oct-24,2.1,128,Excellent,17999,20999,refurb
Realme,Realme P1 Speed 5G,15-Oct-24,2.1,256,Excellent,19799,26999,refurb
Realme,Realme P1 Speed 5G,15-Oct-24,2.1,128,Fair,16799,20999,refurb
Realme,Realme P1 Speed 5G,15-Oct-24,2.1,256,Fair,19399,26999,refurb
Realme,Realme P1 Speed 5G,15-Oct-24,2.1,128,Good,17399,20999,refurb
Realme,Realme P1 Speed 5G,15-Oct-24,2.1,256,Good,19799,26999,refurb
Realme,Realme P2 Pro 5G,13-Sep-24,2.2,128,Excellent,17299,29299,refurb
Realme,Realme P2 Pro 5G,13-Sep-24,2.2,256,Excellent,18399,26249,refurb
Realme,Realme P2 Pro 5G,13-Sep-24,2.2,512,Excellent,19599,24499,refurb
Realme,Realme P2 Pro 5G,13-Sep-24,2.2,128,Fair,16099,29299,refurb
Realme,Realme P2 Pro 5G,13-Sep-24,2.2,256,Fair,17199,26249,refurb
Realme,Realme P2 Pro 5G,13-Sep-24,2.2,512,Fair,18199,24499,refurb
Realme,Realme P2 Pro 5G,13-Sep-24,2.2,128,Good,16699,29299,refurb
Realme,Realme P2 Pro 5G,13-Sep-24,2.2,512,Good,18899,24499,refurb
Realme,Realme P3 5G,19-Mar-25,1.7,128,Excellent,15849,21399,refurb
Realme,Realme P3 5G,19-Mar-25,1.7,256,Excellent,17499,23799,refurb
Realme,Realme P3 5G,19-Mar-25,1.7,128,Fair,15199,21399,refurb
Realme,Realme P3 5G,19-Mar-25,1.7,256,Fair,16299,23799,refurb
Realme,Realme P3 5G,19-Mar-25,1.7,128,Good,15299,21399,refurb
Realme,Realme P3 5G,19-Mar-25,1.7,256,Good,16899,23799,refurb
Realme,Realme P3 Lite 5G,13-Sep-25,1.2,128,Excellent,9749,12999,refurb
Realme,Realme P3 Lite 5G,13-Sep-25,1.2,128,Fair,9299,12999,refurb
Realme,Realme P3 Lite 5G,13-Sep-25,1.2,128,Good,9349,12999,refurb
Realme,Realme P3 Pro 5G,18-Feb-25,1.8,128,Excellent,18099,28499,refurb
Realme,Realme P3 Pro 5G,18-Feb-25,1.8,256,Excellent,19799,32999,refurb
Realme,Realme P3 Pro 5G,18-Feb-25,1.8,128,Fair,16899,28499,refurb
Realme,Realme P3 Pro 5G,18-Feb-25,1.8,256,Fair,18699,32999,refurb
Realme,Realme P3 Pro 5G,18-Feb-25,1.8,128,Good,17499,28499,refurb
Realme,Realme P3 Pro 5G,18-Feb-25,1.8,256,Good,19599,32999,refurb
Realme,Realme P3 Ultra 5G,19-Mar-25,1.7,128,Excellent,18899,32199,refurb
Realme,Realme P3 Ultra 5G,19-Mar-25,1.7,256,Excellent,20799,33999,refurb
Realme,Realme P3 Ultra 5G,19-Mar-25,1.7,128,Fair,17499,32199,refurb
Realme,Realme P3 Ultra 5G,19-Mar-25,1.7,256,Fair,19299,33999,refurb
Realme,Realme P3 Ultra 5G,19-Mar-25,1.7,128,Good,18199,32199,refurb
Realme,Realme P3 Ultra 5G,19-Mar-25,1.7,256,Good,20399,33999,refurb
Realme,Realme P3X 5G,18-Feb-25,1.8,128,Excellent,12649,17899,refurb
Realme,Realme P3X 5G,18-Feb-25,1.8,128,Fair,12499,17899,refurb
Realme,Realme P3X 5G,18-Feb-25,1.8,128,Good,12249,17899,refurb
Realme,Realme P4 5G,20-Aug-25,1.3,128,Excellent,23899,21999,refurb
Realme,Realme P4 5G,20-Aug-25,1.3,256,Excellent,27599,27624,refurb
Realme,Realme P4 5G,20-Aug-25,1.3,128,Fair,23499,21999,refurb
Realme,Realme P4 5G,20-Aug-25,1.3,256,Fair,25599,27624,refurb
Realme,Realme P4 5G,20-Aug-25,1.3,128,Good,22999,21999,refurb
Realme,Realme P4 5G,20-Aug-25,1.3,256,Good,26599,27624,refurb
Realme,Realme P4 Lite,20-Feb-26,0.8,64,Excellent,11699,12499,refurb
Realme,Realme P4 Lite,20-Feb-26,0.8,128,Excellent,12599,14399,refurb
Realme,Realme P4 Lite,20-Feb-26,0.8,64,Fair,10899,12499,refurb
Realme,Realme P4 Lite,20-Feb-26,0.8,128,Fair,11799,14399,refurb
Realme,Realme P4 Lite,20-Feb-26,0.8,64,Good,11299,12499,refurb
Realme,Realme P4 Lite,20-Feb-26,0.8,128,Good,12199,14399,refurb
Realme,Realme P4 Lite 5G,19-Mar-26,0.7,64,Excellent,13199,14299,refurb
Realme,Realme P4 Lite 5G,19-Mar-26,0.7,128,Excellent,18199,32999,refurb
Realme,Realme P4 Lite 5G,19-Mar-26,0.7,64,Fair,12199,14299,refurb
Realme,Realme P4 Lite 5G,19-Mar-26,0.7,128,Fair,16899,32999,refurb
Realme,Realme P4 Lite 5G,19-Mar-26,0.7,64,Good,12699,14299,refurb
Realme,Realme P4 Lite 5G,19-Mar-26,0.7,128,Good,17499,32999,refurb
Realme,Realme P4 Power 5G,29-Jan-26,0.8,128,Excellent,27599,32999,refurb
Realme,Realme P4 Power 5G,29-Jan-26,0.8,256,Excellent,30249,37999,refurb
Realme,Realme P4 Power 5G,29-Jan-26,0.8,128,Fair,25599,32999,refurb
Realme,Realme P4 Power 5G,29-Jan-26,0.8,256,Fair,26999,37999,refurb
Realme,Realme P4 Power 5G,29-Jan-26,0.8,128,Good,26599,32999,refurb
Realme,Realme P4 Power 5G,29-Jan-26,0.8,256,Good,29049,37999,refurb
Realme,Realme P4 Pro 5G,20-Aug-25,1.3,128,Excellent,24199,27399,refurb
Realme,Realme P4 Pro 5G,20-Aug-25,1.3,256,Excellent,25999,30999,refurb
Realme,Realme P4 Pro 5G,20-Aug-25,1.3,128,Fair,22399,27399,refurb
Realme,Realme P4 Pro 5G,20-Aug-25,1.3,256,Fair,24099,30999,refurb
Realme,Realme P4 Pro 5G,20-Aug-25,1.3,128,Good,23299,27399,refurb
Realme,Realme P4 Pro 5G,20-Aug-25,1.3,256,Good,24999,30999,refurb
Realme,Realme P4R 5G,10-Jun-26,0.5,128,Excellent,18949,28599,refurb
Realme,Realme P4R 5G,10-Jun-26,0.5,128,Fair,18499,28599,refurb
Realme,Realme P4R 5G,10-Jun-26,0.5,128,Good,16099,28599,refurb
Realme,Realme P4R 5G,10-Jun-26,0.5,256,Good,11599,29699,refurb
Realme,Realme P4s 5G,26-Aug-26,0.3,256,Excellent,30699,46799,refurb
Realme,Realme P4s 5G,26-Aug-26,0.3,256,Good,28999,46799,refurb
Realme,Realme P4x 5G,4-Dec-25,1.0,128,Excellent,22699,18999,refurb
Realme,Realme P4x 5G,4-Dec-25,1.0,256,Excellent,24299,20999,refurb
Realme,Realme P4x 5G,4-Dec-25,1.0,128,Fair,20999,18999,refurb
Realme,Realme P4x 5G,4-Dec-25,1.0,256,Fair,22499,20999,refurb
Realme,Realme P4x 5G,4-Dec-25,1.0,128,Good,21499,18999,refurb
Realme,Realme P4x 5G,4-Dec-25,1.0,256,Good,23399,20999,refurb
Realme,Realme X2,5-Sep-19,7.2,64,Excellent,11899,15000,refurb
Realme,Realme X2,5-Sep-19,7.2,128,Excellent,13799,18800,refurb
Realme,Realme X2,5-Sep-19,7.2,256,Excellent,16499,24200,refurb
Realme,Realme X2,5-Sep-19,7.2,64,Fair,11099,15000,refurb
Realme,Realme X2,5-Sep-19,7.2,128,Fair,12899,18800,refurb
Realme,Realme X2,5-Sep-19,7.2,256,Fair,15399,24200,refurb
Realme,Realme X2,5-Sep-19,7.2,64,Good,11499,15000,refurb
Realme,Realme X2,5-Sep-19,7.2,128,Good,13349,18800,refurb
Realme,Realme X2,5-Sep-19,7.2,256,Good,15899,24200,refurb
Realme,Realme X2 Pro,26-Nov-19,7.0,64,Excellent,15799,20600,refurb
Realme,Realme X2 Pro,26-Nov-19,7.0,128,Excellent,16899,21500,refurb
Realme,Realme X2 Pro,26-Nov-19,7.0,256,Excellent,19799,25500,refurb
Realme,Realme X2 Pro,26-Nov-19,7.0,64,Fair,14699,20600,refurb
Realme,Realme X2 Pro,26-Nov-19,7.0,128,Fair,15699,21500,refurb
Realme,Realme X2 Pro,26-Nov-19,7.0,256,Fair,19099,25500,refurb
Realme,Realme X2 Pro,26-Nov-19,7.0,64,Good,15199,20600,refurb
Realme,Realme X2 Pro,26-Nov-19,7.0,128,Good,16299,21500,refurb
Realme,Realme X2 Pro,26-Nov-19,7.0,256,Good,19799,25500,refurb
Realme,Realme X3,25-Jun-20,6.4,128,Excellent,15649,21000,refurb
Realme,Realme X3,25-Jun-20,6.4,128,Fair,13999,21000,refurb
Realme,Realme X3,25-Jun-20,6.4,128,Good,15099,21000,refurb
Realme,Realme X3 SuperZoom,26-May-20,6.5,128,Excellent,16199,24500,refurb
Realme,Realme X3 SuperZoom,26-May-20,6.5,256,Excellent,19799,29200,refurb
Realme,Realme X3 SuperZoom,26-May-20,6.5,128,Fair,15099,24500,refurb
Realme,Realme X3 SuperZoom,26-May-20,6.5,256,Fair,18499,29200,refurb
Realme,Realme X3 SuperZoom,26-May-20,6.5,128,Good,15599,24500,refurb
Realme,Realme X3 SuperZoom,26-May-20,6.5,256,Good,19499,29200,refurb
Realme,Realme X7,4-Feb-21,5.8,128,Excellent,17899,21200,refurb
Realme,Realme X7,4-Feb-21,5.8,128,Fair,16599,21200,refurb
Realme,Realme X7,4-Feb-21,5.8,128,Good,17249,21200,refurb
Realme,Realme X7 Max 5G,31-May-21,5.5,128,Excellent,16199,26900,refurb
Realme,Realme X7 Max 5G,31-May-21,5.5,256,Excellent,17199,30200,refurb
Realme,Realme X7 Max 5G,31-May-21,5.5,128,Fair,14999,26900,refurb
Realme,Realme X7 Max 5G,31-May-21,5.5,256,Fair,15999,30200,refurb
Realme,Realme X7 Max 5G,31-May-21,5.5,128,Good,15599,26900,refurb
Realme,Realme X7 Max 5G,31-May-21,5.5,256,Good,16599,30200,refurb
Realme,Realme X7 Pro,4-Feb-21,5.8,128,Excellent,9599,32999,refurb
Realme,Realme X7 Pro,4-Feb-21,5.8,128,Fair,8999,32999,refurb
Realme,Realme X7 Pro,4-Feb-21,5.8,128,Good,9299,32999,refurb
Realme,Realme XT,5-Sep-19,7.2,64,Excellent,13949,16000,refurb
Realme,Realme XT,5-Sep-19,7.2,128,Excellent,14699,17900,refurb
Realme,Realme XT,5-Sep-19,7.2,64,Fair,13499,16000,refurb
Realme,Realme XT,5-Sep-19,7.2,128,Fair,13699,17900,refurb
Realme,Realme XT,5-Sep-19,7.2,64,Good,13499,16000,refurb
Realme,Realme XT,5-Sep-19,7.2,128,Good,14199,17900,refurb
Samsung,Samsung Galaxy A03,25-Feb-22,4.8,32,Excellent,8499,8500,refurb
Samsung,Samsung Galaxy A03,25-Feb-22,4.8,64,Excellent,11399,13099,refurb
Samsung,Samsung Galaxy A03,25-Feb-22,4.8,32,Fair,7999,8500,refurb
Samsung,Samsung Galaxy A03,25-Feb-22,4.8,64,Fair,10599,13099,refurb
Samsung,Samsung Galaxy A03,25-Feb-22,4.8,32,Good,8199,8500,refurb
Samsung,Samsung Galaxy A03,25-Feb-22,4.8,64,Good,10999,13099,refurb
Samsung,Samsung Galaxy A03 Core,6-Dec-21,5.0,32,Excellent,8499,10699,refurb
Samsung,Samsung Galaxy A03 Core,6-Dec-21,5.0,32,Fair,7999,10699,refurb
Samsung,Samsung Galaxy A03 Core,6-Dec-21,5.0,32,Good,8199,10699,refurb
Samsung,Samsung Galaxy A03s,18-Aug-21,5.3,32,Excellent,6199,11500,refurb
Samsung,Samsung Galaxy A03s,18-Aug-21,5.3,64,Excellent,6599,12200,refurb
Samsung,Samsung Galaxy A03s,18-Aug-21,5.3,32,Fair,5799,11500,refurb
Samsung,Samsung Galaxy A03s,18-Aug-21,5.3,64,Fair,6199,12200,refurb
Samsung,Samsung Galaxy A03s,18-Aug-21,5.3,32,Good,5999,11500,refurb
Samsung,Samsung Galaxy A03s,18-Aug-21,5.3,64,Good,6399,12200,refurb
Samsung,Samsung Galaxy A04,19-Dec-22,4.0,32,Excellent,9999,11199,refurb
Samsung,Samsung Galaxy A04,19-Dec-22,4.0,64,Excellent,8899,11999,refurb
Samsung,Samsung Galaxy A04,19-Dec-22,4.0,128,Excellent,10899,14099,refurb
Samsung,Samsung Galaxy A04,19-Dec-22,4.0,32,Fair,9399,11199,refurb
Samsung,Samsung Galaxy A04,19-Dec-22,4.0,64,Fair,8299,11999,refurb
Samsung,Samsung Galaxy A04,19-Dec-22,4.0,128,Fair,10199,14099,refurb
Samsung,Samsung Galaxy A04,19-Dec-22,4.0,32,Good,9699,11199,refurb
Samsung,Samsung Galaxy A04,19-Dec-22,4.0,64,Good,8599,11999,refurb
Samsung,Samsung Galaxy A04,19-Dec-22,4.0,128,Good,10599,14099,refurb
Samsung,Samsung Galaxy A04e,19-Dec-22,4.0,32,Excellent,8799,13899,refurb
Samsung,Samsung Galaxy A04e,19-Dec-22,4.0,64,Excellent,9699,14299,refurb
Samsung,Samsung Galaxy A04e,19-Dec-22,4.0,128,Excellent,10699,12499,refurb
Samsung,Samsung Galaxy A04e,19-Dec-22,4.0,32,Fair,8199,13899,refurb
Samsung,Samsung Galaxy A04e,19-Dec-22,4.0,64,Fair,9099,14299,refurb
Samsung,Samsung Galaxy A04e,19-Dec-22,4.0,128,Fair,9899,12499,refurb
Samsung,Samsung Galaxy A04e,19-Dec-22,4.0,32,Good,8499,13899,refurb
Samsung,Samsung Galaxy A04e,19-Dec-22,4.0,64,Good,9399,14299,refurb
Samsung,Samsung Galaxy A04e,19-Dec-22,4.0,128,Good,10199,12499,refurb
Samsung,Samsung Galaxy A04s,3-Oct-22,4.2,64,Excellent,8599,12899,refurb
Samsung,Samsung Galaxy A04s,3-Oct-22,4.2,128,Excellent,9199,13999,refurb
Samsung,Samsung Galaxy A04s,3-Oct-22,4.2,64,Fair,7999,12899,refurb
Samsung,Samsung Galaxy A04s,3-Oct-22,4.2,128,Fair,8599,13999,refurb
Samsung,Samsung Galaxy A04s,3-Oct-22,4.2,64,Good,8299,12899,refurb
Samsung,Samsung Galaxy A04s,3-Oct-22,4.2,128,Good,8899,13999,refurb
Samsung,Samsung Galaxy A05,24-Nov-23,3.0,64,Excellent,8999,9499,refurb
Samsung,Samsung Galaxy A05,24-Nov-23,3.0,128,Excellent,9599,10999,refurb
Samsung,Samsung Galaxy A05,24-Nov-23,3.0,64,Fair,8399,9499,refurb
Samsung,Samsung Galaxy A05,24-Nov-23,3.0,128,Fair,8999,10999,refurb
Samsung,Samsung Galaxy A05,24-Nov-23,3.0,64,Good,8699,9499,refurb
Samsung,Samsung Galaxy A05,24-Nov-23,3.0,128,Good,9299,10999,refurb
Samsung,Samsung Galaxy A05s,18-Oct-23,3.1,128,Excellent,12749,13999,refurb
Samsung,Samsung Galaxy A05s,18-Oct-23,3.1,128,Fair,11849,13999,refurb
Samsung,Samsung Galaxy A05s,18-Oct-23,3.1,128,Good,12299,13999,refurb
Samsung,Samsung Galaxy A06,3-Sep-24,2.2,64,Excellent,9999,11299,refurb
Samsung,Samsung Galaxy A06,3-Sep-24,2.2,128,Excellent,10799,14899,refurb
Samsung,Samsung Galaxy A06,3-Sep-24,2.2,64,Fair,9399,11299,refurb
Samsung,Samsung Galaxy A06,3-Sep-24,2.2,128,Fair,10099,14899,refurb
Samsung,Samsung Galaxy A06,3-Sep-24,2.2,64,Good,9699,11299,refurb
Samsung,Samsung Galaxy A06,3-Sep-24,2.2,128,Good,10399,14899,refurb
Samsung,Samsung Galaxy A06 5G,19-Feb-25,1.8,64,Excellent,12499,11759,refurb
Samsung,Samsung Galaxy A06 5G,19-Feb-25,1.8,128,Excellent,14999,14899,refurb
Samsung,Samsung Galaxy A06 5G,19-Feb-25,1.8,64,Fair,11699,11759,refurb
Samsung,Samsung Galaxy A06 5G,19-Feb-25,1.8,128,Fair,13799,14899,refurb
Samsung,Samsung Galaxy A06 5G,19-Feb-25,1.8,64,Good,11799,11759,refurb
Samsung,Samsung Galaxy A06 5G,19-Feb-25,1.8,128,Good,14449,14899,refurb
Samsung,Samsung Galaxy A07,2-Oct-25,1.2,64,Excellent,12799,16299,refurb
Samsung,Samsung Galaxy A07,2-Oct-25,1.2,64,Fair,11999,16299,refurb
Samsung,Samsung Galaxy A07,2-Oct-25,1.2,64,Good,12399,16299,refurb
Samsung,Samsung Galaxy A07 5G,5-Feb-26,0.8,128,Excellent,16199,21499,refurb
Samsung,Samsung Galaxy A07 5G,5-Feb-26,0.8,128,Fair,16799,21499,refurb
Samsung,Samsung Galaxy A07 5G,5-Feb-26,0.8,128,Good,15449,21499,refurb
Samsung,Samsung Galaxy A10s,28-Aug-19,7.3,32,Excellent,8849,10099,refurb
Samsung,Samsung Galaxy A10s,28-Aug-19,7.3,32,Fair,8599,10099,refurb
Samsung,Samsung Galaxy A10s,28-Aug-19,7.3,32,Good,8549,10099,refurb
Samsung,Samsung Galaxy A11,13-Mar-20,6.7,32,Excellent,7799,8519,refurb
Samsung,Samsung Galaxy A11,13-Mar-20,6.7,32,Fair,7399,8519,refurb
Samsung,Samsung Galaxy A11,13-Mar-20,6.7,32,Good,7599,8519,refurb
Samsung,Samsung Galaxy A12,16-Feb-21,5.8,32,Excellent,8099,74699,refurb
Samsung,Samsung Galaxy A12,16-Feb-21,5.8,64,Excellent,8599,13800,refurb
Samsung,Samsung Galaxy A12,16-Feb-21,5.8,128,Excellent,9449,16000,refurb
Samsung,Samsung Galaxy A12,16-Feb-21,5.8,32,Fair,7499,74699,refurb
Samsung,Samsung Galaxy A12,16-Feb-21,5.8,64,Fair,7999,13800,refurb
Samsung,Samsung Galaxy A12,16-Feb-21,5.8,128,Fair,8849,16000,refurb
Samsung,Samsung Galaxy A12,16-Feb-21,5.8,32,Good,7799,74699,refurb
Samsung,Samsung Galaxy A12,16-Feb-21,5.8,64,Good,8299,13800,refurb
Samsung,Samsung Galaxy A12,16-Feb-21,5.8,128,Good,9149,16000,refurb
Samsung,Samsung Galaxy A13,25-Mar-22,4.7,64,Excellent,9799,14600,refurb
Samsung,Samsung Galaxy A13,25-Mar-22,4.7,128,Excellent,10949,18000,refurb
Samsung,Samsung Galaxy A13,25-Mar-22,4.7,64,Fair,9199,14600,refurb
Samsung,Samsung Galaxy A13,25-Mar-22,4.7,128,Fair,10399,18000,refurb
Samsung,Samsung Galaxy A13,25-Mar-22,4.7,64,Good,9499,14600,refurb
Samsung,Samsung Galaxy A13,25-Mar-22,4.7,128,Good,10499,18000,refurb
Samsung,Samsung Galaxy A14,22-May-23,3.5,64,Excellent,10099,13399,refurb
Samsung,Samsung Galaxy A14,22-May-23,3.5,128,Excellent,11199,17639,refurb
Samsung,Samsung Galaxy A14,22-May-23,3.5,64,Fair,9499,13399,refurb
Samsung,Samsung Galaxy A14,22-May-23,3.5,128,Fair,10799,17639,refurb
Samsung,Samsung Galaxy A14,22-May-23,3.5,64,Good,9799,13399,refurb
Samsung,Samsung Galaxy A14,22-May-23,3.5,128,Good,10799,17639,refurb
Samsung,Samsung Galaxy A14 5G,16-Jan-23,3.9,64,Excellent,10299,18899,refurb
Samsung,Samsung Galaxy A14 5G,16-Jan-23,3.9,128,Excellent,11899,24199,refurb
Samsung,Samsung Galaxy A14 5G,16-Jan-23,3.9,64,Fair,9599,18899,refurb
Samsung,Samsung Galaxy A14 5G,16-Jan-23,3.9,128,Fair,11099,24199,refurb
Samsung,Samsung Galaxy A14 5G,16-Jan-23,3.9,64,Good,9899,18899,refurb
Samsung,Samsung Galaxy A14 5G,16-Jan-23,3.9,128,Good,11499,24199,refurb
Samsung,Samsung Galaxy A15 5G,26-Dec-23,2.9,128,Excellent,14099,22499,refurb
Samsung,Samsung Galaxy A15 5G,26-Dec-23,2.9,256,Excellent,16199,23999,refurb
Samsung,Samsung Galaxy A15 5G,26-Dec-23,2.9,128,Fair,13099,22499,refurb
Samsung,Samsung Galaxy A15 5G,26-Dec-23,2.9,256,Fair,14999,23999,refurb
Samsung,Samsung Galaxy A15 5G,26-Dec-23,2.9,128,Good,13599,22499,refurb
Samsung,Samsung Galaxy A15 5G,26-Dec-23,2.9,256,Good,15599,23999,refurb
Samsung,Samsung Galaxy A16 5G,18-Oct-24,2.1,128,Excellent,15049,21899,refurb
Samsung,Samsung Galaxy A16 5G,18-Oct-24,2.1,256,Excellent,16499,20799,refurb
Samsung,Samsung Galaxy A16 5G,18-Oct-24,2.1,128,Fair,13999,21899,refurb
Samsung,Samsung Galaxy A16 5G,18-Oct-24,2.1,256,Fair,15299,20799,refurb
Samsung,Samsung Galaxy A16 5G,18-Oct-24,2.1,128,Good,14499,21899,refurb
Samsung,Samsung Galaxy A16 5G,18-Oct-24,2.1,256,Good,15899,20799,refurb
Samsung,Samsung Galaxy A17 5G,28-Aug-25,1.3,128,Excellent,20549,23499,refurb
Samsung,Samsung Galaxy A17 5G,28-Aug-25,1.3,256,Excellent,24399,33099,refurb
Samsung,Samsung Galaxy A17 5G,28-Aug-25,1.3,128,Fair,18599,23499,refurb
Samsung,Samsung Galaxy A17 5G,28-Aug-25,1.3,256,Fair,22599,33099,refurb
Samsung,Samsung Galaxy A17 5G,28-Aug-25,1.3,128,Good,19949,23499,refurb
Samsung,Samsung Galaxy A17 5G,28-Aug-25,1.3,256,Good,23499,33099,refurb
Samsung,Samsung Galaxy A20s,24-Sep-19,7.2,32,Excellent,8599,9000,refurb
Samsung,Samsung Galaxy A20s,24-Sep-19,7.2,64,Excellent,10699,11300,refurb
Samsung,Samsung Galaxy A20s,24-Sep-19,7.2,32,Fair,8099,9000,refurb
Samsung,Samsung Galaxy A20s,24-Sep-19,7.2,64,Fair,9999,11300,refurb
Samsung,Samsung Galaxy A20s,24-Sep-19,7.2,32,Good,8299,9000,refurb
Samsung,Samsung Galaxy A20s,24-Sep-19,7.2,64,Good,10299,11300,refurb
Samsung,Samsung Galaxy A21s,15-May-20,6.6,64,Excellent,11549,12600,refurb
Samsung,Samsung Galaxy A21s,15-May-20,6.6,128,Excellent,15499,17600,refurb
Samsung,Samsung Galaxy A21s,15-May-20,6.6,64,Fair,10749,12600,refurb
Samsung,Samsung Galaxy A21s,15-May-20,6.6,128,Fair,14499,17600,refurb
Samsung,Samsung Galaxy A21s,15-May-20,6.6,64,Good,11149,12600,refurb
Samsung,Samsung Galaxy A21s,15-May-20,6.6,128,Good,14999,17600,refurb
Samsung,Samsung Galaxy A22,28-Jun-21,5.4,128,Excellent,11999,15900,refurb
Samsung,Samsung Galaxy A22,28-Jun-21,5.4,128,Fair,11199,15900,refurb
Samsung,Samsung Galaxy A22,28-Jun-21,5.4,128,Good,11599,15900,refurb
Samsung,Samsung Galaxy A22 5G,23-Jul-21,5.4,128,Excellent,14749,22099,refurb
Samsung,Samsung Galaxy A22 5G,23-Jul-21,5.4,128,Fair,13749,22099,refurb
Samsung,Samsung Galaxy A22 5G,23-Jul-21,5.4,128,Good,14249,22099,refurb
Samsung,Samsung Galaxy A23,25-Mar-22,4.7,128,Excellent,13799,21900,refurb
Samsung,Samsung Galaxy A23,25-Mar-22,4.7,128,Fair,12799,21900,refurb
Samsung,Samsung Galaxy A23,25-Mar-22,4.7,128,Good,13299,21900,refurb
Samsung,Samsung Galaxy A23 5G,16-Jan-23,3.9,128,Excellent,15099,37699,refurb
Samsung,Samsung Galaxy A23 5G,16-Jan-23,3.9,128,Fair,14099,37699,refurb
Samsung,Samsung Galaxy A23 5G,16-Jan-23,3.9,128,Good,14599,37699,refurb
Samsung,Samsung Galaxy A25 5G,26-Dec-23,2.9,128,Excellent,17149,30699,refurb
Samsung,Samsung Galaxy A25 5G,26-Dec-23,2.9,256,Excellent,19099,33999,refurb
Samsung,Samsung Galaxy A25 5G,26-Dec-23,2.9,128,Fair,15949,30699,refurb
Samsung,Samsung Galaxy A25 5G,26-Dec-23,2.9,256,Fair,17699,33999,refurb
Samsung,Samsung Galaxy A25 5G,26-Dec-23,2.9,128,Good,16549,30699,refurb
Samsung,Samsung Galaxy A25 5G,26-Dec-23,2.9,256,Good,18399,33999,refurb
Samsung,Samsung Galaxy A26 5G,24-Mar-25,1.7,128,Excellent,19049,27999,refurb
Samsung,Samsung Galaxy A26 5G,24-Mar-25,1.7,256,Excellent,21299,27199,refurb
Samsung,Samsung Galaxy A26 5G,24-Mar-25,1.7,128,Fair,17099,27999,refurb
Samsung,Samsung Galaxy A26 5G,24-Mar-25,1.7,256,Fair,19599,27199,refurb
Samsung,Samsung Galaxy A26 5G,24-Mar-25,1.7,128,Good,18349,27999,refurb
Samsung,Samsung Galaxy A26 5G,24-Mar-25,1.7,256,Good,19999,27199,refurb
Samsung,Samsung Galaxy A27 5G,30-Jun-26,0.4,128,Excellent,28499,48299,refurb
Samsung,Samsung Galaxy A27 5G,30-Jun-26,0.4,256,Excellent,37799,49189,refurb
Samsung,Samsung Galaxy A27 5G,30-Jun-26,0.4,128,Fair,28299,48299,refurb
Samsung,Samsung Galaxy A27 5G,30-Jun-26,0.4,256,Fair,34999,49189,refurb
Samsung,Samsung Galaxy A27 5G,30-Jun-26,0.4,128,Good,27399,48299,refurb
Samsung,Samsung Galaxy A30s,22-Aug-19,7.3,64,Excellent,11099,11500,refurb
Samsung,Samsung Galaxy A30s,22-Aug-19,7.3,128,Excellent,11999,13200,refurb
Samsung,Samsung Galaxy A30s,22-Aug-19,7.3,64,Fair,10299,11500,refurb
Samsung,Samsung Galaxy A30s,22-Aug-19,7.3,128,Fair,11199,13200,refurb
Samsung,Samsung Galaxy A30s,22-Aug-19,7.3,64,Good,10699,11500,refurb
Samsung,Samsung Galaxy A30s,22-Aug-19,7.3,128,Good,11599,13200,refurb
Samsung,Samsung Galaxy A31,24-Mar-20,6.7,128,Excellent,11999,23999,refurb
Samsung,Samsung Galaxy A31,24-Mar-20,6.7,128,Fair,11199,23999,refurb
Samsung,Samsung Galaxy A31,24-Mar-20,6.7,128,Good,11599,23999,refurb
Samsung,Samsung Galaxy A32,3-Mar-21,5.8,128,Excellent,14299,20000,refurb
Samsung,Samsung Galaxy A32,3-Mar-21,5.8,128,Fair,13299,20000,refurb
Samsung,Samsung Galaxy A32,3-Mar-21,5.8,128,Good,13799,20000,refurb
Samsung,Samsung Galaxy A33 5G,29-Mar-22,4.7,128,Excellent,15499,29200,refurb
Samsung,Samsung Galaxy A33 5G,29-Mar-22,4.7,128,Fair,14399,29200,refurb
Samsung,Samsung Galaxy A33 5G,29-Mar-22,4.7,128,Good,14899,29200,refurb
Samsung,Samsung Galaxy A34 5G,16-Mar-23,3.7,128,Excellent,15099,35499,refurb
Samsung,Samsung Galaxy A34 5G,16-Mar-23,3.7,256,Excellent,17299,44999,refurb
Samsung,Samsung Galaxy A34 5G,16-Mar-23,3.7,128,Fair,14099,35499,refurb
Samsung,Samsung Galaxy A34 5G,16-Mar-23,3.7,256,Fair,16099,44999,refurb
Samsung,Samsung Galaxy A34 5G,16-Mar-23,3.7,128,Good,14599,35499,refurb
Samsung,Samsung Galaxy A34 5G,16-Mar-23,3.7,256,Good,16699,44999,refurb
Samsung,Samsung Galaxy A35 5G,11-Mar-24,2.7,128,Excellent,16049,33399,refurb
Samsung,Samsung Galaxy A35 5G,11-Mar-24,2.7,256,Excellent,18299,37299,refurb
Samsung,Samsung Galaxy A35 5G,11-Mar-24,2.7,128,Fair,15299,33399,refurb
Samsung,Samsung Galaxy A35 5G,11-Mar-24,2.7,256,Fair,16999,37299,refurb
Samsung,Samsung Galaxy A35 5G,11-Mar-24,2.7,128,Good,15499,33399,refurb
Samsung,Samsung Galaxy A35 5G,11-Mar-24,2.7,256,Good,17599,37299,refurb
Samsung,Samsung Galaxy A36 5G,2-Mar-25,1.8,128,Excellent,24999,33599,refurb
Samsung,Samsung Galaxy A36 5G,2-Mar-25,1.8,256,Excellent,27099,40699,refurb
Samsung,Samsung Galaxy A36 5G,2-Mar-25,1.8,128,Fair,23199,33599,refurb
Samsung,Samsung Galaxy A36 5G,2-Mar-25,1.8,256,Fair,26199,40699,refurb
Samsung,Samsung Galaxy A36 5G,2-Mar-25,1.8,128,Good,24099,33599,refurb
Samsung,Samsung Galaxy A36 5G,2-Mar-25,1.8,256,Good,26099,40699,refurb
Samsung,Samsung Galaxy A37 5G,25-Mar-26,0.7,128,Excellent,35099,45999,refurb
Samsung,Samsung Galaxy A37 5G,25-Mar-26,0.7,256,Excellent,42999,50399,refurb
Samsung,Samsung Galaxy A37 5G,25-Mar-26,0.7,128,Fair,32399,45999,refurb
Samsung,Samsung Galaxy A37 5G,25-Mar-26,0.7,256,Fair,39699,50399,refurb
Samsung,Samsung Galaxy A37 5G,25-Mar-26,0.7,128,Good,33699,45999,refurb
Samsung,Samsung Galaxy A37 5G,25-Mar-26,0.7,256,Good,39899,50399,refurb
Samsung,Samsung Galaxy A50,5-Feb-19,7.8,64,Excellent,11349,12999,refurb
Samsung,Samsung Galaxy A50,5-Feb-19,7.8,128,Excellent,12949,14900,refurb
Samsung,Samsung Galaxy A50,5-Feb-19,7.8,64,Fair,10549,12999,refurb
Samsung,Samsung Galaxy A50,5-Feb-19,7.8,128,Fair,12049,14900,refurb
Samsung,Samsung Galaxy A50,5-Feb-19,7.8,64,Good,10949,12999,refurb
Samsung,Samsung Galaxy A50,5-Feb-19,7.8,128,Good,12499,14900,refurb
Samsung,Samsung Galaxy A50s,11-Sep-19,7.2,64,Excellent,10799,12000,refurb
Samsung,Samsung Galaxy A50s,11-Sep-19,7.2,128,Excellent,11899,13200,refurb
Samsung,Samsung Galaxy A50s,11-Sep-19,7.2,64,Fair,9899,12000,refurb
Samsung,Samsung Galaxy A50s,11-Sep-19,7.2,128,Fair,11499,13200,refurb
Samsung,Samsung Galaxy A50s,11-Sep-19,7.2,64,Good,10299,12000,refurb
Samsung,Samsung Galaxy A50s,11-Sep-19,7.2,128,Good,11499,13200,refurb
Samsung,Samsung Galaxy A51,5-Dec-19,7.0,128,Excellent,14949,17000,refurb
Samsung,Samsung Galaxy A51,5-Dec-19,7.0,128,Fair,13949,17000,refurb
Samsung,Samsung Galaxy A51,5-Dec-19,7.0,128,Good,14449,17000,refurb
Samsung,Samsung Galaxy A52,19-Mar-21,5.7,128,Excellent,17949,26999,refurb
Samsung,Samsung Galaxy A52,19-Mar-21,5.7,128,Fair,17199,26999,refurb
Samsung,Samsung Galaxy A52,19-Mar-21,5.7,128,Good,17299,26999,refurb
Samsung,Samsung Galaxy A52s 5G,1-Sep-21,5.3,128,Excellent,14099,30599,refurb
Samsung,Samsung Galaxy A52s 5G,1-Sep-21,5.3,128,Fair,13499,30599,refurb
Samsung,Samsung Galaxy A52s 5G,1-Sep-21,5.3,128,Good,13599,30599,refurb
Samsung,Samsung Galaxy A53 5G,21-Mar-22,4.7,128,Excellent,17249,33499,refurb
Samsung,Samsung Galaxy A53 5G,21-Mar-22,4.7,256,Excellent,18899,42800,refurb
Samsung,Samsung Galaxy A53 5G,21-Mar-22,4.7,128,Fair,16049,33499,refurb
Samsung,Samsung Galaxy A53 5G,21-Mar-22,4.7,256,Fair,17599,42800,refurb
Samsung,Samsung Galaxy A53 5G,21-Mar-22,4.7,128,Good,16649,33499,refurb
Samsung,Samsung Galaxy A53 5G,21-Mar-22,4.7,256,Good,18199,42800,refurb
Samsung,Samsung Galaxy A54 5G,16-Mar-23,3.7,128,Excellent,19199,35999,refurb
Samsung,Samsung Galaxy A54 5G,16-Mar-23,3.7,256,Excellent,21499,44999,refurb
Samsung,Samsung Galaxy A54 5G,16-Mar-23,3.7,128,Fair,17849,35999,refurb
Samsung,Samsung Galaxy A54 5G,16-Mar-23,3.7,256,Fair,19699,44999,refurb
Samsung,Samsung Galaxy A54 5G,16-Mar-23,3.7,128,Good,18549,35999,refurb
Samsung,Samsung Galaxy A54 5G,16-Mar-23,3.7,256,Good,20199,44999,refurb
Samsung,Samsung Galaxy A55 5G,11-Mar-24,2.7,128,Excellent,19799,35999,refurb
Samsung,Samsung Galaxy A55 5G,11-Mar-24,2.7,256,Excellent,25249,54499,refurb
Samsung,Samsung Galaxy A55 5G,11-Mar-24,2.7,128,Fair,18599,35999,refurb
Samsung,Samsung Galaxy A55 5G,11-Mar-24,2.7,256,Fair,22699,54499,refurb
Samsung,Samsung Galaxy A55 5G,11-Mar-24,2.7,128,Good,19299,35999,refurb
Samsung,Samsung Galaxy A55 5G,11-Mar-24,2.7,256,Good,24299,54499,refurb
Samsung,Samsung Galaxy A56 5G,2-Mar-25,1.8,128,Excellent,27299,49899,refurb
Samsung,Samsung Galaxy A56 5G,2-Mar-25,1.8,256,Excellent,34299,56999,refurb
Samsung,Samsung Galaxy A56 5G,2-Mar-25,1.8,128,Fair,25299,49899,refurb
Samsung,Samsung Galaxy A56 5G,2-Mar-25,1.8,256,Fair,31399,56999,refurb
Samsung,Samsung Galaxy A56 5G,2-Mar-25,1.8,128,Good,26299,49899,refurb
Samsung,Samsung Galaxy A56 5G,2-Mar-25,1.8,256,Good,32999,56999,refurb
Samsung,Samsung Galaxy A57 5G,25-Mar-26,0.7,256,Excellent,47649,58999,refurb
Samsung,Samsung Galaxy A57 5G,25-Mar-26,0.7,256,Fair,43999,58999,refurb
Samsung,Samsung Galaxy A57 5G,25-Mar-26,0.7,256,Good,45799,58999,refurb
Samsung,Samsung Galaxy A70s,5-Sep-19,7.2,128,Excellent,13249,17600,refurb
Samsung,Samsung Galaxy A70s,5-Sep-19,7.2,128,Fair,13499,17600,refurb
Samsung,Samsung Galaxy A70s,5-Sep-19,7.2,128,Good,12799,17600,refurb
Samsung,Samsung Galaxy A71,5-Dec-19,7.0,128,Excellent,16149,21300,refurb
Samsung,Samsung Galaxy A71,5-Dec-19,7.0,128,Fair,15399,21300,refurb
Samsung,Samsung Galaxy A71,5-Dec-19,7.0,128,Good,15599,21300,refurb
Samsung,Samsung Galaxy A71 5G,8-Apr-20,6.7,128,Excellent,29399,36599,refurb
Samsung,Samsung Galaxy A71 5G,8-Apr-20,6.7,128,Fair,28199,36599,refurb
Samsung,Samsung Galaxy A71 5G,8-Apr-20,6.7,128,Good,28299,36599,refurb
Samsung,Samsung Galaxy A72,17-Mar-21,5.7,128,Excellent,19299,34900,refurb
Samsung,Samsung Galaxy A72,17-Mar-21,5.7,256,Excellent,23999,38600,refurb
Samsung,Samsung Galaxy A72,17-Mar-21,5.7,128,Fair,17899,34900,refurb
Samsung,Samsung Galaxy A72,17-Mar-21,5.7,256,Fair,22299,38600,refurb
Samsung,Samsung Galaxy A72,17-Mar-21,5.7,128,Good,18599,34900,refurb
Samsung,Samsung Galaxy A72,17-Mar-21,5.7,256,Good,23099,38600,refurb
Samsung,Samsung Galaxy A73 5G,29-Mar-22,4.7,128,Excellent,18799,43800,refurb
Samsung,Samsung Galaxy A73 5G,29-Mar-22,4.7,256,Excellent,19799,49800,refurb
Samsung,Samsung Galaxy A73 5G,29-Mar-22,4.7,128,Fair,17399,43800,refurb
Samsung,Samsung Galaxy A73 5G,29-Mar-22,4.7,256,Fair,18699,49800,refurb
Samsung,Samsung Galaxy A73 5G,29-Mar-22,4.7,128,Good,18099,43800,refurb
Samsung,Samsung Galaxy A73 5G,29-Mar-22,4.7,256,Good,19399,49800,refurb
Samsung,Samsung Galaxy F02s,5-Apr-21,5.7,32,Excellent,9699,10600,refurb
Samsung,Samsung Galaxy F02s,5-Apr-21,5.7,64,Excellent,11099,12300,refurb
Samsung,Samsung Galaxy F02s,5-Apr-21,5.7,32,Fair,9099,10600,refurb
Samsung,Samsung Galaxy F02s,5-Apr-21,5.7,64,Fair,10299,12300,refurb
Samsung,Samsung Galaxy F02s,5-Apr-21,5.7,32,Good,9399,10600,refurb
Samsung,Samsung Galaxy F02s,5-Apr-21,5.7,64,Good,10699,12300,refurb
Samsung,Samsung Galaxy F04,4-Jan-23,3.9,64,Excellent,8099,9299,refurb
Samsung,Samsung Galaxy F04,4-Jan-23,3.9,64,Fair,7699,9299,refurb
Samsung,Samsung Galaxy F04,4-Jan-23,3.9,64,Good,7899,9299,refurb
Samsung,Samsung Galaxy F05,17-Sep-24,2.2,64,Excellent,6999,7999,refurb
Samsung,Samsung Galaxy F05,17-Sep-24,2.2,64,Good,6799,7999,refurb
Samsung,Samsung Galaxy F06 5G,12-Feb-25,1.8,64,Excellent,11599,12499,refurb
Samsung,Samsung Galaxy F06 5G,12-Feb-25,1.8,128,Excellent,13449,12499,refurb
Samsung,Samsung Galaxy F06 5G,12-Feb-25,1.8,64,Fair,9099,12499,refurb
Samsung,Samsung Galaxy F06 5G,12-Feb-25,1.8,128,Fair,12549,12499,refurb
Samsung,Samsung Galaxy F06 5G,12-Feb-25,1.8,64,Good,10799,12499,refurb
Samsung,Samsung Galaxy F06 5G,12-Feb-25,1.8,128,Good,12999,12499,refurb
Samsung,Samsung Galaxy F07,30-Sep-25,1.2,64,Excellent,10199,9999,refurb
Samsung,Samsung Galaxy F07,30-Sep-25,1.2,64,Fair,9599,9999,refurb
Samsung,Samsung Galaxy F07,30-Sep-25,1.2,64,Good,9899,9999,refurb
Samsung,Samsung Galaxy F12,5-Apr-21,5.7,64,Excellent,9599,12300,refurb
Samsung,Samsung Galaxy F12,5-Apr-21,5.7,128,Excellent,10699,13000,refurb
Samsung,Samsung Galaxy F12,5-Apr-21,5.7,64,Fair,8999,12300,refurb
Samsung,Samsung Galaxy F12,5-Apr-21,5.7,128,Fair,9999,13000,refurb
Samsung,Samsung Galaxy F12,5-Apr-21,5.7,64,Good,9299,12300,refurb
Samsung,Samsung Galaxy F12,5-Apr-21,5.7,128,Good,10299,13000,refurb
Samsung,Samsung Galaxy F13,22-Jun-22,4.4,64,Excellent,10299,13900,refurb
Samsung,Samsung Galaxy F13,22-Jun-22,4.4,128,Excellent,11099,14900,refurb
Samsung,Samsung Galaxy F13,22-Jun-22,4.4,64,Fair,9599,13900,refurb
Samsung,Samsung Galaxy F13,22-Jun-22,4.4,128,Fair,10199,14900,refurb
Samsung,Samsung Galaxy F13,22-Jun-22,4.4,64,Good,9899,13900,refurb
Samsung,Samsung Galaxy F13,22-Jun-22,4.4,128,Good,10699,14900,refurb
Samsung,Samsung Galaxy F14,2-Aug-24,2.3,64,Excellent,9899,10999,refurb
Samsung,Samsung Galaxy F14,2-Aug-24,2.3,64,Fair,9299,10999,refurb
Samsung,Samsung Galaxy F14,2-Aug-24,2.3,64,Good,9599,10999,refurb
Samsung,Samsung Galaxy F14 5G,24-Mar-23,3.7,128,Excellent,11049,28799,refurb
Samsung,Samsung Galaxy F14 5G,24-Mar-23,3.7,128,Fair,10699,28799,refurb
Samsung,Samsung Galaxy F14 5G,24-Mar-23,3.7,128,Good,10649,28799,refurb
Samsung,Samsung Galaxy F15 5G,4-Mar-24,2.7,128,Excellent,12599,15999,refurb
Samsung,Samsung Galaxy F15 5G,4-Mar-24,2.7,128,Fair,11799,15999,refurb
Samsung,Samsung Galaxy F15 5G,4-Mar-24,2.7,128,Good,12199,15999,refurb
Samsung,Samsung Galaxy F16 5G,12-Mar-25,1.7,128,Excellent,12799,16699,refurb
Samsung,Samsung Galaxy F16 5G,12-Mar-25,1.7,128,Fair,11999,16699,refurb
Samsung,Samsung Galaxy F16 5G,12-Mar-25,1.7,128,Good,12399,16699,refurb
Samsung,Samsung Galaxy F17 5G,11-Sep-25,1.2,128,Excellent,15249,23399,refurb
Samsung,Samsung Galaxy F17 5G,11-Sep-25,1.2,128,Fair,12599,23399,refurb
Samsung,Samsung Galaxy F17 5G,11-Sep-25,1.2,128,Good,14699,23399,refurb
Samsung,Samsung Galaxy F22,13-Jul-21,5.4,64,Excellent,7199,14299,refurb
Samsung,Samsung Galaxy F22,13-Jul-21,5.4,128,Excellent,7699,14900,refurb
Samsung,Samsung Galaxy F22,13-Jul-21,5.4,64,Fair,6799,14299,refurb
Samsung,Samsung Galaxy F22,13-Jul-21,5.4,128,Fair,7299,14900,refurb
Samsung,Samsung Galaxy F22,13-Jul-21,5.4,64,Good,6999,14299,refurb
Samsung,Samsung Galaxy F22,13-Jul-21,5.4,128,Good,7499,14900,refurb
Samsung,Samsung Galaxy F23 5G,8-Mar-22,4.7,128,Excellent,12649,18800,refurb
Samsung,Samsung Galaxy F23 5G,8-Mar-22,4.7,128,Fair,12399,18800,refurb
Samsung,Samsung Galaxy F23 5G,8-Mar-22,4.7,128,Good,12199,18800,refurb
Samsung,Samsung Galaxy F34 5G,7-Aug-23,3.3,128,Excellent,14099,20199,refurb
Samsung,Samsung Galaxy F34 5G,7-Aug-23,3.3,128,Fair,13799,20199,refurb
Samsung,Samsung Galaxy F34 5G,7-Aug-23,3.3,128,Good,13649,20199,refurb
Samsung,Samsung Galaxy F36 5G,19-Jul-25,1.4,128,Excellent,14649,20699,refurb
Samsung,Samsung Galaxy F36 5G,19-Jul-25,1.4,256,Excellent,19799,27499,refurb
Samsung,Samsung Galaxy F36 5G,19-Jul-25,1.4,128,Fair,14099,20699,refurb
Samsung,Samsung Galaxy F36 5G,19-Jul-25,1.4,256,Fair,19399,27499,refurb
Samsung,Samsung Galaxy F36 5G,19-Jul-25,1.4,128,Good,14149,20699,refurb
Samsung,Samsung Galaxy F36 5G,19-Jul-25,1.4,256,Good,19799,27499,refurb
Samsung,Samsung Galaxy F41,8-Oct-20,6.2,64,Excellent,9899,10000,refurb
Samsung,Samsung Galaxy F41,8-Oct-20,6.2,128,Excellent,11299,12899,refurb
Samsung,Samsung Galaxy F41,8-Oct-20,6.2,64,Fair,9299,10000,refurb
Samsung,Samsung Galaxy F41,8-Oct-20,6.2,128,Fair,10599,12899,refurb
Samsung,Samsung Galaxy F41,8-Oct-20,6.2,64,Good,9599,10000,refurb
Samsung,Samsung Galaxy F41,8-Oct-20,6.2,128,Good,10899,12899,refurb
Samsung,Samsung Galaxy F42 5G,29-Sep-21,5.2,128,Excellent,14499,25800,refurb
Samsung,Samsung Galaxy F42 5G,29-Sep-21,5.2,128,Fair,14399,25800,refurb
Samsung,Samsung Galaxy F42 5G,29-Sep-21,5.2,128,Good,13999,25800,refurb
Samsung,Samsung Galaxy F54 5G,6-Jun-23,3.5,256,Excellent,16199,27199,refurb
Samsung,Samsung Galaxy F54 5G,6-Jun-23,3.5,256,Fair,14999,27199,refurb
Samsung,Samsung Galaxy F54 5G,6-Jun-23,3.5,256,Good,15599,27199,refurb
Samsung,Samsung Galaxy F55 5G,27-May-24,2.5,128,Excellent,16299,27999,refurb
Samsung,Samsung Galaxy F55 5G,27-May-24,2.5,256,Excellent,18099,36899,refurb
Samsung,Samsung Galaxy F55 5G,27-May-24,2.5,128,Fair,15099,27999,refurb
Samsung,Samsung Galaxy F55 5G,27-May-24,2.5,256,Fair,16199,36899,refurb
Samsung,Samsung Galaxy F55 5G,27-May-24,2.5,128,Good,15699,27999,refurb
Samsung,Samsung Galaxy F55 5G,27-May-24,2.5,256,Good,17449,36899,refurb
Samsung,Samsung Galaxy F56 5G,8-May-25,1.6,128,Excellent,19799,30099,refurb
Samsung,Samsung Galaxy F56 5G,8-May-25,1.6,256,Excellent,25099,33599,refurb
Samsung,Samsung Galaxy F56 5G,8-May-25,1.6,128,Fair,18799,30099,refurb
Samsung,Samsung Galaxy F56 5G,8-May-25,1.6,256,Fair,23149,33599,refurb
Samsung,Samsung Galaxy F56 5G,8-May-25,1.6,128,Good,19499,30099,refurb
Samsung,Samsung Galaxy F56 5G,8-May-25,1.6,256,Good,24199,33599,refurb
Samsung,Samsung Galaxy F62,15-Feb-21,5.8,128,Excellent,17499,20500,refurb
Samsung,Samsung Galaxy F62,15-Feb-21,5.8,128,Fair,16699,20500,refurb
Samsung,Samsung Galaxy F62,15-Feb-21,5.8,128,Good,16849,20500,refurb
Samsung,Samsung Galaxy F70 Pro 5G,3-Aug-26,0.3,128,Excellent,25799,38099,refurb
Samsung,Samsung Galaxy F70 Pro 5G,3-Aug-26,0.3,128,Good,24599,38099,refurb
Samsung,Samsung Galaxy F70e 5G,9-Feb-26,0.8,128,Excellent,14199,18999,refurb
Samsung,Samsung Galaxy F70e 5G,9-Feb-26,0.8,128,Fair,13899,18999,refurb
Samsung,Samsung Galaxy F70e 5G,9-Feb-26,0.8,128,Good,13699,18999,refurb
Samsung,Samsung Galaxy Fold,5-Feb-19,7.8,512,Excellent,49299,62099,refurb
Samsung,Samsung Galaxy Fold,5-Feb-19,7.8,512,Fair,45599,62099,refurb
Samsung,Samsung Galaxy Fold,5-Feb-19,7.8,512,Good,47399,62099,refurb
Samsung,Samsung Galaxy J2 Core 2020,23-Jun-20,6.4,16,Excellent,5899,6999,refurb
Samsung,Samsung Galaxy J2 Core 2020,23-Jun-20,6.4,16,Fair,5599,6999,refurb
Samsung,Samsung Galaxy J2 Core 2020,23-Jun-20,6.4,16,Good,5699,6999,refurb
Samsung,Samsung Galaxy M01,2-Jun-20,6.5,32,Excellent,8599,8999,refurb
Samsung,Samsung Galaxy M01,2-Jun-20,6.5,32,Fair,8099,8999,refurb
Samsung,Samsung Galaxy M01,2-Jun-20,6.5,32,Good,8299,8999,refurb
Samsung,Samsung Galaxy M01 Core,27-Jul-20,6.4,16,Excellent,6899,7099,refurb
Samsung,Samsung Galaxy M01 Core,27-Jul-20,6.4,32,Excellent,7699,7699,refurb
Samsung,Samsung Galaxy M01 Core,27-Jul-20,6.4,16,Fair,6499,7099,refurb
Samsung,Samsung Galaxy M01 Core,27-Jul-20,6.4,32,Fair,7299,7699,refurb
Samsung,Samsung Galaxy M01 Core,27-Jul-20,6.4,16,Good,6699,7099,refurb
Samsung,Samsung Galaxy M01 Core,27-Jul-20,6.4,32,Good,7499,7699,refurb
Samsung,Samsung Galaxy M01s,16-Jul-20,6.4,32,Excellent,8999,10899,refurb
Samsung,Samsung Galaxy M01s,16-Jul-20,6.4,32,Fair,8399,10899,refurb
Samsung,Samsung Galaxy M01s,16-Jul-20,6.4,32,Good,8699,10899,refurb
Samsung,Samsung Galaxy M02,2-Feb-21,5.8,32,Excellent,8249,9300,refurb
Samsung,Samsung Galaxy M02,2-Feb-21,5.8,32,Fair,7799,9300,refurb
Samsung,Samsung Galaxy M02,2-Feb-21,5.8,32,Good,8299,9300,refurb
Samsung,Samsung Galaxy M02s,7-Jan-21,5.9,32,Excellent,8699,10200,refurb
Samsung,Samsung Galaxy M02s,7-Jan-21,5.9,64,Excellent,10599,11000,refurb
Samsung,Samsung Galaxy M02s,7-Jan-21,5.9,32,Fair,8099,10200,refurb
Samsung,Samsung Galaxy M02s,7-Jan-21,5.9,64,Fair,9899,11000,refurb
Samsung,Samsung Galaxy M02s,7-Jan-21,5.9,32,Good,8399,10200,refurb
Samsung,Samsung Galaxy M02s,7-Jan-21,5.9,64,Good,10199,11000,refurb
Samsung,Samsung Galaxy M04,9-Dec-22,4.0,64,Excellent,7699,14299,refurb
Samsung,Samsung Galaxy M04,9-Dec-22,4.0,128,Excellent,9999,11199,refurb
Samsung,Samsung Galaxy M04,9-Dec-22,4.0,64,Fair,7299,14299,refurb
Samsung,Samsung Galaxy M04,9-Dec-22,4.0,128,Fair,9399,11199,refurb
Samsung,Samsung Galaxy M04,9-Dec-22,4.0,64,Good,7499,14299,refurb
Samsung,Samsung Galaxy M04,9-Dec-22,4.0,128,Good,9699,11199,refurb
Samsung,Samsung Galaxy M05,12-Sep-24,2.2,64,Excellent,8099,9299,refurb
Samsung,Samsung Galaxy M05,12-Sep-24,2.2,64,Good,7899,9299,refurb
Samsung,Samsung Galaxy M06 5G,27-Feb-25,1.8,64,Excellent,9899,11499,refurb
Samsung,Samsung Galaxy M06 5G,27-Feb-25,1.8,128,Excellent,11049,13079,refurb
Samsung,Samsung Galaxy M06 5G,27-Feb-25,1.8,64,Fair,9299,11499,refurb
Samsung,Samsung Galaxy M06 5G,27-Feb-25,1.8,128,Fair,10599,13079,refurb
Samsung,Samsung Galaxy M06 5G,27-Feb-25,1.8,64,Good,9599,11499,refurb
Samsung,Samsung Galaxy M06 5G,27-Feb-25,1.8,128,Good,10599,13079,refurb
Samsung,Samsung Galaxy M07,2-Oct-25,1.2,64,Excellent,10699,11199,refurb
Samsung,Samsung Galaxy M07,2-Oct-25,1.2,64,Fair,9899,11199,refurb
Samsung,Samsung Galaxy M07,2-Oct-25,1.2,64,Good,10199,11199,refurb
Samsung,Samsung Galaxy M10,5-Jan-19,7.9,16,Excellent,7399,8000,refurb
Samsung,Samsung Galaxy M10,5-Jan-19,7.9,32,Excellent,7899,8200,refurb
Samsung,Samsung Galaxy M10,5-Jan-19,7.9,16,Fair,6999,8000,refurb
Samsung,Samsung Galaxy M10,5-Jan-19,7.9,32,Fair,7499,8200,refurb
Samsung,Samsung Galaxy M10,5-Jan-19,7.9,16,Good,7199,8000,refurb
Samsung,Samsung Galaxy M10,5-Jan-19,7.9,32,Good,7699,8200,refurb
Samsung,Samsung Galaxy M10s,29-Sep-19,7.2,32,Excellent,9199,11099,refurb
Samsung,Samsung Galaxy M10s,29-Sep-19,7.2,32,Fair,8599,11099,refurb
Samsung,Samsung Galaxy M10s,29-Sep-19,7.2,32,Good,8899,11099,refurb
Samsung,Samsung Galaxy M11,30-Mar-20,6.7,32,Excellent,9199,9200,refurb
Samsung,Samsung Galaxy M11,30-Mar-20,6.7,64,Excellent,10899,10799,refurb
Samsung,Samsung Galaxy M11,30-Mar-20,6.7,32,Fair,8599,9200,refurb
Samsung,Samsung Galaxy M11,30-Mar-20,6.7,64,Fair,9999,10799,refurb
Samsung,Samsung Galaxy M11,30-Mar-20,6.7,32,Good,8899,9200,refurb
Samsung,Samsung Galaxy M11,30-Mar-20,6.7,64,Good,10399,10799,refurb
Samsung,Samsung Galaxy M12,17-Mar-21,5.7,64,Excellent,8899,10900,refurb
Samsung,Samsung Galaxy M12,17-Mar-21,5.7,128,Excellent,9499,13300,refurb
Samsung,Samsung Galaxy M12,17-Mar-21,5.7,64,Fair,8299,10900,refurb
Samsung,Samsung Galaxy M12,17-Mar-21,5.7,128,Fair,8899,13300,refurb
Samsung,Samsung Galaxy M12,17-Mar-21,5.7,64,Good,8599,10900,refurb
Samsung,Samsung Galaxy M12,17-Mar-21,5.7,128,Good,9199,13300,refurb
Samsung,Samsung Galaxy M13,14-Jul-22,4.4,64,Excellent,8899,12500,refurb
Samsung,Samsung Galaxy M13,14-Jul-22,4.4,128,Excellent,9499,16200,refurb
Samsung,Samsung Galaxy M13,14-Jul-22,4.4,64,Fair,8299,12500,refurb
Samsung,Samsung Galaxy M13,14-Jul-22,4.4,128,Fair,8899,16200,refurb
Samsung,Samsung Galaxy M13,14-Jul-22,4.4,64,Good,8599,12500,refurb
Samsung,Samsung Galaxy M13,14-Jul-22,4.4,128,Good,9199,16200,refurb
Samsung,Samsung Galaxy M13 5G,14-Jul-22,4.4,64,Excellent,11599,15599,refurb
Samsung,Samsung Galaxy M13 5G,14-Jul-22,4.4,128,Excellent,13199,17900,refurb
Samsung,Samsung Galaxy M13 5G,14-Jul-22,4.4,64,Fair,10799,15599,refurb
Samsung,Samsung Galaxy M13 5G,14-Jul-22,4.4,128,Fair,12299,17900,refurb
Samsung,Samsung Galaxy M13 5G,14-Jul-22,4.4,64,Good,11199,15599,refurb
Samsung,Samsung Galaxy M13 5G,14-Jul-22,4.4,128,Good,12699,17900,refurb
Samsung,Samsung Galaxy M14 4G,6-Mar-24,2.7,64,Excellent,8499,11399,refurb
Samsung,Samsung Galaxy M14 4G,6-Mar-24,2.7,128,Excellent,9099,14899,refurb
Samsung,Samsung Galaxy M14 4G,6-Mar-24,2.7,64,Fair,7899,11399,refurb
Samsung,Samsung Galaxy M14 4G,6-Mar-24,2.7,128,Fair,8499,14899,refurb
Samsung,Samsung Galaxy M14 4G,6-Mar-24,2.7,64,Good,8199,11399,refurb
Samsung,Samsung Galaxy M14 4G,6-Mar-24,2.7,128,Good,8799,14899,refurb
Samsung,Samsung Galaxy M14 5G,17-Apr-23,3.6,128,Excellent,11299,15599,refurb
Samsung,Samsung Galaxy M14 5G,17-Apr-23,3.6,128,Fair,10499,15599,refurb
Samsung,Samsung Galaxy M14 5G,17-Apr-23,3.6,128,Good,10899,15599,refurb
Samsung,Samsung Galaxy M15 5G,8-Apr-24,2.7,128,Excellent,13599,17599,refurb
Samsung,Samsung Galaxy M15 5G,8-Apr-24,2.7,128,Fair,12699,17599,refurb
Samsung,Samsung Galaxy M15 5G,8-Apr-24,2.7,128,Good,13099,17599,refurb
Samsung,Samsung Galaxy M16 5G,27-Feb-25,1.8,128,Excellent,11999,15399,refurb
Samsung,Samsung Galaxy M16 5G,27-Feb-25,1.8,128,Fair,11199,15399,refurb
Samsung,Samsung Galaxy M16 5G,27-Feb-25,1.8,128,Good,11599,15399,refurb
Samsung,Samsung Galaxy M17 5G,10-Oct-25,1.1,128,Excellent,15199,20999,refurb
Samsung,Samsung Galaxy M17 5G,10-Oct-25,1.1,128,Fair,14199,20999,refurb
Samsung,Samsung Galaxy M17 5G,10-Oct-25,1.1,128,Good,14699,20999,refurb
Samsung,Samsung Galaxy M17e 5G,17-Mar-26,0.7,128,Excellent,14699,14799,refurb
Samsung,Samsung Galaxy M17e 5G,17-Mar-26,0.7,128,Fair,14999,14799,refurb
Samsung,Samsung Galaxy M17e 5G,17-Mar-26,0.7,128,Good,14199,14799,refurb
Samsung,Samsung Galaxy M20,5-Jan-19,7.9,32,Excellent,8499,10399,refurb
Samsung,Samsung Galaxy M20,5-Jan-19,7.9,64,Excellent,11999,15399,refurb
Samsung,Samsung Galaxy M20,5-Jan-19,7.9,32,Fair,7999,10399,refurb
Samsung,Samsung Galaxy M20,5-Jan-19,7.9,64,Fair,11199,15399,refurb
Samsung,Samsung Galaxy M20,5-Jan-19,7.9,32,Good,8199,10399,refurb
Samsung,Samsung Galaxy M20,5-Jan-19,7.9,64,Good,11599,15399,refurb
Samsung,Samsung Galaxy M21,18-Mar-20,6.7,128,Excellent,9799,11699,refurb
Samsung,Samsung Galaxy M21,18-Mar-20,6.7,128,Fair,9199,11699,refurb
Samsung,Samsung Galaxy M21,18-Mar-20,6.7,128,Good,9499,11699,refurb
Samsung,Samsung Galaxy M21 2021 Edition,26-Jul-21,5.4,64,Excellent,10699,12600,refurb
Samsung,Samsung Galaxy M21 2021 Edition,26-Jul-21,5.4,128,Excellent,11999,15900,refurb
Samsung,Samsung Galaxy M21 2021 Edition,26-Jul-21,5.4,64,Fair,9999,12600,refurb
Samsung,Samsung Galaxy M21 2021 Edition,26-Jul-21,5.4,128,Fair,11199,15900,refurb
Samsung,Samsung Galaxy M21 2021 Edition,26-Jul-21,5.4,64,Good,10299,12600,refurb
Samsung,Samsung Galaxy M21 2021 Edition,26-Jul-21,5.4,128,Good,11599,15900,refurb
Samsung,Samsung Galaxy M30,5-Feb-19,7.8,32,Excellent,8799,9600,refurb
Samsung,Samsung Galaxy M30,5-Feb-19,7.8,64,Excellent,9399,9600,refurb
Samsung,Samsung Galaxy M30,5-Feb-19,7.8,128,Excellent,10399,12300,refurb
Samsung,Samsung Galaxy M30,5-Feb-19,7.8,32,Fair,8199,9600,refurb
Samsung,Samsung Galaxy M30,5-Feb-19,7.8,64,Fair,8799,9600,refurb
Samsung,Samsung Galaxy M30,5-Feb-19,7.8,128,Fair,9799,12300,refurb
Samsung,Samsung Galaxy M30,5-Feb-19,7.8,32,Good,8499,9600,refurb
Samsung,Samsung Galaxy M30,5-Feb-19,7.8,64,Good,9099,9600,refurb
Samsung,Samsung Galaxy M30,5-Feb-19,7.8,128,Good,10099,12300,refurb
Samsung,Samsung Galaxy M30s,5-Sep-19,7.2,64,Excellent,9699,11099,refurb
Samsung,Samsung Galaxy M30s,5-Sep-19,7.2,128,Excellent,10899,12799,refurb
Samsung,Samsung Galaxy M30s,5-Sep-19,7.2,64,Fair,9099,11099,refurb
Samsung,Samsung Galaxy M30s,5-Sep-19,7.2,128,Fair,10049,12799,refurb
Samsung,Samsung Galaxy M30s,5-Sep-19,7.2,64,Good,9399,11099,refurb
Samsung,Samsung Galaxy M30s,5-Sep-19,7.2,128,Good,10449,12799,refurb
Samsung,Samsung Galaxy M31,25-Feb-20,6.8,64,Excellent,9199,9600,refurb
Samsung,Samsung Galaxy M31,25-Feb-20,6.8,128,Excellent,10799,11800,refurb
Samsung,Samsung Galaxy M31,25-Feb-20,6.8,64,Fair,8599,9600,refurb
Samsung,Samsung Galaxy M31,25-Feb-20,6.8,128,Fair,10699,11800,refurb
Samsung,Samsung Galaxy M31,25-Feb-20,6.8,64,Good,8899,9600,refurb
Samsung,Samsung Galaxy M31,25-Feb-20,6.8,128,Good,10449,11800,refurb
Samsung,Samsung Galaxy M31s,30-Jul-20,6.3,128,Excellent,11949,15099,refurb
Samsung,Samsung Galaxy M31s,30-Jul-20,6.3,128,Fair,11149,15099,refurb
Samsung,Samsung Galaxy M31s,30-Jul-20,6.3,128,Good,11549,15099,refurb
Samsung,Samsung Galaxy M32,28-Jun-21,5.4,64,Excellent,8599,16299,refurb
Samsung,Samsung Galaxy M32,28-Jun-21,5.4,128,Excellent,9499,18199,refurb
Samsung,Samsung Galaxy M32,28-Jun-21,5.4,64,Fair,7999,16299,refurb
Samsung,Samsung Galaxy M32,28-Jun-21,5.4,128,Fair,8899,18199,refurb
Samsung,Samsung Galaxy M32,28-Jun-21,5.4,64,Good,8299,16299,refurb
Samsung,Samsung Galaxy M32,28-Jun-21,5.4,128,Good,9199,18199,refurb
Samsung,Samsung Galaxy M32 5G,2-Sep-21,5.3,128,Excellent,16749,22600,refurb
Samsung,Samsung Galaxy M32 5G,2-Sep-21,5.3,128,Fair,15599,22600,refurb
Samsung,Samsung Galaxy M32 5G,2-Sep-21,5.3,128,Good,16149,22600,refurb
Samsung,Samsung Galaxy M32 Prime Edition,17-Oct-22,4.1,64,Excellent,11999,12199,refurb
Samsung,Samsung Galaxy M32 Prime Edition,17-Oct-22,4.1,128,Excellent,13899,16799,refurb
Samsung,Samsung Galaxy M32 Prime Edition,17-Oct-22,4.1,64,Fair,11199,12199,refurb
Samsung,Samsung Galaxy M32 Prime Edition,17-Oct-22,4.1,128,Fair,12999,16799,refurb
Samsung,Samsung Galaxy M32 Prime Edition,17-Oct-22,4.1,64,Good,11599,12199,refurb
Samsung,Samsung Galaxy M32 Prime Edition,17-Oct-22,4.1,128,Good,13399,16799,refurb
Samsung,Samsung Galaxy M33 5G,2-Apr-22,4.7,128,Excellent,14199,23200,refurb
Samsung,Samsung Galaxy M33 5G,2-Apr-22,4.7,128,Fair,13199,23200,refurb
Samsung,Samsung Galaxy M33 5G,2-Apr-22,4.7,128,Good,13699,23200,refurb
Samsung,Samsung Galaxy M34 5G,7-Jul-23,3.4,128,Excellent,13499,20899,refurb
Samsung,Samsung Galaxy M34 5G,7-Jul-23,3.4,256,Excellent,14799,16699,refurb
Samsung,Samsung Galaxy M34 5G,7-Jul-23,3.4,128,Fair,12899,20899,refurb
Samsung,Samsung Galaxy M34 5G,7-Jul-23,3.4,256,Fair,13799,16699,refurb
Samsung,Samsung Galaxy M34 5G,7-Jul-23,3.4,128,Good,12999,20899,refurb
Samsung,Samsung Galaxy M34 5G,7-Jul-23,3.4,256,Good,14299,16699,refurb
Samsung,Samsung Galaxy M35 5G,17-Jul-24,2.4,128,Excellent,16349,26899,refurb
Samsung,Samsung Galaxy M35 5G,17-Jul-24,2.4,256,Excellent,18099,30799,refurb
Samsung,Samsung Galaxy M35 5G,17-Jul-24,2.4,128,Fair,15699,26899,refurb
Samsung,Samsung Galaxy M35 5G,17-Jul-24,2.4,256,Fair,16799,30799,refurb
Samsung,Samsung Galaxy M35 5G,17-Jul-24,2.4,128,Good,15749,26899,refurb
Samsung,Samsung Galaxy M35 5G,17-Jul-24,2.4,256,Good,17399,30799,refurb
Samsung,Samsung Galaxy M36 5G,27-Jun-25,1.4,128,Excellent,18999,26999,refurb
Samsung,Samsung Galaxy M36 5G,27-Jun-25,1.4,256,Excellent,19799,29999,refurb
Samsung,Samsung Galaxy M36 5G,27-Jun-25,1.4,128,Fair,17699,26999,refurb
Samsung,Samsung Galaxy M36 5G,27-Jun-25,1.4,256,Fair,19399,29999,refurb
Samsung,Samsung Galaxy M36 5G,27-Jun-25,1.4,128,Good,18299,26999,refurb
Samsung,Samsung Galaxy M36 5G,27-Jun-25,1.4,256,Good,19799,29999,refurb
Samsung,Samsung Galaxy M40,5-Jun-19,7.5,64,Excellent,10199,12299,refurb
Samsung,Samsung Galaxy M40,5-Jun-19,7.5,128,Excellent,11999,18999,refurb
Samsung,Samsung Galaxy M40,5-Jun-19,7.5,64,Fair,9599,12299,refurb
Samsung,Samsung Galaxy M40,5-Jun-19,7.5,128,Fair,11199,18999,refurb
Samsung,Samsung Galaxy M40,5-Jun-19,7.5,64,Good,9899,12299,refurb
Samsung,Samsung Galaxy M40,5-Jun-19,7.5,128,Good,11599,18999,refurb
Samsung,Samsung Galaxy M42 5G,1-May-21,5.6,128,Excellent,17099,22200,refurb
Samsung,Samsung Galaxy M42 5G,1-May-21,5.6,128,Fair,17799,22200,refurb
Samsung,Samsung Galaxy M42 5G,1-May-21,5.6,128,Good,16499,22200,refurb
Samsung,Samsung Galaxy M47 5G,29-Jun-26,0.4,128,Excellent,24349,49999,refurb
Samsung,Samsung Galaxy M47 5G,29-Jun-26,0.4,256,Excellent,27199,41999,refurb
Samsung,Samsung Galaxy M47 5G,29-Jun-26,0.4,128,Fair,20899,49999,refurb
Samsung,Samsung Galaxy M47 5G,29-Jun-26,0.4,128,Good,24999,49999,refurb
Samsung,Samsung Galaxy M51,31-Aug-20,6.3,128,Excellent,14099,18300,refurb
Samsung,Samsung Galaxy M51,31-Aug-20,6.3,128,Fair,13499,18300,refurb
Samsung,Samsung Galaxy M51,31-Aug-20,6.3,128,Good,13599,18300,refurb
Samsung,Samsung Galaxy M52 5G,28-Sep-21,5.2,128,Excellent,15249,24500,refurb
Samsung,Samsung Galaxy M52 5G,28-Sep-21,5.2,128,Fair,14599,24500,refurb
Samsung,Samsung Galaxy M52 5G,28-Sep-21,5.2,128,Good,14749,24500,refurb
Samsung,Samsung Galaxy M53 5G,22-Apr-22,4.6,128,Excellent,15999,31800,refurb
Samsung,Samsung Galaxy M53 5G,22-Apr-22,4.6,128,Fair,14899,31800,refurb
Samsung,Samsung Galaxy M53 5G,22-Apr-22,4.6,128,Good,15399,31800,refurb
Samsung,Samsung Galaxy M55 5G,8-Apr-24,2.7,128,Excellent,17299,26999,refurb
Samsung,Samsung Galaxy M55 5G,8-Apr-24,2.7,256,Excellent,18999,32999,refurb
Samsung,Samsung Galaxy M55 5G,8-Apr-24,2.7,128,Fair,16099,26999,refurb
Samsung,Samsung Galaxy M55 5G,8-Apr-24,2.7,256,Fair,17099,32999,refurb
Samsung,Samsung Galaxy M55 5G,8-Apr-24,2.7,128,Good,16699,26999,refurb
Samsung,Samsung Galaxy M55 5G,8-Apr-24,2.7,256,Good,18299,32999,refurb
Samsung,Samsung Galaxy M55s 5G,23-Sep-24,2.2,128,Excellent,18599,28299,refurb
Samsung,Samsung Galaxy M55s 5G,23-Sep-24,2.2,256,Excellent,19799,34299,refurb
Samsung,Samsung Galaxy M55s 5G,23-Sep-24,2.2,128,Fair,17199,28299,refurb
Samsung,Samsung Galaxy M55s 5G,23-Sep-24,2.2,256,Fair,18349,34299,refurb
Samsung,Samsung Galaxy M55s 5G,23-Sep-24,2.2,128,Good,17899,28299,refurb
Samsung,Samsung Galaxy M55s 5G,23-Sep-24,2.2,256,Good,19199,34299,refurb
Samsung,Samsung Galaxy M56 5G,17-Apr-25,1.6,128,Excellent,19799,26699,refurb
Samsung,Samsung Galaxy M56 5G,17-Apr-25,1.6,256,Excellent,22299,28999,refurb
Samsung,Samsung Galaxy M56 5G,17-Apr-25,1.6,128,Fair,18799,26699,refurb
Samsung,Samsung Galaxy M56 5G,17-Apr-25,1.6,256,Fair,19799,28999,refurb
Samsung,Samsung Galaxy M56 5G,17-Apr-25,1.6,128,Good,19499,26699,refurb
Samsung,Samsung Galaxy M56 5G,17-Apr-25,1.6,256,Good,21499,28999,refurb
Samsung,Samsung Galaxy Note 10,5-Aug-19,7.3,256,Excellent,30999,39499,refurb
Samsung,Samsung Galaxy Note 10,5-Aug-19,7.3,256,Fair,28599,39499,refurb
Samsung,Samsung Galaxy Note 10,5-Aug-19,7.3,256,Good,29699,39499,refurb
Samsung,Samsung Galaxy Note 10 Lite,3-Jan-20,6.9,128,Excellent,19799,22500,refurb
Samsung,Samsung Galaxy Note 10 Lite,3-Jan-20,6.9,128,Fair,18799,22500,refurb
Samsung,Samsung Galaxy Note 10 Lite,3-Jan-20,6.9,128,Good,19549,22500,refurb
Samsung,Samsung Galaxy Note 10 Plus,7-Aug-19,7.3,256,Excellent,27799,41800,refurb
Samsung,Samsung Galaxy Note 10 Plus,7-Aug-19,7.3,512,Excellent,31599,49300,refurb
Samsung,Samsung Galaxy Note 10 Plus,7-Aug-19,7.3,256,Fair,25799,41800,refurb
Samsung,Samsung Galaxy Note 10 Plus,7-Aug-19,7.3,512,Fair,29199,49300,refurb
Samsung,Samsung Galaxy Note 10 Plus,7-Aug-19,7.3,256,Good,26799,41800,refurb
Samsung,Samsung Galaxy Note 10 Plus,7-Aug-19,7.3,512,Good,30299,49300,refurb
Samsung,Samsung Galaxy Note 10 Plus 5G,5-Aug-19,7.3,512,Excellent,38299,46099,refurb
Samsung,Samsung Galaxy Note 10 Plus 5G,5-Aug-19,7.3,512,Fair,35499,46099,refurb
Samsung,Samsung Galaxy Note 10 Plus 5G,5-Aug-19,7.3,512,Good,36899,46099,refurb
Samsung,Samsung Galaxy Note 20,5-Aug-20,6.3,256,Excellent,30599,86000,refurb
Samsung,Samsung Galaxy Note 20,5-Aug-20,6.3,256,Fair,28299,86000,refurb
Samsung,Samsung Galaxy Note 20,5-Aug-20,6.3,256,Good,29399,86000,refurb
Samsung,Samsung Galaxy Note 20 Ultra 5G,5-Aug-20,6.3,128,Excellent,35299,68799,refurb
Samsung,Samsung Galaxy Note 20 Ultra 5G,5-Aug-20,6.3,256,Excellent,37899,104999,refurb
Samsung,Samsung Galaxy Note 20 Ultra 5G,5-Aug-20,6.3,128,Fair,32699,68799,refurb
Samsung,Samsung Galaxy Note 20 Ultra 5G,5-Aug-20,6.3,256,Fair,35099,104999,refurb
Samsung,Samsung Galaxy Note 20 Ultra 5G,5-Aug-20,6.3,128,Good,33999,68799,refurb
Samsung,Samsung Galaxy Note 20 Ultra 5G,5-Aug-20,6.3,256,Good,36499,104999,refurb
Samsung,Samsung Galaxy S10,5-Feb-19,7.8,128,Excellent,19799,27800,refurb
Samsung,Samsung Galaxy S10,5-Feb-19,7.8,512,Excellent,29399,39000,refurb
Samsung,Samsung Galaxy S10,5-Feb-19,7.8,128,Fair,19399,27800,refurb
Samsung,Samsung Galaxy S10,5-Feb-19,7.8,512,Fair,27299,39000,refurb
Samsung,Samsung Galaxy S10,5-Feb-19,7.8,128,Good,19799,27800,refurb
Samsung,Samsung Galaxy S10,5-Feb-19,7.8,512,Good,28299,39000,refurb
Samsung,Samsung Galaxy S10 Lite,3-Jan-20,6.9,128,Excellent,18899,22800,refurb
Samsung,Samsung Galaxy S10 Lite,3-Jan-20,6.9,512,Excellent,19799,31500,refurb
Samsung,Samsung Galaxy S10 Lite,3-Jan-20,6.9,128,Fair,17499,22800,refurb
Samsung,Samsung Galaxy S10 Lite,3-Jan-20,6.9,512,Fair,19399,31500,refurb
Samsung,Samsung Galaxy S10 Lite,3-Jan-20,6.9,128,Good,18199,22800,refurb
Samsung,Samsung Galaxy S10 Lite,3-Jan-20,6.9,512,Good,19799,31500,refurb
Samsung,Samsung Galaxy S10 Plus,20-Feb-19,7.8,128,Excellent,19799,31200,refurb
Samsung,Samsung Galaxy S10 Plus,20-Feb-19,7.8,512,Excellent,31199,38600,refurb
Samsung,Samsung Galaxy S10 Plus,20-Feb-19,7.8,1024,Excellent,36999,46800,refurb
Samsung,Samsung Galaxy S10 Plus,20-Feb-19,7.8,128,Fair,19399,31200,refurb
Samsung,Samsung Galaxy S10 Plus,20-Feb-19,7.8,512,Fair,28799,38600,refurb
Samsung,Samsung Galaxy S10 Plus,20-Feb-19,7.8,1024,Fair,34299,46800,refurb
Samsung,Samsung Galaxy S10 Plus,20-Feb-19,7.8,128,Good,19799,31200,refurb
Samsung,Samsung Galaxy S10 Plus,20-Feb-19,7.8,512,Good,29899,38600,refurb
Samsung,Samsung Galaxy S10 Plus,20-Feb-19,7.8,1024,Good,35599,46800,refurb
Samsung,Samsung Galaxy S20,11-Feb-20,6.8,128,Excellent,24699,74000,refurb
Samsung,Samsung Galaxy S20,11-Feb-20,6.8,128,Fair,22899,74000,refurb
Samsung,Samsung Galaxy S20,11-Feb-20,6.8,128,Good,23799,74000,refurb
Samsung,Samsung Galaxy S20 5G,11-Feb-20,6.8,128,Excellent,30549,37999,refurb
Samsung,Samsung Galaxy S20 5G,11-Feb-20,6.8,128,Fair,27299,37999,refurb
Samsung,Samsung Galaxy S20 5G,11-Feb-20,6.8,128,Good,29349,37999,refurb
Samsung,Samsung Galaxy S20 FE,23-Sep-20,6.2,128,Excellent,16949,33200,refurb
Samsung,Samsung Galaxy S20 FE,23-Sep-20,6.2,256,Excellent,18699,43200,refurb
Samsung,Samsung Galaxy S20 FE,23-Sep-20,6.2,128,Fair,16399,33200,refurb
Samsung,Samsung Galaxy S20 FE,23-Sep-20,6.2,256,Fair,17399,43200,refurb
Samsung,Samsung Galaxy S20 FE,23-Sep-20,6.2,128,Good,16349,33200,refurb
Samsung,Samsung Galaxy S20 FE,23-Sep-20,6.2,256,Good,17999,43200,refurb
Samsung,Samsung Galaxy S20 FE 5G,31-Mar-21,5.7,128,Excellent,18099,74999,refurb
Samsung,Samsung Galaxy S20 FE 5G,31-Mar-21,5.7,128,Fair,16799,74999,refurb
Samsung,Samsung Galaxy S20 FE 5G,31-Mar-21,5.7,128,Good,17399,74999,refurb
Samsung,Samsung Galaxy S20 Plus,11-Feb-20,6.8,128,Excellent,24299,83000,refurb
Samsung,Samsung Galaxy S20 Plus,11-Feb-20,6.8,128,Fair,22499,83000,refurb
Samsung,Samsung Galaxy S20 Plus,11-Feb-20,6.8,128,Good,23399,83000,refurb
Samsung,Samsung Galaxy S20 Ultra,11-Feb-20,6.8,128,Excellent,38799,69800,refurb
Samsung,Samsung Galaxy S20 Ultra,11-Feb-20,6.8,128,Fair,35899,69800,refurb
Samsung,Samsung Galaxy S20 Ultra,11-Feb-20,6.8,128,Good,37299,69800,refurb
Samsung,Samsung Galaxy S20 Ultra 5G,11-Feb-20,6.8,128,Excellent,38699,69800,refurb
Samsung,Samsung Galaxy S20 Ultra 5G,11-Feb-20,6.8,128,Fair,35799,69800,refurb
Samsung,Samsung Galaxy S20 Ultra 5G,11-Feb-20,6.8,128,Good,37199,69800,refurb
Samsung,Samsung Galaxy S21 5G,14-Jan-21,5.9,128,Excellent,25099,46800,refurb
Samsung,Samsung Galaxy S21 5G,14-Jan-21,5.9,256,Excellent,26799,56500,refurb
Samsung,Samsung Galaxy S21 5G,14-Jan-21,5.9,128,Fair,23299,46800,refurb
Samsung,Samsung Galaxy S21 5G,14-Jan-21,5.9,256,Fair,24899,56500,refurb
Samsung,Samsung Galaxy S21 5G,14-Jan-21,5.9,128,Good,24199,46800,refurb
Samsung,Samsung Galaxy S21 5G,14-Jan-21,5.9,256,Good,25799,56500,refurb
Samsung,Samsung Galaxy S21 FE 5G,10-Jan-22,4.9,128,Excellent,19799,38699,refurb
Samsung,Samsung Galaxy S21 FE 5G,10-Jan-22,4.9,256,Excellent,24299,46800,refurb
Samsung,Samsung Galaxy S21 FE 5G,10-Jan-22,4.9,128,Fair,18699,38699,refurb
Samsung,Samsung Galaxy S21 FE 5G,10-Jan-22,4.9,256,Fair,22499,46800,refurb
Samsung,Samsung Galaxy S21 FE 5G,10-Jan-22,4.9,128,Good,19599,38699,refurb
Samsung,Samsung Galaxy S21 FE 5G,10-Jan-22,4.9,256,Good,23399,46800,refurb
Samsung,Samsung Galaxy S21 Plus 5G,14-Jan-21,5.9,128,Excellent,25999,55800,refurb
Samsung,Samsung Galaxy S21 Plus 5G,14-Jan-21,5.9,256,Excellent,27699,61000,refurb
Samsung,Samsung Galaxy S21 Plus 5G,14-Jan-21,5.9,128,Fair,24099,55800,refurb
Samsung,Samsung Galaxy S21 Plus 5G,14-Jan-21,5.9,256,Fair,25699,61000,refurb
Samsung,Samsung Galaxy S21 Plus 5G,14-Jan-21,5.9,128,Good,24999,55800,refurb
Samsung,Samsung Galaxy S21 Plus 5G,14-Jan-21,5.9,256,Good,26699,61000,refurb
Samsung,Samsung Galaxy S21 Ultra 5G,14-Jan-21,5.9,128,Excellent,37299,62599,refurb
Samsung,Samsung Galaxy S21 Ultra 5G,14-Jan-21,5.9,256,Excellent,39699,73600,refurb
Samsung,Samsung Galaxy S21 Ultra 5G,14-Jan-21,5.9,512,Excellent,43299,95800,refurb
Samsung,Samsung Galaxy S21 Ultra 5G,14-Jan-21,5.9,128,Fair,34499,62599,refurb
Samsung,Samsung Galaxy S21 Ultra 5G,14-Jan-21,5.9,256,Fair,36999,73600,refurb
Samsung,Samsung Galaxy S21 Ultra 5G,14-Jan-21,5.9,512,Fair,39699,95800,refurb
Samsung,Samsung Galaxy S21 Ultra 5G,14-Jan-21,5.9,128,Good,35899,62599,refurb
Samsung,Samsung Galaxy S21 Ultra 5G,14-Jan-21,5.9,256,Good,38499,73600,refurb
Samsung,Samsung Galaxy S21 Ultra 5G,14-Jan-21,5.9,512,Good,41599,95800,refurb
Samsung,Samsung Galaxy S22 5G,17-Feb-22,4.8,128,Excellent,27499,60300,refurb
Samsung,Samsung Galaxy S22 5G,17-Feb-22,4.8,256,Excellent,29299,67600,refurb
Samsung,Samsung Galaxy S22 5G,17-Feb-22,4.8,128,Fair,25499,60300,refurb
Samsung,Samsung Galaxy S22 5G,17-Feb-22,4.8,256,Fair,27099,67600,refurb
Samsung,Samsung Galaxy S22 5G,17-Feb-22,4.8,128,Good,26499,60300,refurb
Samsung,Samsung Galaxy S22 5G,17-Feb-22,4.8,256,Good,28199,67600,refurb
Samsung,Samsung Galaxy S22 Plus 5G,17-Feb-22,4.8,128,Excellent,30499,80000,refurb
Samsung,Samsung Galaxy S22 Plus 5G,17-Feb-22,4.8,256,Excellent,32699,91900,refurb
Samsung,Samsung Galaxy S22 Plus 5G,17-Feb-22,4.8,128,Fair,28299,80000,refurb
Samsung,Samsung Galaxy S22 Plus 5G,17-Feb-22,4.8,256,Fair,30199,91900,refurb
Samsung,Samsung Galaxy S22 Plus 5G,17-Feb-22,4.8,128,Good,29399,80000,refurb
Samsung,Samsung Galaxy S22 Plus 5G,17-Feb-22,4.8,256,Good,31499,91900,refurb
Samsung,Samsung Galaxy S22 Ultra 5G,17-Feb-22,4.8,128,Excellent,46499,60999,refurb
Samsung,Samsung Galaxy S22 Ultra 5G,17-Feb-22,4.8,256,Excellent,47899,111000,refurb
Samsung,Samsung Galaxy S22 Ultra 5G,17-Feb-22,4.8,512,Excellent,50799,123900,refurb
Samsung,Samsung Galaxy S22 Ultra 5G,17-Feb-22,4.8,1024,Excellent,55399,152000,refurb
Samsung,Samsung Galaxy S22 Ultra 5G,17-Feb-22,4.8,128,Fair,42999,60999,refurb
Samsung,Samsung Galaxy S22 Ultra 5G,17-Feb-22,4.8,256,Fair,44299,111000,refurb
Samsung,Samsung Galaxy S22 Ultra 5G,17-Feb-22,4.8,512,Fair,46899,123900,refurb
Samsung,Samsung Galaxy S22 Ultra 5G,17-Feb-22,4.8,1024,Fair,51199,152000,refurb
Samsung,Samsung Galaxy S22 Ultra 5G,17-Feb-22,4.8,128,Good,44699,60999,refurb
Samsung,Samsung Galaxy S22 Ultra 5G,17-Feb-22,4.8,256,Good,46099,111000,refurb
Samsung,Samsung Galaxy S22 Ultra 5G,17-Feb-22,4.8,512,Good,48799,123900,refurb
Samsung,Samsung Galaxy S22 Ultra 5G,17-Feb-22,4.8,1024,Good,53299,152000,refurb
Samsung,Samsung Galaxy S23 5G,1-Feb-23,3.8,128,Excellent,34999,64999,refurb
Samsung,Samsung Galaxy S23 5G,1-Feb-23,3.8,256,Excellent,36999,79999,refurb
Samsung,Samsung Galaxy S23 5G,1-Feb-23,3.8,128,Fair,32399,64999,refurb
Samsung,Samsung Galaxy S23 5G,1-Feb-23,3.8,256,Fair,34299,79999,refurb
Samsung,Samsung Galaxy S23 5G,1-Feb-23,3.8,128,Good,33699,64999,refurb
Samsung,Samsung Galaxy S23 5G,1-Feb-23,3.8,256,Good,35599,79999,refurb
Samsung,Samsung Galaxy S23 FE 5G,4-Oct-23,3.2,128,Excellent,27099,55799,refurb
Samsung,Samsung Galaxy S23 FE 5G,4-Oct-23,3.2,256,Excellent,30099,78699,refurb
Samsung,Samsung Galaxy S23 FE 5G,4-Oct-23,3.2,128,Fair,25099,55799,refurb
Samsung,Samsung Galaxy S23 FE 5G,4-Oct-23,3.2,256,Fair,27899,78699,refurb
Samsung,Samsung Galaxy S23 FE 5G,4-Oct-23,3.2,128,Good,26099,55799,refurb
Samsung,Samsung Galaxy S23 FE 5G,4-Oct-23,3.2,256,Good,28999,78699,refurb
Samsung,Samsung Galaxy S23 Plus 5G,1-Feb-23,3.8,256,Excellent,37599,92699,refurb
Samsung,Samsung Galaxy S23 Plus 5G,1-Feb-23,3.8,512,Excellent,39799,106399,refurb
Samsung,Samsung Galaxy S23 Plus 5G,1-Feb-23,3.8,256,Fair,34799,92699,refurb
Samsung,Samsung Galaxy S23 Plus 5G,1-Feb-23,3.8,512,Fair,37899,106399,refurb
Samsung,Samsung Galaxy S23 Plus 5G,1-Feb-23,3.8,256,Good,36199,92699,refurb
Samsung,Samsung Galaxy S23 Plus 5G,1-Feb-23,3.8,512,Good,39399,106399,refurb
Samsung,Samsung Galaxy S23 Ultra 5G,1-Feb-23,3.8,256,Excellent,55499,133699,refurb
Samsung,Samsung Galaxy S23 Ultra 5G,1-Feb-23,3.8,512,Excellent,60799,154999,refurb
Samsung,Samsung Galaxy S23 Ultra 5G,1-Feb-23,3.8,1024,Excellent,68799,154999,refurb
Samsung,Samsung Galaxy S23 Ultra 5G,1-Feb-23,3.8,256,Fair,52899,133699,refurb
Samsung,Samsung Galaxy S23 Ultra 5G,1-Feb-23,3.8,512,Fair,56199,154999,refurb
Samsung,Samsung Galaxy S23 Ultra 5G,1-Feb-23,3.8,1024,Fair,63499,154999,refurb
Samsung,Samsung Galaxy S23 Ultra 5G,1-Feb-23,3.8,256,Good,53349,133699,refurb
Samsung,Samsung Galaxy S23 Ultra 5G,1-Feb-23,3.8,512,Good,58499,154999,refurb
Samsung,Samsung Galaxy S23 Ultra 5G,1-Feb-23,3.8,1024,Good,66099,154999,refurb
Samsung,Samsung Galaxy S24 5G,17-Jan-24,2.9,128,Excellent,35699,74999,refurb
Samsung,Samsung Galaxy S24 5G,17-Jan-24,2.9,256,Excellent,37999,79999,refurb
Samsung,Samsung Galaxy S24 5G,17-Jan-24,2.9,512,Excellent,39699,89999,refurb
Samsung,Samsung Galaxy S24 5G,17-Jan-24,2.9,128,Fair,32999,74999,refurb
Samsung,Samsung Galaxy S24 5G,17-Jan-24,2.9,256,Fair,35199,79999,refurb
Samsung,Samsung Galaxy S24 5G,17-Jan-24,2.9,512,Fair,37599,89999,refurb
Samsung,Samsung Galaxy S24 5G,17-Jan-24,2.9,128,Good,34299,74999,refurb
Samsung,Samsung Galaxy S24 5G,17-Jan-24,2.9,256,Good,36599,79999,refurb
Samsung,Samsung Galaxy S24 5G,17-Jan-24,2.9,512,Good,39099,89999,refurb
Samsung,Samsung Galaxy S24 FE 5G,26-Sep-24,2.2,128,Excellent,33599,59999,refurb
Samsung,Samsung Galaxy S24 FE 5G,26-Sep-24,2.2,256,Excellent,36399,65499,refurb
Samsung,Samsung Galaxy S24 FE 5G,26-Sep-24,2.2,128,Fair,31099,59999,refurb
Samsung,Samsung Galaxy S24 FE 5G,26-Sep-24,2.2,256,Fair,33699,65499,refurb
Samsung,Samsung Galaxy S24 FE 5G,26-Sep-24,2.2,128,Good,32299,59999,refurb
Samsung,Samsung Galaxy S24 FE 5G,26-Sep-24,2.2,256,Good,34999,65499,refurb
Samsung,Samsung Galaxy S24 Plus 5G,17-Jan-24,2.9,256,Excellent,46099,99999,refurb
Samsung,Samsung Galaxy S24 Plus 5G,17-Jan-24,2.9,512,Excellent,49599,118299,refurb
Samsung,Samsung Galaxy S24 Plus 5G,17-Jan-24,2.9,256,Fair,42599,99999,refurb
Samsung,Samsung Galaxy S24 Plus 5G,17-Jan-24,2.9,512,Fair,45899,118299,refurb
Samsung,Samsung Galaxy S24 Plus 5G,17-Jan-24,2.9,256,Good,44299,99999,refurb
Samsung,Samsung Galaxy S24 Plus 5G,17-Jan-24,2.9,512,Good,47699,118299,refurb
Samsung,Samsung Galaxy S24 Ultra 5G,17-Jan-24,2.9,256,Excellent,72999,134999,refurb
Samsung,Samsung Galaxy S24 Ultra 5G,17-Jan-24,2.9,512,Excellent,76899,164199,refurb
Samsung,Samsung Galaxy S24 Ultra 5G,17-Jan-24,2.9,1024,Excellent,84899,180699,refurb
Samsung,Samsung Galaxy S24 Ultra 5G,17-Jan-24,2.9,256,Fair,67399,134999,refurb
Samsung,Samsung Galaxy S24 Ultra 5G,17-Jan-24,2.9,512,Fair,70899,164199,refurb
Samsung,Samsung Galaxy S24 Ultra 5G,17-Jan-24,2.9,1024,Fair,78599,180699,refurb
Samsung,Samsung Galaxy S24 Ultra 5G,17-Jan-24,2.9,256,Good,70099,134999,refurb
Samsung,Samsung Galaxy S24 Ultra 5G,17-Jan-24,2.9,512,Good,73899,164199,refurb
Samsung,Samsung Galaxy S24 Ultra 5G,17-Jan-24,2.9,1024,Good,81499,180699,refurb
Samsung,Samsung Galaxy S25 5G,22-Jan-25,1.9,128,Excellent,51699,96299,refurb
Samsung,Samsung Galaxy S25 5G,22-Jan-25,1.9,256,Excellent,55199,103999,refurb
Samsung,Samsung Galaxy S25 5G,22-Jan-25,1.9,512,Excellent,62799,119399,refurb
Samsung,Samsung Galaxy S25 5G,22-Jan-25,1.9,128,Fair,47699,96299,refurb
Samsung,Samsung Galaxy S25 5G,22-Jan-25,1.9,256,Fair,51099,103999,refurb
Samsung,Samsung Galaxy S25 5G,22-Jan-25,1.9,512,Fair,58099,119399,refurb
Samsung,Samsung Galaxy S25 5G,22-Jan-25,1.9,128,Good,49599,96299,refurb
Samsung,Samsung Galaxy S25 5G,22-Jan-25,1.9,256,Good,53099,103999,refurb
Samsung,Samsung Galaxy S25 5G,22-Jan-25,1.9,512,Good,59899,119399,refurb
Samsung,Samsung Galaxy S25 Edge,13-May-25,1.6,256,Excellent,52499,119799,refurb
Samsung,Samsung Galaxy S25 Edge,13-May-25,1.6,512,Excellent,57499,133499,refurb
Samsung,Samsung Galaxy S25 Edge,13-May-25,1.6,256,Fair,48499,119799,refurb
Samsung,Samsung Galaxy S25 Edge,13-May-25,1.6,512,Fair,53199,133499,refurb
Samsung,Samsung Galaxy S25 Edge,13-May-25,1.6,256,Good,50399,119799,refurb
Samsung,Samsung Galaxy S25 Edge,13-May-25,1.6,512,Good,55299,133499,refurb
Samsung,Samsung Galaxy S25 FE,15-Sep-25,1.2,128,Excellent,40199,59999,refurb
Samsung,Samsung Galaxy S25 FE,15-Sep-25,1.2,256,Excellent,47499,65999,refurb
Samsung,Samsung Galaxy S25 FE,15-Sep-25,1.2,512,Excellent,52299,77999,refurb
Samsung,Samsung Galaxy S25 FE,15-Sep-25,1.2,128,Fair,37599,59999,refurb
Samsung,Samsung Galaxy S25 FE,15-Sep-25,1.2,256,Fair,43899,65999,refurb
Samsung,Samsung Galaxy S25 FE,15-Sep-25,1.2,512,Fair,48299,77999,refurb
Samsung,Samsung Galaxy S25 FE,15-Sep-25,1.2,128,Good,39099,59999,refurb
Samsung,Samsung Galaxy S25 FE,15-Sep-25,1.2,256,Good,45699,65999,refurb
Samsung,Samsung Galaxy S25 FE,15-Sep-25,1.2,512,Good,50199,77999,refurb
Samsung,Samsung Galaxy S25 Plus 5G,22-Jan-25,1.9,256,Excellent,62499,99999,refurb
Samsung,Samsung Galaxy S25 Plus 5G,22-Jan-25,1.9,512,Excellent,69799,111999,refurb
Samsung,Samsung Galaxy S25 Plus 5G,22-Jan-25,1.9,256,Fair,57799,99999,refurb
Samsung,Samsung Galaxy S25 Plus 5G,22-Jan-25,1.9,512,Fair,64499,111999,refurb
Samsung,Samsung Galaxy S25 Plus 5G,22-Jan-25,1.9,256,Good,59599,99999,refurb
Samsung,Samsung Galaxy S25 Plus 5G,22-Jan-25,1.9,512,Good,67099,111999,refurb
Samsung,Samsung Galaxy S25 Ultra 5G,22-Jan-25,1.9,256,Excellent,73799,129999,refurb
Samsung,Samsung Galaxy S25 Ultra 5G,22-Jan-25,1.9,512,Excellent,94499,182199,refurb
Samsung,Samsung Galaxy S25 Ultra 5G,22-Jan-25,1.9,1024,Excellent,107699,212899,refurb
Samsung,Samsung Galaxy S25 Ultra 5G,22-Jan-25,1.9,256,Fair,68099,129999,refurb
Samsung,Samsung Galaxy S25 Ultra 5G,22-Jan-25,1.9,512,Fair,87199,182199,refurb
Samsung,Samsung Galaxy S25 Ultra 5G,22-Jan-25,1.9,1024,Fair,99399,212899,refurb
Samsung,Samsung Galaxy S25 Ultra 5G,22-Jan-25,1.9,256,Good,70899,129999,refurb
Samsung,Samsung Galaxy S25 Ultra 5G,22-Jan-25,1.9,512,Good,87899,182199,refurb
Samsung,Samsung Galaxy S25 Ultra 5G,22-Jan-25,1.9,1024,Good,103499,212899,refurb
Samsung,Samsung Galaxy S26,25-Feb-26,0.8,256,Excellent,67599,79099,refurb
Samsung,Samsung Galaxy S26,25-Feb-26,0.8,512,Excellent,76999,107999,refurb
Samsung,Samsung Galaxy S26,25-Feb-26,0.8,256,Fair,62499,79099,refurb
Samsung,Samsung Galaxy S26,25-Feb-26,0.8,512,Fair,71099,107999,refurb
Samsung,Samsung Galaxy S26,25-Feb-26,0.8,256,Good,64999,79099,refurb
Samsung,Samsung Galaxy S26,25-Feb-26,0.8,512,Good,73999,107999,refurb
Samsung,Samsung Galaxy S26 FE 5G,14-Sep-26,0.2,256,Excellent,59899,106599,refurb
Samsung,Samsung Galaxy S26 FE 5G,14-Sep-26,0.2,256,Fair,66649,106599,refurb
Samsung,Samsung Galaxy S26 FE 5G,14-Sep-26,0.2,256,Good,53199,106599,refurb
Samsung,Samsung Galaxy S26 Plus,25-Feb-26,0.8,256,Excellent,76999,108249,refurb
Samsung,Samsung Galaxy S26 Plus,25-Feb-26,0.8,512,Excellent,94099,139999,refurb
Samsung,Samsung Galaxy S26 Plus,25-Feb-26,0.8,256,Fair,71099,108249,refurb
Samsung,Samsung Galaxy S26 Plus,25-Feb-26,0.8,512,Fair,86799,139999,refurb
Samsung,Samsung Galaxy S26 Plus,25-Feb-26,0.8,256,Good,73999,108249,refurb
Samsung,Samsung Galaxy S26 Plus,25-Feb-26,0.8,512,Good,90299,139999,refurb
Samsung,Samsung Galaxy S26 Ultra,25-Feb-26,0.8,256,Excellent,99399,125699,refurb
Samsung,Samsung Galaxy S26 Ultra,25-Feb-26,0.8,512,Excellent,116599,148699,refurb
Samsung,Samsung Galaxy S26 Ultra,25-Feb-26,0.8,1024,Excellent,147899,170299,refurb
Samsung,Samsung Galaxy S26 Ultra,25-Feb-26,0.8,256,Fair,91799,125699,refurb
Samsung,Samsung Galaxy S26 Ultra,25-Feb-26,0.8,512,Fair,107499,148699,refurb
Samsung,Samsung Galaxy S26 Ultra,25-Feb-26,0.8,1024,Fair,136599,170299,refurb
Samsung,Samsung Galaxy S26 Ultra,25-Feb-26,0.8,256,Good,95499,125699,refurb
Samsung,Samsung Galaxy S26 Ultra,25-Feb-26,0.8,512,Good,111999,148699,refurb
Samsung,Samsung Galaxy S26 Ultra,25-Feb-26,0.8,1024,Good,141999,170299,refurb
Samsung,Samsung Galaxy Z Flip,11-Feb-20,6.8,256,Excellent,36399,48199,refurb
Samsung,Samsung Galaxy Z Flip,11-Feb-20,6.8,256,Fair,33699,48199,refurb
Samsung,Samsung Galaxy Z Flip,11-Feb-20,6.8,256,Good,34999,48199,refurb
Samsung,Samsung Galaxy Z Flip 7,9-Jul-25,1.4,256,Excellent,71999,118899,refurb
Samsung,Samsung Galaxy Z Flip 7,9-Jul-25,1.4,512,Excellent,76299,131999,refurb
Samsung,Samsung Galaxy Z Flip 7,9-Jul-25,1.4,256,Fair,66399,118899,refurb
Samsung,Samsung Galaxy Z Flip 7,9-Jul-25,1.4,512,Fair,69499,131999,refurb
Samsung,Samsung Galaxy Z Flip 7,9-Jul-25,1.4,256,Good,69099,118899,refurb
Samsung,Samsung Galaxy Z Flip 7,9-Jul-25,1.4,512,Good,73299,131999,refurb
Samsung,Samsung Galaxy Z Flip 8,22-Jul-26,0.4,256,Excellent,101499,149199,refurb
Samsung,Samsung Galaxy Z Flip 8,22-Jul-26,0.4,256,Fair,87399,149199,refurb
Samsung,Samsung Galaxy Z Flip 8,22-Jul-26,0.4,256,Good,89999,149199,refurb
Samsung,Samsung Galaxy Z Flip3 5G,24-Aug-21,5.3,128,Excellent,29799,67800,refurb
Samsung,Samsung Galaxy Z Flip3 5G,24-Aug-21,5.3,256,Excellent,33699,78300,refurb
Samsung,Samsung Galaxy Z Flip3 5G,24-Aug-21,5.3,128,Fair,27599,67800,refurb
Samsung,Samsung Galaxy Z Flip3 5G,24-Aug-21,5.3,256,Fair,31199,78300,refurb
Samsung,Samsung Galaxy Z Flip3 5G,24-Aug-21,5.3,128,Good,28699,67800,refurb
Samsung,Samsung Galaxy Z Flip3 5G,24-Aug-21,5.3,256,Good,32399,78300,refurb
Samsung,Samsung Galaxy Z Flip4,10-Aug-22,4.3,128,Excellent,31799,89999,refurb
Samsung,Samsung Galaxy Z Flip4,10-Aug-22,4.3,256,Excellent,34099,94999,refurb
Samsung,Samsung Galaxy Z Flip4,10-Aug-22,4.3,512,Excellent,39899,46599,refurb
Samsung,Samsung Galaxy Z Flip4,10-Aug-22,4.3,128,Fair,29399,89999,refurb
Samsung,Samsung Galaxy Z Flip4,10-Aug-22,4.3,256,Fair,31599,94999,refurb
Samsung,Samsung Galaxy Z Flip4,10-Aug-22,4.3,512,Fair,38099,46599,refurb
Samsung,Samsung Galaxy Z Flip4,10-Aug-22,4.3,128,Good,30499,89999,refurb
Samsung,Samsung Galaxy Z Flip4,10-Aug-22,4.3,256,Good,32799,94999,refurb
Samsung,Samsung Galaxy Z Flip4,10-Aug-22,4.3,512,Good,39599,46599,refurb
Samsung,Samsung Galaxy Z Flip4 Bespoke Edition,16-Aug-22,4.3,256,Excellent,50699,116999,refurb
Samsung,Samsung Galaxy Z Flip4 Bespoke Edition,16-Aug-22,4.3,256,Fair,47099,116999,refurb
Samsung,Samsung Galaxy Z Flip4 Bespoke Edition,16-Aug-22,4.3,256,Good,48999,116999,refurb
Samsung,Samsung Galaxy Z Flip5,26-Jul-23,3.4,256,Excellent,45499,89599,refurb
Samsung,Samsung Galaxy Z Flip5,26-Jul-23,3.4,512,Excellent,49899,114199,refurb
Samsung,Samsung Galaxy Z Flip5,26-Jul-23,3.4,256,Fair,42099,89599,refurb
Samsung,Samsung Galaxy Z Flip5,26-Jul-23,3.4,512,Fair,46199,114199,refurb
Samsung,Samsung Galaxy Z Flip5,26-Jul-23,3.4,256,Good,43799,89599,refurb
Samsung,Samsung Galaxy Z Flip5,26-Jul-23,3.4,512,Good,47999,114199,refurb
Samsung,Samsung Galaxy Z Flip6 5G,10-Jul-24,2.4,256,Excellent,53199,109999,refurb
Samsung,Samsung Galaxy Z Flip6 5G,10-Jul-24,2.4,512,Excellent,59599,115499,refurb
Samsung,Samsung Galaxy Z Flip6 5G,10-Jul-24,2.4,256,Fair,49099,109999,refurb
Samsung,Samsung Galaxy Z Flip6 5G,10-Jul-24,2.4,512,Fair,55099,115499,refurb
Samsung,Samsung Galaxy Z Flip6 5G,10-Jul-24,2.4,256,Good,51199,109999,refurb
Samsung,Samsung Galaxy Z Flip6 5G,10-Jul-24,2.4,512,Good,57299,115499,refurb
Samsung,Samsung Galaxy Z Flip7 FE 5G,9-Jul-25,1.4,128,Excellent,59099,97399,refurb
Samsung,Samsung Galaxy Z Flip7 FE 5G,9-Jul-25,1.4,256,Excellent,60749,103999,refurb
Samsung,Samsung Galaxy Z Flip7 FE 5G,9-Jul-25,1.4,128,Fair,54599,97399,refurb
Samsung,Samsung Galaxy Z Flip7 FE 5G,9-Jul-25,1.4,256,Fair,56599,103999,refurb
Samsung,Samsung Galaxy Z Flip7 FE 5G,9-Jul-25,1.4,128,Good,56799,97399,refurb
Samsung,Samsung Galaxy Z Flip7 FE 5G,9-Jul-25,1.4,256,Good,58899,103999,refurb
Samsung,Samsung Galaxy Z Fold 7,9-Jul-25,1.4,256,Excellent,105999,195599,refurb
Samsung,Samsung Galaxy Z Fold 7,9-Jul-25,1.4,512,Excellent,121199,208799,refurb
Samsung,Samsung Galaxy Z Fold 7,9-Jul-25,1.4,1024,Excellent,154199,242899,refurb
Samsung,Samsung Galaxy Z Fold 7,9-Jul-25,1.4,256,Fair,97799,195599,refurb
Samsung,Samsung Galaxy Z Fold 7,9-Jul-25,1.4,512,Fair,111799,208799,refurb
Samsung,Samsung Galaxy Z Fold 7,9-Jul-25,1.4,1024,Fair,142199,242899,refurb
Samsung,Samsung Galaxy Z Fold 7,9-Jul-25,1.4,256,Good,101799,195599,refurb
Samsung,Samsung Galaxy Z Fold 7,9-Jul-25,1.4,512,Good,116399,208799,refurb
Samsung,Samsung Galaxy Z Fold 7,9-Jul-25,1.4,1024,Good,148099,242899,refurb
Samsung,Samsung Galaxy Z Fold 8,22-Jul-26,0.4,256,Excellent,149099,228899,refurb
Samsung,Samsung Galaxy Z Fold 8 Ultra,22-Jul-26,0.4,256,Excellent,159099,215899,refurb
Samsung,Samsung Galaxy Z Fold 8 Ultra,22-Jul-26,0.4,256,Fair,107499,215899,refurb
Samsung,Samsung Galaxy Z Fold2 5G,5-Aug-20,6.3,256,Excellent,54199,67999,refurb
Samsung,Samsung Galaxy Z Fold2 5G,5-Aug-20,6.3,256,Fair,50199,67999,refurb
Samsung,Samsung Galaxy Z Fold2 5G,5-Aug-20,6.3,256,Good,52099,67999,refurb
Samsung,Samsung Galaxy Z Fold3 5G,24-Aug-21,5.3,256,Excellent,48599,140300,refurb
Samsung,Samsung Galaxy Z Fold3 5G,24-Aug-21,5.3,512,Excellent,54599,151500,refurb
Samsung,Samsung Galaxy Z Fold3 5G,24-Aug-21,5.3,256,Fair,44899,140300,refurb
Samsung,Samsung Galaxy Z Fold3 5G,24-Aug-21,5.3,512,Fair,50399,151500,refurb
Samsung,Samsung Galaxy Z Fold3 5G,24-Aug-21,5.3,256,Good,46699,140300,refurb
Samsung,Samsung Galaxy Z Fold3 5G,24-Aug-21,5.3,512,Good,52499,151500,refurb
Samsung,Samsung Galaxy Z Fold4,10-Aug-22,4.3,256,Excellent,59999,168600,refurb
Samsung,Samsung Galaxy Z Fold4,10-Aug-22,4.3,512,Excellent,66699,180900,refurb
Samsung,Samsung Galaxy Z Fold4,10-Aug-22,4.3,1024,Excellent,71199,193800,refurb
Samsung,Samsung Galaxy Z Fold4,10-Aug-22,4.3,256,Fair,55999,168600,refurb
Samsung,Samsung Galaxy Z Fold4,10-Aug-22,4.3,512,Fair,61599,180900,refurb
Samsung,Samsung Galaxy Z Fold4,10-Aug-22,4.3,1024,Fair,65599,193800,refurb
Samsung,Samsung Galaxy Z Fold4,10-Aug-22,4.3,256,Good,58199,168600,refurb
Samsung,Samsung Galaxy Z Fold4,10-Aug-22,4.3,512,Good,64099,180900,refurb
Samsung,Samsung Galaxy Z Fold4,10-Aug-22,4.3,1024,Good,68299,193800,refurb
Samsung,Samsung Galaxy Z Fold5,26-Jul-23,3.4,256,Excellent,72999,160899,refurb
Samsung,Samsung Galaxy Z Fold5,26-Jul-23,3.4,512,Excellent,74699,171299,refurb
Samsung,Samsung Galaxy Z Fold5,26-Jul-23,3.4,1024,Excellent,85899,171899,refurb
Samsung,Samsung Galaxy Z Fold5,26-Jul-23,3.4,256,Fair,67299,160899,refurb
Samsung,Samsung Galaxy Z Fold5,26-Jul-23,3.4,512,Fair,68899,171299,refurb
Samsung,Samsung Galaxy Z Fold5,26-Jul-23,3.4,1024,Fair,79299,171899,refurb
Samsung,Samsung Galaxy Z Fold5,26-Jul-23,3.4,256,Good,70099,160899,refurb
Samsung,Samsung Galaxy Z Fold5,26-Jul-23,3.4,512,Good,71799,171299,refurb
Samsung,Samsung Galaxy Z Fold5,26-Jul-23,3.4,1024,Good,82499,171899,refurb
Samsung,Samsung Galaxy Z Fold6 5G,10-Jul-24,2.4,256,Excellent,79599,164999,refurb
Samsung,Samsung Galaxy Z Fold6 5G,10-Jul-24,2.4,512,Excellent,85099,176999,refurb
Samsung,Samsung Galaxy Z Fold6 5G,10-Jul-24,2.4,1024,Excellent,95899,200999,refurb
Samsung,Samsung Galaxy Z Fold6 5G,10-Jul-24,2.4,256,Fair,73699,164999,refurb
Samsung,Samsung Galaxy Z Fold6 5G,10-Jul-24,2.4,512,Fair,76099,176999,refurb
Samsung,Samsung Galaxy Z Fold6 5G,10-Jul-24,2.4,1024,Fair,88499,200999,refurb
Samsung,Samsung Galaxy Z Fold6 5G,10-Jul-24,2.4,256,Good,76699,164999,refurb
Samsung,Samsung Galaxy Z Fold6 5G,10-Jul-24,2.4,512,Good,81699,176999,refurb
Samsung,Samsung Galaxy Z Fold6 5G,10-Jul-24,2.4,1024,Good,92099,200999,refurb
Vivo,Vivo S2,6-Aug-26,0.3,128,Excellent,33399,51999,refurb
Vivo,Vivo S2,6-Aug-26,0.3,256,Excellent,35799,59399,refurb
Vivo,Vivo S2,6-Aug-26,0.3,128,Fair,30899,51999,refurb
Vivo,Vivo S2,6-Aug-26,0.3,256,Fair,32999,59399,refurb
Vivo,Vivo S2,6-Aug-26,0.3,128,Good,32099,51999,refurb
Vivo,Vivo S2,6-Aug-26,0.3,256,Good,34499,59399,refurb
Vivo,Vivo T1,4-May-22,4.6,128,Excellent,11599,19000,refurb
Vivo,Vivo T1,4-May-22,4.6,128,Fair,10799,19000,refurb
Vivo,Vivo T1,4-May-22,4.6,128,Good,11199,19000,refurb
Vivo,Vivo T1 5G,9-Feb-22,4.8,128,Excellent,12199,21799,refurb
Vivo,Vivo T1 5G,9-Feb-22,4.8,128,Fair,11399,21799,refurb
Vivo,Vivo T1 5G,9-Feb-22,4.8,128,Good,11799,21799,refurb
Vivo,Vivo T1 Pro 5G,4-May-22,4.6,128,Excellent,15749,28500,refurb
Vivo,Vivo T1 Pro 5G,4-May-22,4.6,128,Fair,14649,28500,refurb
Vivo,Vivo T1 Pro 5G,4-May-22,4.6,128,Good,15199,28500,refurb
Vivo,Vivo T1x,20-Jul-22,4.4,64,Excellent,10299,16990,refurb
Vivo,Vivo T1x,20-Jul-22,4.4,128,Excellent,11499,18990,refurb
Vivo,Vivo T1x,20-Jul-22,4.4,64,Fair,9599,16990,refurb
Vivo,Vivo T1x,20-Jul-22,4.4,128,Fair,11099,18990,refurb
Vivo,Vivo T1x,20-Jul-22,4.4,64,Good,9899,16990,refurb
Vivo,Vivo T1x,20-Jul-22,4.4,128,Good,11099,18990,refurb
Vivo,Vivo T2 5G,11-Apr-23,3.6,128,Excellent,16249,23899,refurb
Vivo,Vivo T2 5G,11-Apr-23,3.6,128,Fair,15599,23899,refurb
Vivo,Vivo T2 5G,11-Apr-23,3.6,128,Good,15649,23899,refurb
Vivo,Vivo T2 Pro 5G,22-Sep-23,3.2,128,Excellent,18699,24999,refurb
Vivo,Vivo T2 Pro 5G,22-Sep-23,3.2,256,Excellent,19799,24199,refurb
Vivo,Vivo T2 Pro 5G,22-Sep-23,3.2,128,Fair,17299,24999,refurb
Vivo,Vivo T2 Pro 5G,22-Sep-23,3.2,256,Fair,18699,24199,refurb
Vivo,Vivo T2 Pro 5G,22-Sep-23,3.2,128,Good,17999,24999,refurb
Vivo,Vivo T2 Pro 5G,22-Sep-23,3.2,256,Good,19399,24199,refurb
Vivo,Vivo T2x 5G,11-Apr-23,3.6,128,Excellent,13399,18799,refurb
Vivo,Vivo T2x 5G,11-Apr-23,3.6,128,Fair,12399,18799,refurb
Vivo,Vivo T2x 5G,11-Apr-23,3.6,128,Good,12899,18799,refurb
Vivo,Vivo T3 5G,21-Mar-24,2.7,128,Excellent,15199,20499,refurb
Vivo,Vivo T3 5G,21-Mar-24,2.7,256,Excellent,16299,20499,refurb
Vivo,Vivo T3 5G,21-Mar-24,2.7,128,Fair,14199,20499,refurb
Vivo,Vivo T3 5G,21-Mar-24,2.7,256,Fair,15199,20499,refurb
Vivo,Vivo T3 5G,21-Mar-24,2.7,128,Good,14699,20499,refurb
Vivo,Vivo T3 5G,21-Mar-24,2.7,256,Good,15699,20499,refurb
Vivo,Vivo T3 Lite 5G,27-Jun-24,2.4,128,Excellent,9949,13999,refurb
Vivo,Vivo T3 Lite 5G,27-Jun-24,2.4,128,Fair,9599,13999,refurb
Vivo,Vivo T3 Lite 5G,27-Jun-24,2.4,128,Good,9599,13999,refurb
Vivo,Vivo T3 Pro 5G,27-Aug-24,2.3,128,Excellent,18799,32199,refurb
Vivo,Vivo T3 Pro 5G,27-Aug-24,2.3,256,Excellent,19799,34699,refurb
Vivo,Vivo T3 Pro 5G,27-Aug-24,2.3,128,Fair,17399,32199,refurb
Vivo,Vivo T3 Pro 5G,27-Aug-24,2.3,256,Fair,18699,34699,refurb
Vivo,Vivo T3 Pro 5G,27-Aug-24,2.3,128,Good,18099,32199,refurb
Vivo,Vivo T3 Pro 5G,27-Aug-24,2.3,256,Good,19399,34699,refurb
Vivo,Vivo T3 Ultra,12-Sep-24,2.2,128,Excellent,25099,38499,refurb
Vivo,Vivo T3 Ultra,12-Sep-24,2.2,256,Excellent,27849,43699,refurb
Vivo,Vivo T3 Ultra,12-Sep-24,2.2,128,Fair,23299,38499,refurb
Vivo,Vivo T3 Ultra,12-Sep-24,2.2,256,Fair,24899,43699,refurb
Vivo,Vivo T3 Ultra,12-Sep-24,2.2,128,Good,24199,38499,refurb
Vivo,Vivo T3 Ultra,12-Sep-24,2.2,256,Good,26799,43699,refurb
Vivo,Vivo T3x 5G,17-Apr-24,2.6,128,Excellent,13799,20499,refurb
Vivo,Vivo T3x 5G,17-Apr-24,2.6,128,Fair,12799,20499,refurb
Vivo,Vivo T3x 5G,17-Apr-24,2.6,128,Good,13299,20499,refurb
Vivo,Vivo T4 5G,22-Apr-25,1.6,128,Excellent,19299,25999,refurb
Vivo,Vivo T4 5G,22-Apr-25,1.6,256,Excellent,22449,29199,refurb
Vivo,Vivo T4 5G,22-Apr-25,1.6,128,Fair,17399,25999,refurb
Vivo,Vivo T4 5G,22-Apr-25,1.6,256,Fair,20649,29199,refurb
Vivo,Vivo T4 5G,22-Apr-25,1.6,128,Good,18749,25999,refurb
Vivo,Vivo T4 5G,22-Apr-25,1.6,256,Good,21599,29199,refurb
Vivo,Vivo T4 Lite 5G,24-Jun-25,1.4,64,Excellent,14099,10399,refurb
Vivo,Vivo T4 Lite 5G,24-Jun-25,1.4,128,Excellent,16349,12239,refurb
Vivo,Vivo T4 Lite 5G,24-Jun-25,1.4,256,Excellent,19799,13099,refurb
Vivo,Vivo T4 Lite 5G,24-Jun-25,1.4,64,Fair,13099,10399,refurb
Vivo,Vivo T4 Lite 5G,24-Jun-25,1.4,128,Fair,16199,12239,refurb
Vivo,Vivo T4 Lite 5G,24-Jun-25,1.4,256,Fair,18399,13099,refurb
Vivo,Vivo T4 Lite 5G,24-Jun-25,1.4,64,Good,13599,10399,refurb
Vivo,Vivo T4 Lite 5G,24-Jun-25,1.4,128,Good,15749,12239,refurb
Vivo,Vivo T4 Lite 5G,24-Jun-25,1.4,256,Good,19099,13099,refurb
Vivo,Vivo T4 Pro 5G,26-Aug-25,1.3,128,Excellent,23799,32939,refurb
Vivo,Vivo T4 Pro 5G,26-Aug-25,1.3,256,Excellent,26399,32299,refurb
Vivo,Vivo T4 Pro 5G,26-Aug-25,1.3,128,Fair,22099,32939,refurb
Vivo,Vivo T4 Pro 5G,26-Aug-25,1.3,256,Fair,23699,32299,refurb
Vivo,Vivo T4 Pro 5G,26-Aug-25,1.3,128,Good,22899,32939,refurb
Vivo,Vivo T4 Pro 5G,26-Aug-25,1.3,256,Good,25449,32299,refurb
Vivo,Vivo T4 Ultra 5G,11-Jun-25,1.5,256,Excellent,32599,45799,refurb
Vivo,Vivo T4 Ultra 5G,11-Jun-25,1.5,512,Excellent,35799,44999,refurb
Vivo,Vivo T4 Ultra 5G,11-Jun-25,1.5,256,Fair,29099,45799,refurb
Vivo,Vivo T4 Ultra 5G,11-Jun-25,1.5,512,Fair,33199,44999,refurb
Vivo,Vivo T4 Ultra 5G,11-Jun-25,1.5,256,Good,31299,45799,refurb
Vivo,Vivo T4 Ultra 5G,11-Jun-25,1.5,512,Good,34499,44999,refurb
Vivo,Vivo T4R 5G,31-Jul-25,1.3,128,Excellent,18499,21299,refurb
Vivo,Vivo T4R 5G,31-Jul-25,1.3,256,Excellent,20599,25799,refurb
Vivo,Vivo T4R 5G,31-Jul-25,1.3,128,Fair,17199,21299,refurb
Vivo,Vivo T4R 5G,31-Jul-25,1.3,256,Fair,18399,25799,refurb
Vivo,Vivo T4R 5G,31-Jul-25,1.3,128,Good,17799,21299,refurb
Vivo,Vivo T4R 5G,31-Jul-25,1.3,256,Good,19599,25799,refurb
Vivo,Vivo T4x 5G,5-Mar-25,1.7,128,Excellent,14049,16699,refurb
Vivo,Vivo T4x 5G,5-Mar-25,1.7,256,Excellent,15499,18299,refurb
Vivo,Vivo T4x 5G,5-Mar-25,1.7,128,Fair,13499,16699,refurb
Vivo,Vivo T4x 5G,5-Mar-25,1.7,256,Fair,14499,18299,refurb
Vivo,Vivo T4x 5G,5-Mar-25,1.7,128,Good,13549,16699,refurb
Vivo,Vivo T4x 5G,5-Mar-25,1.7,256,Good,14999,18299,refurb
Vivo,Vivo T5 5G,2-Sep-26,0.3,128,Excellent,28699,44199,refurb
Vivo,Vivo T5 5G,2-Sep-26,0.3,128,Good,29099,44199,refurb
Vivo,Vivo T5 Lite 5G,16-Jul-26,0.4,128,Excellent,17299,26549,refurb
Vivo,Vivo T5 Lite 5G,16-Jul-26,0.4,128,Good,17149,26549,refurb
Vivo,Vivo T5 Pro 5G,15-Apr-26,0.6,256,Excellent,38599,59399,refurb
Vivo,Vivo T5x 5G,17-Mar-26,0.7,128,Excellent,25599,30999,refurb
Vivo,Vivo T5x 5G,17-Mar-26,0.7,256,Excellent,27999,33999,refurb
Vivo,Vivo T5x 5G,17-Mar-26,0.7,128,Fair,23699,30999,refurb
Vivo,Vivo T5x 5G,17-Mar-26,0.7,256,Fair,25899,33999,refurb
Vivo,Vivo T5x 5G,17-Mar-26,0.7,128,Good,23399,30999,refurb
Vivo,Vivo T5x 5G,17-Mar-26,0.7,256,Good,26899,33999,refurb
Vivo,Vivo U10,29-Sep-19,7.2,32,Excellent,10199,12299,refurb
Vivo,Vivo U10,29-Sep-19,7.2,64,Excellent,11499,13000,refurb
Vivo,Vivo U10,29-Sep-19,7.2,32,Fair,9599,12299,refurb
Vivo,Vivo U10,29-Sep-19,7.2,64,Fair,10649,13000,refurb
Vivo,Vivo U10,29-Sep-19,7.2,32,Good,9899,12299,refurb
Vivo,Vivo U10,29-Sep-19,7.2,64,Good,11099,13000,refurb
Vivo,Vivo U20,5-Nov-19,7.1,64,Excellent,11599,14800,refurb
Vivo,Vivo U20,5-Nov-19,7.1,128,Excellent,12899,16800,refurb
Vivo,Vivo U20,5-Nov-19,7.1,64,Fair,10749,14800,refurb
Vivo,Vivo U20,5-Nov-19,7.1,128,Fair,11999,16800,refurb
Vivo,Vivo U20,5-Nov-19,7.1,64,Good,11199,14800,refurb
Vivo,Vivo U20,5-Nov-19,7.1,128,Good,12399,16800,refurb
Vivo,Vivo V15 Pro,5-Feb-19,7.8,128,Excellent,15599,21000,refurb
Vivo,Vivo V15 Pro,5-Feb-19,7.8,128,Fair,14899,21000,refurb
Vivo,Vivo V15 Pro,5-Feb-19,7.8,128,Good,15049,21000,refurb
Vivo,Vivo V17,5-Dec-19,7.0,128,Excellent,13499,27990,refurb
Vivo,Vivo V17,5-Dec-19,7.0,128,Fair,12599,27990,refurb
Vivo,Vivo V17,5-Dec-19,7.0,128,Good,12999,27990,refurb
Vivo,Vivo V17 Pro,20-Sep-19,7.2,128,Excellent,17199,32990,refurb
Vivo,Vivo V17 Pro,20-Sep-19,7.2,128,Fair,15999,32990,refurb
Vivo,Vivo V17 Pro,20-Sep-19,7.2,128,Good,16599,32990,refurb
Vivo,Vivo V19,6-Apr-20,6.7,128,Excellent,16099,20500,refurb
Vivo,Vivo V19,6-Apr-20,6.7,256,Excellent,17199,28500,refurb
Vivo,Vivo V19,6-Apr-20,6.7,128,Fair,14899,20500,refurb
Vivo,Vivo V19,6-Apr-20,6.7,256,Fair,15999,28500,refurb
Vivo,Vivo V19,6-Apr-20,6.7,128,Good,15499,20500,refurb
Vivo,Vivo V19,6-Apr-20,6.7,256,Good,16599,28500,refurb
Vivo,Vivo V20,30-Sep-20,6.2,128,Excellent,13999,22600,refurb
Vivo,Vivo V20,30-Sep-20,6.2,256,Excellent,14999,29200,refurb
Vivo,Vivo V20,30-Sep-20,6.2,128,Fair,12999,22600,refurb
Vivo,Vivo V20,30-Sep-20,6.2,256,Fair,13999,29200,refurb
Vivo,Vivo V20,30-Sep-20,6.2,128,Good,13499,22600,refurb
Vivo,Vivo V20,30-Sep-20,6.2,256,Good,14499,29200,refurb
Vivo,Vivo V20 2021,24-Dec-20,5.9,128,Excellent,16099,22600,refurb
Vivo,Vivo V20 2021,24-Dec-20,5.9,256,Excellent,14999,27900,refurb
Vivo,Vivo V20 2021,24-Dec-20,5.9,128,Fair,14999,22600,refurb
Vivo,Vivo V20 2021,24-Dec-20,5.9,256,Fair,13999,27900,refurb
Vivo,Vivo V20 2021,24-Dec-20,5.9,128,Good,15499,22600,refurb
Vivo,Vivo V20 2021,24-Dec-20,5.9,256,Good,14499,27900,refurb
Vivo,Vivo V20 Pro,22-Sep-20,6.2,128,Excellent,18399,24990,refurb
Vivo,Vivo V20 Pro,22-Sep-20,6.2,128,Fair,17099,24990,refurb
Vivo,Vivo V20 Pro,22-Sep-20,6.2,128,Good,17699,24990,refurb
Vivo,Vivo V21 5G,29-Apr-21,5.6,128,Excellent,16599,28300,refurb
Vivo,Vivo V21 5G,29-Apr-21,5.6,256,Excellent,17799,35300,refurb
Vivo,Vivo V21 5G,29-Apr-21,5.6,128,Fair,15399,28300,refurb
Vivo,Vivo V21 5G,29-Apr-21,5.6,256,Fair,16599,35300,refurb
Vivo,Vivo V21 5G,29-Apr-21,5.6,128,Good,15999,28300,refurb
Vivo,Vivo V21 5G,29-Apr-21,5.6,256,Good,17199,35300,refurb
Vivo,Vivo V21e 5G,24-Jun-21,5.4,128,Excellent,15599,23899,refurb
Vivo,Vivo V21e 5G,24-Jun-21,5.4,256,Excellent,16699,24200,refurb
Vivo,Vivo V21e 5G,24-Jun-21,5.4,128,Fair,14499,23899,refurb
Vivo,Vivo V21e 5G,24-Jun-21,5.4,256,Fair,15499,24200,refurb
Vivo,Vivo V21e 5G,24-Jun-21,5.4,128,Good,14999,23899,refurb
Vivo,Vivo V21e 5G,24-Jun-21,5.4,256,Good,16099,24200,refurb
Vivo,Vivo V23 5G,5-Jan-22,4.9,128,Excellent,17299,30299,refurb
Vivo,Vivo V23 5G,5-Jan-22,4.9,256,Excellent,18499,37600,refurb
Vivo,Vivo V23 5G,5-Jan-22,4.9,128,Fair,16099,30299,refurb
Vivo,Vivo V23 5G,5-Jan-22,4.9,256,Fair,17199,37600,refurb
Vivo,Vivo V23 5G,5-Jan-22,4.9,128,Good,16699,30299,refurb
Vivo,Vivo V23 5G,5-Jan-22,4.9,256,Good,17799,37600,refurb
Vivo,Vivo V23 Pro,5-Jan-22,4.9,128,Excellent,18899,35099,refurb
Vivo,Vivo V23 Pro,5-Jan-22,4.9,256,Excellent,19799,48600,refurb
Vivo,Vivo V23 Pro,5-Jan-22,4.9,128,Fair,17499,35099,refurb
Vivo,Vivo V23 Pro,5-Jan-22,4.9,256,Fair,19399,48600,refurb
Vivo,Vivo V23 Pro,5-Jan-22,4.9,128,Good,18199,35099,refurb
Vivo,Vivo V23 Pro,5-Jan-22,4.9,256,Good,19799,48600,refurb
Vivo,Vivo V23e 5G,21-Feb-22,4.8,128,Excellent,16699,24299,refurb
Vivo,Vivo V23e 5G,21-Feb-22,4.8,128,Fair,15499,24299,refurb
Vivo,Vivo V23e 5G,21-Feb-22,4.8,128,Good,16099,24299,refurb
Vivo,Vivo V25 5G,15-Sep-22,4.2,128,Excellent,17699,29199,refurb
Vivo,Vivo V25 5G,15-Sep-22,4.2,256,Excellent,18999,38900,refurb
Vivo,Vivo V25 5G,15-Sep-22,4.2,128,Fair,16499,29199,refurb
Vivo,Vivo V25 5G,15-Sep-22,4.2,256,Fair,17599,38900,refurb
Vivo,Vivo V25 5G,15-Sep-22,4.2,128,Good,17099,29199,refurb
Vivo,Vivo V25 5G,15-Sep-22,4.2,256,Good,18299,38900,refurb
Vivo,Vivo V25 Pro 5G,17-Aug-22,4.3,128,Excellent,19699,35399,refurb
Vivo,Vivo V25 Pro 5G,17-Aug-22,4.3,256,Excellent,21299,38599,refurb
Vivo,Vivo V25 Pro 5G,17-Aug-22,4.3,128,Fair,18299,35399,refurb
Vivo,Vivo V25 Pro 5G,17-Aug-22,4.3,256,Fair,19599,38599,refurb
Vivo,Vivo V25 Pro 5G,17-Aug-22,4.3,128,Good,18999,35399,refurb
Vivo,Vivo V25 Pro 5G,17-Aug-22,4.3,256,Good,19999,38599,refurb
Vivo,Vivo V27,1-Mar-23,3.8,128,Excellent,18799,36999,refurb
Vivo,Vivo V27,1-Mar-23,3.8,256,Excellent,19799,40999,refurb
Vivo,Vivo V27,1-Mar-23,3.8,128,Fair,17399,36999,refurb
Vivo,Vivo V27,1-Mar-23,3.8,256,Fair,18699,40999,refurb
Vivo,Vivo V27,1-Mar-23,3.8,128,Good,18099,36999,refurb
Vivo,Vivo V27,1-Mar-23,3.8,256,Good,19399,40999,refurb
Vivo,Vivo V27 Pro,1-Mar-23,3.8,128,Excellent,23699,37999,refurb
Vivo,Vivo V27 Pro,1-Mar-23,3.8,256,Excellent,26249,74999,refurb
Vivo,Vivo V27 Pro,1-Mar-23,3.8,128,Fair,21999,37999,refurb
Vivo,Vivo V27 Pro,1-Mar-23,3.8,256,Fair,23599,74999,refurb
Vivo,Vivo V27 Pro,1-Mar-23,3.8,128,Good,22799,37999,refurb
Vivo,Vivo V27 Pro,1-Mar-23,3.8,256,Good,25299,74999,refurb
Vivo,Vivo V29,4-Oct-23,3.2,128,Excellent,18899,30099,refurb
Vivo,Vivo V29,4-Oct-23,3.2,256,Excellent,19799,33299,refurb
Vivo,Vivo V29,4-Oct-23,3.2,128,Fair,17499,30099,refurb
Vivo,Vivo V29,4-Oct-23,3.2,256,Fair,19399,33299,refurb
Vivo,Vivo V29,4-Oct-23,3.2,128,Good,18199,30099,refurb
Vivo,Vivo V29,4-Oct-23,3.2,256,Good,19799,33299,refurb
Vivo,Vivo V29 Pro,4-Oct-23,3.2,256,Excellent,26999,49199,refurb
Vivo,Vivo V29 Pro,4-Oct-23,3.2,256,Fair,24199,49199,refurb
Vivo,Vivo V29 Pro,4-Oct-23,3.2,256,Good,25999,49199,refurb
Vivo,Vivo V29e,28-Aug-23,3.3,128,Excellent,18799,24899,refurb
Vivo,Vivo V29e,28-Aug-23,3.3,256,Excellent,19799,26699,refurb
Vivo,Vivo V29e,28-Aug-23,3.3,128,Fair,17399,24899,refurb
Vivo,Vivo V29e,28-Aug-23,3.3,256,Fair,18699,26699,refurb
Vivo,Vivo V29e,28-Aug-23,3.3,128,Good,18099,24899,refurb
Vivo,Vivo V29e,28-Aug-23,3.3,256,Good,19399,26699,refurb
Vivo,Vivo V30,7-Mar-24,2.7,128,Excellent,26499,31999,refurb
Vivo,Vivo V30,7-Mar-24,2.7,256,Excellent,28099,35999,refurb
Vivo,Vivo V30,7-Mar-24,2.7,128,Fair,23799,31999,refurb
Vivo,Vivo V30,7-Mar-24,2.7,256,Fair,25299,35999,refurb
Vivo,Vivo V30,7-Mar-24,2.7,128,Good,25499,31999,refurb
Vivo,Vivo V30,7-Mar-24,2.7,256,Good,27099,35999,refurb
Vivo,Vivo V30 Pro,7-Mar-24,2.7,256,Excellent,27599,51999,refurb
Vivo,Vivo V30 Pro,7-Mar-24,2.7,512,Excellent,29499,48999,refurb
Vivo,Vivo V30 Pro,7-Mar-24,2.7,256,Fair,25599,51999,refurb
Vivo,Vivo V30 Pro,7-Mar-24,2.7,512,Fair,27299,48999,refurb
Vivo,Vivo V30 Pro,7-Mar-24,2.7,256,Good,26599,51999,refurb
Vivo,Vivo V30 Pro,7-Mar-24,2.7,512,Good,28399,48999,refurb
Vivo,Vivo V30e,2-May-24,2.6,128,Excellent,17399,30799,refurb
Vivo,Vivo V30e,2-May-24,2.6,256,Excellent,18599,35999,refurb
Vivo,Vivo V30e,2-May-24,2.6,128,Fair,16099,30799,refurb
Vivo,Vivo V30e,2-May-24,2.6,256,Fair,17199,35999,refurb
Vivo,Vivo V30e,2-May-24,2.6,128,Good,16799,30799,refurb
Vivo,Vivo V30e,2-May-24,2.6,256,Good,17899,35999,refurb
Vivo,Vivo V40,7-Aug-24,2.3,128,Excellent,26699,38399,refurb
Vivo,Vivo V40,7-Aug-24,2.3,256,Excellent,28999,50099,refurb
Vivo,Vivo V40,7-Aug-24,2.3,512,Excellent,31599,55299,refurb
Vivo,Vivo V40,7-Aug-24,2.3,128,Fair,24699,38399,refurb
Vivo,Vivo V40,7-Aug-24,2.3,256,Fair,26499,50099,refurb
Vivo,Vivo V40,7-Aug-24,2.3,512,Fair,29199,55299,refurb
Vivo,Vivo V40,7-Aug-24,2.3,128,Good,25699,38399,refurb
Vivo,Vivo V40,7-Aug-24,2.3,256,Good,27899,50099,refurb
Vivo,Vivo V40,7-Aug-24,2.3,512,Good,30299,55299,refurb
Vivo,Vivo V40 Pro,7-Aug-24,2.3,256,Excellent,34199,71299,refurb
Vivo,Vivo V40 Pro,7-Aug-24,2.3,512,Excellent,36699,58999,refurb
Vivo,Vivo V40 Pro,7-Aug-24,2.3,256,Fair,31449,71299,refurb
Vivo,Vivo V40 Pro,7-Aug-24,2.3,512,Fair,33999,58999,refurb
Vivo,Vivo V40 Pro,7-Aug-24,2.3,256,Good,32899,71299,refurb
Vivo,Vivo V40 Pro,7-Aug-24,2.3,512,Good,35299,58999,refurb
Vivo,Vivo V40e,25-Sep-24,2.2,128,Excellent,18599,34699,refurb
Vivo,Vivo V40e,25-Sep-24,2.2,256,Excellent,21399,37299,refurb
Vivo,Vivo V40e,25-Sep-24,2.2,128,Fair,17299,34699,refurb
Vivo,Vivo V40e,25-Sep-24,2.2,256,Fair,19699,37299,refurb
Vivo,Vivo V40e,25-Sep-24,2.2,128,Good,17999,34699,refurb
Vivo,Vivo V40e,25-Sep-24,2.2,256,Good,20199,37299,refurb
Vivo,Vivo V50,17-Feb-25,1.8,128,Excellent,26999,41699,refurb
Vivo,Vivo V50,17-Feb-25,1.8,256,Excellent,28899,43999,refurb
Vivo,Vivo V50,17-Feb-25,1.8,512,Excellent,30899,48799,refurb
Vivo,Vivo V50,17-Feb-25,1.8,128,Fair,24999,41699,refurb
Vivo,Vivo V50,17-Feb-25,1.8,256,Fair,26799,43999,refurb
Vivo,Vivo V50,17-Feb-25,1.8,512,Fair,28499,48799,refurb
Vivo,Vivo V50,17-Feb-25,1.8,128,Good,25999,41699,refurb
Vivo,Vivo V50,17-Feb-25,1.8,256,Good,27799,43999,refurb
Vivo,Vivo V50,17-Feb-25,1.8,512,Good,29599,48799,refurb
Vivo,Vivo V50e,10-Apr-25,1.6,128,Excellent,19799,30899,refurb
Vivo,Vivo V50e,10-Apr-25,1.6,256,Excellent,21699,33099,refurb
Vivo,Vivo V50e,10-Apr-25,1.6,128,Fair,18699,30899,refurb
Vivo,Vivo V50e,10-Apr-25,1.6,256,Fair,19799,33099,refurb
Vivo,Vivo V50e,10-Apr-25,1.6,128,Good,19399,30899,refurb
Vivo,Vivo V50e,10-Apr-25,1.6,256,Good,20899,33099,refurb
Vivo,Vivo V60,12-Aug-25,1.3,128,Excellent,30899,40199,refurb
Vivo,Vivo V60,12-Aug-25,1.3,256,Excellent,34549,46899,refurb
Vivo,Vivo V60,12-Aug-25,1.3,512,Excellent,38499,50999,refurb
Vivo,Vivo V60,12-Aug-25,1.3,128,Fair,28499,40199,refurb
Vivo,Vivo V60,12-Aug-25,1.3,256,Fair,31199,46899,refurb
Vivo,Vivo V60,12-Aug-25,1.3,512,Fair,35599,50999,refurb
Vivo,Vivo V60,12-Aug-25,1.3,128,Good,29599,40199,refurb
Vivo,Vivo V60,12-Aug-25,1.3,256,Good,34099,46899,refurb
Vivo,Vivo V60,12-Aug-25,1.3,512,Good,36999,50999,refurb
Vivo,Vivo V60e,7-Oct-25,1.2,128,Excellent,26299,34499,refurb
Vivo,Vivo V60e,7-Oct-25,1.2,256,Excellent,29149,37699,refurb
Vivo,Vivo V60e,7-Oct-25,1.2,128,Fair,24399,34499,refurb
Vivo,Vivo V60e,7-Oct-25,1.2,256,Fair,26099,37699,refurb
Vivo,Vivo V60e,7-Oct-25,1.2,128,Good,25299,34499,refurb
Vivo,Vivo V60e,7-Oct-25,1.2,256,Good,28049,37699,refurb
Vivo,Vivo V70,19-Feb-26,0.8,256,Excellent,49349,53999,refurb
Vivo,Vivo V70,19-Feb-26,0.8,256,Fair,43999,53999,refurb
Vivo,Vivo V70,19-Feb-26,0.8,256,Good,47399,53999,refurb
Vivo,Vivo V70 Elite,19-Feb-26,0.8,256,Excellent,53949,89999,refurb
Vivo,Vivo V70 Elite,19-Feb-26,0.8,512,Excellent,59599,65999,refurb
Vivo,Vivo V70 Elite,19-Feb-26,0.8,256,Fair,51399,89999,refurb
Vivo,Vivo V70 Elite,19-Feb-26,0.8,512,Fair,55099,65999,refurb
Vivo,Vivo V70 Elite,19-Feb-26,0.8,256,Good,51849,89999,refurb
Vivo,Vivo V70 Elite,19-Feb-26,0.8,512,Good,57299,65999,refurb
Vivo,Vivo V70 FE,2-Apr-26,0.7,128,Excellent,36999,41999,refurb
Vivo,Vivo V70 FE,2-Apr-26,0.7,256,Excellent,41949,47999,refurb
Vivo,Vivo V70 FE,2-Apr-26,0.7,128,Fair,34199,41999,refurb
Vivo,Vivo V70 FE,2-Apr-26,0.7,256,Fair,38749,47999,refurb
Vivo,Vivo V70 FE,2-Apr-26,0.7,128,Good,35599,41999,refurb
Vivo,Vivo V70 FE,2-Apr-26,0.7,256,Good,40299,47999,refurb
Vivo,Vivo V80,6-Oct-26,0.2,128,Excellent,51599,111999,refurb
Vivo,Vivo V80,6-Oct-26,0.2,256,Excellent,57299,84849,refurb
Vivo,Vivo V80,6-Oct-26,0.2,512,Excellent,65399,100899,refurb
Vivo,Vivo V80,6-Oct-26,0.2,256,Fair,52799,84849,refurb
Vivo,Vivo V80,6-Oct-26,0.2,128,Good,49599,111999,refurb
Vivo,Vivo X Fold 3 Pro,6-Jun-24,2.5,512,Excellent,106099,205199,refurb
Vivo,Vivo X Fold 3 Pro,6-Jun-24,2.5,512,Fair,97999,205199,refurb
Vivo,Vivo X Fold 3 Pro,6-Jun-24,2.5,512,Good,101899,205199,refurb
Vivo,Vivo X Fold 5,14-Jul-25,1.4,512,Excellent,120699,134599,refurb
Vivo,Vivo X Fold 5,14-Jul-25,1.4,512,Fair,111299,134599,refurb
Vivo,Vivo X Fold 5,14-Jul-25,1.4,512,Good,115899,134599,refurb
Vivo,Vivo X100,4-Jan-24,2.9,256,Excellent,41499,72499,refurb
Vivo,Vivo X100,4-Jan-24,2.9,512,Excellent,44399,47699,refurb
Vivo,Vivo X100,4-Jan-24,2.9,256,Fair,37749,72499,refurb
Vivo,Vivo X100,4-Jan-24,2.9,512,Fair,41099,47699,refurb
Vivo,Vivo X100,4-Jan-24,2.9,256,Good,39399,72499,refurb
Vivo,Vivo X100,4-Jan-24,2.9,512,Good,42699,47699,refurb
Vivo,Vivo X100 Pro,4-Jan-24,2.9,512,Excellent,49599,104349,refurb
Vivo,Vivo X100 Pro,4-Jan-24,2.9,512,Good,47699,104349,refurb
Vivo,Vivo X200,12-Dec-24,2.0,256,Excellent,49699,84699,refurb
Vivo,Vivo X200,12-Dec-24,2.0,512,Excellent,53299,92399,refurb
Vivo,Vivo X200,12-Dec-24,2.0,256,Fair,45999,84699,refurb
Vivo,Vivo X200,12-Dec-24,2.0,512,Fair,49099,92399,refurb
Vivo,Vivo X200,12-Dec-24,2.0,256,Good,47799,84699,refurb
Vivo,Vivo X200,12-Dec-24,2.0,512,Good,51199,92399,refurb
Vivo,Vivo X200 FE,23-Jun-25,1.4,256,Excellent,47299,59499,refurb
Vivo,Vivo X200 FE,23-Jun-25,1.4,512,Excellent,50799,64899,refurb
Vivo,Vivo X200 FE,23-Jun-25,1.4,256,Fair,43799,59499,refurb
Vivo,Vivo X200 FE,23-Jun-25,1.4,512,Fair,46899,64899,refurb
Vivo,Vivo X200 FE,23-Jun-25,1.4,256,Good,45499,59499,refurb
Vivo,Vivo X200 FE,23-Jun-25,1.4,512,Good,48799,64899,refurb
Vivo,Vivo X200 Pro,12-Dec-24,2.0,512,Excellent,66999,121999,refurb
Vivo,Vivo X200 Pro,12-Dec-24,2.0,512,Fair,61899,121999,refurb
Vivo,Vivo X200 Pro,12-Dec-24,2.0,512,Good,64399,121999,refurb
Vivo,Vivo X200T,27-Jan-26,0.8,256,Excellent,48799,55499,refurb
Vivo,Vivo X200T,27-Jan-26,0.8,512,Excellent,57999,66199,refurb
Vivo,Vivo X200T,27-Jan-26,0.8,256,Fair,45099,55499,refurb
Vivo,Vivo X200T,27-Jan-26,0.8,512,Fair,53599,66199,refurb
Vivo,Vivo X200T,27-Jan-26,0.8,256,Good,46899,55499,refurb
Vivo,Vivo X200T,27-Jan-26,0.8,512,Good,55799,66199,refurb
Vivo,Vivo X300,2-Dec-25,1.0,256,Excellent,63199,83999,refurb
Vivo,Vivo X300,2-Dec-25,1.0,512,Excellent,69099,93999,refurb
Vivo,Vivo X300,2-Dec-25,1.0,256,Fair,58399,83999,refurb
Vivo,Vivo X300,2-Dec-25,1.0,512,Fair,63749,93999,refurb
Vivo,Vivo X300,2-Dec-25,1.0,256,Good,60699,83999,refurb
Vivo,Vivo X300,2-Dec-25,1.0,512,Good,66349,93999,refurb
Vivo,Vivo X300 FE,6-May-26,0.6,256,Excellent,75599,119999,refurb
Vivo,Vivo X300 FE,6-May-26,0.6,512,Excellent,82499,123699,refurb
Vivo,Vivo X300 FE,6-May-26,0.6,256,Fair,69699,119999,refurb
Vivo,Vivo X300 FE,6-May-26,0.6,256,Good,72599,119999,refurb
Vivo,Vivo X300 FE,6-May-26,0.6,512,Good,78599,123699,refurb
Vivo,Vivo X300 Pro,13-Oct-25,1.1,512,Excellent,98599,119999,refurb
Vivo,Vivo X300 Pro,13-Oct-25,1.1,512,Fair,90899,119999,refurb
Vivo,Vivo X300 Pro,13-Oct-25,1.1,512,Good,94699,119999,refurb
Vivo,Vivo X300 Ultra,6-May-26,0.6,512,Excellent,131099,202899,refurb
Vivo,Vivo X50,1-Jun-20,6.5,128,Excellent,17999,24600,refurb
Vivo,Vivo X50,1-Jun-20,6.5,256,Excellent,19299,30800,refurb
Vivo,Vivo X50,1-Jun-20,6.5,128,Fair,16699,24600,refurb
Vivo,Vivo X50,1-Jun-20,6.5,256,Fair,17899,30800,refurb
Vivo,Vivo X50,1-Jun-20,6.5,128,Good,17299,24600,refurb
Vivo,Vivo X50,1-Jun-20,6.5,256,Good,18599,30800,refurb
Vivo,Vivo X50 Pro,1-Jun-20,6.5,256,Excellent,27099,41999,refurb
Vivo,Vivo X50 Pro,1-Jun-20,6.5,256,Good,26099,41999,refurb
Vivo,Vivo X60,25-Mar-21,5.7,128,Excellent,19799,32300,refurb
Vivo,Vivo X60,25-Mar-21,5.7,256,Excellent,21699,41200,refurb
Vivo,Vivo X60,25-Mar-21,5.7,128,Fair,18699,32300,refurb
Vivo,Vivo X60,25-Mar-21,5.7,256,Fair,19799,41200,refurb
Vivo,Vivo X60,25-Mar-21,5.7,128,Good,19399,32300,refurb
Vivo,Vivo X60,25-Mar-21,5.7,256,Good,20899,41200,refurb
Vivo,Vivo X60 Pro,25-Mar-21,5.7,256,Excellent,27399,44990,refurb
Vivo,Vivo X60 Pro,25-Mar-21,5.7,256,Fair,25399,44990,refurb
Vivo,Vivo X60 Pro,25-Mar-21,5.7,256,Good,26399,44990,refurb
Vivo,Vivo X60 Pro Plus,25-Mar-21,5.7,256,Excellent,35199,52399,refurb
Vivo,Vivo X60 Pro Plus,25-Mar-21,5.7,256,Fair,32599,52399,refurb
Vivo,Vivo X60 Pro Plus,25-Mar-21,5.7,256,Good,33899,52399,refurb
Vivo,Vivo X70 Pro,30-Sep-21,5.2,128,Excellent,26999,45500,refurb
Vivo,Vivo X70 Pro,30-Sep-21,5.2,256,Excellent,29649,54600,refurb
Vivo,Vivo X70 Pro,30-Sep-21,5.2,128,Fair,24999,45500,refurb
Vivo,Vivo X70 Pro,30-Sep-21,5.2,256,Fair,26699,54600,refurb
Vivo,Vivo X70 Pro,30-Sep-21,5.2,128,Good,25999,45500,refurb
Vivo,Vivo X70 Pro,30-Sep-21,5.2,256,Good,28549,54600,refurb
Vivo,Vivo X70 Pro Plus,30-Sep-21,5.2,256,Excellent,37699,59999,refurb
Vivo,Vivo X70 Pro Plus,30-Sep-21,5.2,256,Good,36299,59999,refurb
Vivo,Vivo X80,18-May-22,4.5,128,Excellent,29899,61800,refurb
Vivo,Vivo X80,18-May-22,4.5,256,Excellent,33499,66600,refurb
Vivo,Vivo X80,18-May-22,4.5,128,Fair,27699,61800,refurb
Vivo,Vivo X80,18-May-22,4.5,256,Fair,30999,66600,refurb
Vivo,Vivo X80,18-May-22,4.5,128,Good,28799,61800,refurb
Vivo,Vivo X80,18-May-22,4.5,256,Good,32199,66600,refurb
Vivo,Vivo X80 Pro,18-May-22,4.5,256,Excellent,37499,79999,refurb
Vivo,Vivo X80 Pro,18-May-22,4.5,256,Good,36099,79999,refurb
Vivo,Vivo X90,26-Apr-23,3.6,256,Excellent,34399,99499,refurb
Vivo,Vivo X90,26-Apr-23,3.6,256,Fair,31799,99499,refurb
Vivo,Vivo X90,26-Apr-23,3.6,256,Good,33099,99499,refurb
Vivo,Vivo X90 Pro,26-Apr-23,3.6,256,Excellent,39699,94499,refurb
Vivo,Vivo X90 Pro,26-Apr-23,3.6,256,Fair,37199,94499,refurb
Vivo,Vivo X90 Pro,26-Apr-23,3.6,256,Good,38699,94499,refurb
Vivo,Vivo Y01,16-May-22,4.6,32,Excellent,8399,7999,refurb
Vivo,Vivo Y01,16-May-22,4.6,32,Fair,7899,7999,refurb
Vivo,Vivo Y01,16-May-22,4.6,32,Good,8099,7999,refurb
Vivo,Vivo Y02,5-Dec-22,4.0,32,Excellent,9249,12999,refurb
Vivo,Vivo Y02,5-Dec-22,4.0,32,Fair,8099,12999,refurb
Vivo,Vivo Y02,5-Dec-22,4.0,32,Good,8949,12999,refurb
Vivo,Vivo Y02T,23-May-23,3.5,64,Excellent,7099,10199,refurb
Vivo,Vivo Y02T,23-May-23,3.5,64,Fair,6699,10199,refurb
Vivo,Vivo Y02T,23-May-23,3.5,64,Good,6899,10199,refurb
Vivo,Vivo Y100 5G,16-Feb-23,3.8,128,Excellent,15599,25999,refurb
Vivo,Vivo Y100 5G,16-Feb-23,3.8,128,Fair,14499,25999,refurb
Vivo,Vivo Y100 5G,16-Feb-23,3.8,128,Good,14999,25999,refurb
Vivo,Vivo Y100A 5G,11-Apr-23,3.6,128,Excellent,15599,26599,refurb
Vivo,Vivo Y100A 5G,11-Apr-23,3.6,256,Excellent,18399,25299,refurb
Vivo,Vivo Y100A 5G,11-Apr-23,3.6,128,Fair,14599,26599,refurb
Vivo,Vivo Y100A 5G,11-Apr-23,3.6,256,Fair,17099,25299,refurb
Vivo,Vivo Y100A 5G,11-Apr-23,3.6,128,Good,15099,26599,refurb
Vivo,Vivo Y100A 5G,11-Apr-23,3.6,256,Good,17699,25299,refurb
Vivo,Vivo Y11 2019,21-Dec-19,7.0,32,Excellent,10199,10699,refurb
Vivo,Vivo Y11 2019,21-Dec-19,7.0,32,Fair,9599,10699,refurb
Vivo,Vivo Y11 2019,21-Dec-19,7.0,32,Good,9899,10699,refurb
Vivo,Vivo Y11 5G,20-Mar-26,0.7,64,Excellent,15399,16699,refurb
Vivo,Vivo Y11 5G,20-Mar-26,0.7,128,Excellent,16999,16699,refurb
Vivo,Vivo Y11 5G,20-Mar-26,0.7,64,Fair,14299,16699,refurb
Vivo,Vivo Y11 5G,20-Mar-26,0.7,128,Fair,15799,16699,refurb
Vivo,Vivo Y11 5G,20-Mar-26,0.7,64,Good,14799,16699,refurb
Vivo,Vivo Y11 5G,20-Mar-26,0.7,128,Good,16399,16699,refurb
Vivo,Vivo Y12,5-Jun-19,7.5,32,Excellent,8899,13000,refurb
Vivo,Vivo Y12,5-Jun-19,7.5,64,Excellent,9499,12000,refurb
Vivo,Vivo Y12,5-Jun-19,7.5,32,Fair,8299,13000,refurb
Vivo,Vivo Y12,5-Jun-19,7.5,64,Fair,8899,12000,refurb
Vivo,Vivo Y12,5-Jun-19,7.5,32,Good,8599,13000,refurb
Vivo,Vivo Y12,5-Jun-19,7.5,64,Good,9049,12000,refurb
Vivo,Vivo Y12G,5-Aug-21,5.3,32,Excellent,9699,12200,refurb
Vivo,Vivo Y12G,5-Aug-21,5.3,64,Excellent,10399,13500,refurb
Vivo,Vivo Y12G,5-Aug-21,5.3,32,Fair,9099,12200,refurb
Vivo,Vivo Y12G,5-Aug-21,5.3,64,Fair,9699,13500,refurb
Vivo,Vivo Y12G,5-Aug-21,5.3,32,Good,9399,12200,refurb
Vivo,Vivo Y12G,5-Aug-21,5.3,64,Good,9999,13500,refurb
Vivo,Vivo Y12s,12-Jan-21,5.9,32,Excellent,9999,13990,refurb
Vivo,Vivo Y12s,12-Jan-21,5.9,32,Fair,9399,13990,refurb
Vivo,Vivo Y12s,12-Jan-21,5.9,32,Good,9699,13990,refurb
Vivo,Vivo Y15 2019,28-May-19,7.5,64,Excellent,11599,15990,refurb
Vivo,Vivo Y15 2019,28-May-19,7.5,64,Fair,10799,15990,refurb
Vivo,Vivo Y15 2019,28-May-19,7.5,64,Good,11199,15990,refurb
Vivo,Vivo Y15c,9-May-22,4.6,32,Excellent,9099,10800,refurb
Vivo,Vivo Y15c,9-May-22,4.6,64,Excellent,9799,13900,refurb
Vivo,Vivo Y15c,9-May-22,4.6,32,Fair,8499,10800,refurb
Vivo,Vivo Y15c,9-May-22,4.6,64,Fair,9199,13900,refurb
Vivo,Vivo Y15c,9-May-22,4.6,32,Good,8799,10800,refurb
Vivo,Vivo Y15c,9-May-22,4.6,64,Good,9499,13900,refurb
Vivo,Vivo Y15s 2021,18-Feb-22,4.8,32,Excellent,9399,13990,refurb
Vivo,Vivo Y15s 2021,18-Feb-22,4.8,32,Fair,8799,13990,refurb
Vivo,Vivo Y15s 2021,18-Feb-22,4.8,32,Good,9099,13990,refurb
Vivo,Vivo Y16,22-Sep-22,4.2,32,Excellent,7599,11699,refurb
Vivo,Vivo Y16,22-Sep-22,4.2,64,Excellent,8099,17499,refurb
Vivo,Vivo Y16,22-Sep-22,4.2,128,Excellent,9099,12999,refurb
Vivo,Vivo Y16,22-Sep-22,4.2,32,Fair,7199,11699,refurb
Vivo,Vivo Y16,22-Sep-22,4.2,64,Fair,7899,17499,refurb
Vivo,Vivo Y16,22-Sep-22,4.2,128,Fair,8499,12999,refurb
Vivo,Vivo Y16,22-Sep-22,4.2,32,Good,7399,11699,refurb
Vivo,Vivo Y16,22-Sep-22,4.2,64,Good,8099,17499,refurb
Vivo,Vivo Y16,22-Sep-22,4.2,128,Good,8799,12999,refurb
Vivo,Vivo Y17s,2-Oct-23,3.2,64,Excellent,9899,10999,refurb
Vivo,Vivo Y17s,2-Oct-23,3.2,128,Excellent,10699,11899,refurb
Vivo,Vivo Y17s,2-Oct-23,3.2,64,Fair,9299,10999,refurb
Vivo,Vivo Y17s,2-Oct-23,3.2,128,Fair,9999,11899,refurb
Vivo,Vivo Y17s,2-Oct-23,3.2,64,Good,9599,10999,refurb
Vivo,Vivo Y17s,2-Oct-23,3.2,128,Good,10299,11899,refurb
Vivo,Vivo Y18,3-May-24,2.6,64,Excellent,7899,11599,refurb
Vivo,Vivo Y18,3-May-24,2.6,128,Excellent,8499,12299,refurb
Vivo,Vivo Y18,3-May-24,2.6,64,Fair,7499,11599,refurb
Vivo,Vivo Y18,3-May-24,2.6,128,Fair,7899,12299,refurb
Vivo,Vivo Y18,3-May-24,2.6,64,Good,7699,11599,refurb
Vivo,Vivo Y18,3-May-24,2.6,128,Good,8199,12299,refurb
Vivo,Vivo Y18T,12-Nov-24,2.1,128,Excellent,9899,12299,refurb
Vivo,Vivo Y18T,12-Nov-24,2.1,128,Fair,9299,12299,refurb
Vivo,Vivo Y18T,12-Nov-24,2.1,128,Good,9599,12299,refurb
Vivo,Vivo Y18e,29-Apr-24,2.6,64,Excellent,8099,9499,refurb
Vivo,Vivo Y18e,29-Apr-24,2.6,64,Fair,7699,9499,refurb
Vivo,Vivo Y18e,29-Apr-24,2.6,64,Good,7899,9499,refurb
Vivo,Vivo Y18i,26-Jul-24,2.4,64,Excellent,7499,10299,refurb
Vivo,Vivo Y18i,26-Jul-24,2.4,64,Fair,7099,10299,refurb
Vivo,Vivo Y18i,26-Jul-24,2.4,64,Good,7299,10299,refurb
Vivo,Vivo Y19,15-Nov-19,7.0,128,Excellent,11899,20000,refurb
Vivo,Vivo Y19,15-Nov-19,7.0,128,Fair,11099,20000,refurb
Vivo,Vivo Y19,15-Nov-19,7.0,128,Good,11499,20000,refurb
Vivo,Vivo Y19 5G,1-May-25,1.6,64,Excellent,11199,11799,refurb
Vivo,Vivo Y19 5G,1-May-25,1.6,128,Excellent,12299,14699,refurb
Vivo,Vivo Y19 5G,1-May-25,1.6,64,Fair,10299,11799,refurb
Vivo,Vivo Y19 5G,1-May-25,1.6,128,Fair,11899,14699,refurb
Vivo,Vivo Y19 5G,1-May-25,1.6,64,Good,10799,11799,refurb
Vivo,Vivo Y19 5G,1-May-25,1.6,128,Good,11899,14699,refurb
Vivo,Vivo Y19e,20-Mar-25,1.7,64,Excellent,9499,9599,refurb
Vivo,Vivo Y19e,20-Mar-25,1.7,64,Fair,8899,9599,refurb
Vivo,Vivo Y19e,20-Mar-25,1.7,64,Good,9199,9599,refurb
Vivo,Vivo Y19s 5G,2-Nov-25,1.1,64,Excellent,11199,11899,refurb
Vivo,Vivo Y19s 5G,2-Nov-25,1.1,128,Excellent,12599,17499,refurb
Vivo,Vivo Y19s 5G,2-Nov-25,1.1,64,Fair,10399,11899,refurb
Vivo,Vivo Y19s 5G,2-Nov-25,1.1,128,Fair,12499,17499,refurb
Vivo,Vivo Y19s 5G,2-Nov-25,1.1,64,Good,10799,11899,refurb
Vivo,Vivo Y19s 5G,2-Nov-25,1.1,128,Good,12199,17499,refurb
Vivo,Vivo Y1s,26-Nov-20,6.0,32,Excellent,8549,11000,refurb
Vivo,Vivo Y1s,26-Nov-20,6.0,32,Fair,7949,11000,refurb
Vivo,Vivo Y1s,26-Nov-20,6.0,32,Good,8249,11000,refurb
Vivo,Vivo Y20,26-Aug-20,6.3,64,Excellent,11099,19000,refurb
Vivo,Vivo Y20,26-Aug-20,6.3,64,Fair,10199,19000,refurb
Vivo,Vivo Y20,26-Aug-20,6.3,64,Good,10699,19000,refurb
Vivo,Vivo Y200 5G,23-Oct-23,3.1,128,Excellent,16899,21399,refurb
Vivo,Vivo Y200 5G,23-Oct-23,3.1,256,Excellent,18099,29299,refurb
Vivo,Vivo Y200 5G,23-Oct-23,3.1,128,Fair,15699,21399,refurb
Vivo,Vivo Y200 5G,23-Oct-23,3.1,256,Fair,16799,29299,refurb
Vivo,Vivo Y200 5G,23-Oct-23,3.1,128,Good,16299,21399,refurb
Vivo,Vivo Y200 5G,23-Oct-23,3.1,256,Good,17399,29299,refurb
Vivo,Vivo Y200 Pro 5G,21-May-24,2.5,128,Excellent,18999,32199,refurb
Vivo,Vivo Y200 Pro 5G,21-May-24,2.5,128,Fair,17699,32199,refurb
Vivo,Vivo Y200 Pro 5G,21-May-24,2.5,128,Good,18299,32199,refurb
Vivo,Vivo Y200e 5G,22-Feb-24,2.8,128,Excellent,16799,21999,refurb
Vivo,Vivo Y200e 5G,22-Feb-24,2.8,128,Fair,16199,21999,refurb
Vivo,Vivo Y200e 5G,22-Feb-24,2.8,128,Good,16199,21999,refurb
Vivo,Vivo Y20A,30-Dec-20,5.9,64,Excellent,8999,15490,refurb
Vivo,Vivo Y20A,30-Dec-20,5.9,64,Fair,8399,15490,refurb
Vivo,Vivo Y20A,30-Dec-20,5.9,64,Good,8699,15490,refurb
Vivo,Vivo Y20G,19-Jan-21,5.9,64,Excellent,11199,13300,refurb
Vivo,Vivo Y20G,19-Jan-21,5.9,128,Excellent,11999,16900,refurb
Vivo,Vivo Y20G,19-Jan-21,5.9,64,Fair,10299,13300,refurb
Vivo,Vivo Y20G,19-Jan-21,5.9,128,Fair,11199,16900,refurb
Vivo,Vivo Y20G,19-Jan-21,5.9,64,Good,10799,13300,refurb
Vivo,Vivo Y20G,19-Jan-21,5.9,128,Good,11599,16900,refurb
Vivo,Vivo Y20T,11-Oct-21,5.1,64,Excellent,13499,19490,refurb
Vivo,Vivo Y20T,11-Oct-21,5.1,64,Fair,12499,19490,refurb
Vivo,Vivo Y20T,11-Oct-21,5.1,64,Good,12999,19490,refurb
Vivo,Vivo Y20i,26-Aug-20,6.3,64,Excellent,10599,11490,refurb
Vivo,Vivo Y20i,26-Aug-20,6.3,64,Fair,9799,11490,refurb
Vivo,Vivo Y20i,26-Aug-20,6.3,64,Good,10099,11490,refurb
Vivo,Vivo Y21 2021,19-Aug-21,5.3,64,Excellent,9499,14200,refurb
Vivo,Vivo Y21 2021,19-Aug-21,5.3,128,Excellent,10099,17600,refurb
Vivo,Vivo Y21 2021,19-Aug-21,5.3,64,Fair,8899,14200,refurb
Vivo,Vivo Y21 2021,19-Aug-21,5.3,128,Fair,9499,17600,refurb
Vivo,Vivo Y21 2021,19-Aug-21,5.3,64,Good,9199,14200,refurb
Vivo,Vivo Y21 2021,19-Aug-21,5.3,128,Good,9799,17600,refurb
Vivo,Vivo Y21 5G,20-Mar-26,0.7,128,Excellent,23199,23299,refurb
Vivo,Vivo Y21 5G,20-Mar-26,0.7,128,Fair,21499,23299,refurb
Vivo,Vivo Y21 5G,20-Mar-26,0.7,128,Good,22299,23299,refurb
Vivo,Vivo Y21G,7-Apr-22,4.7,64,Excellent,11699,17990,refurb
Vivo,Vivo Y21G,7-Apr-22,4.7,64,Fair,10899,17990,refurb
Vivo,Vivo Y21G,7-Apr-22,4.7,64,Good,11299,17990,refurb
Vivo,Vivo Y21T,3-Jan-22,4.9,128,Excellent,11599,19990,refurb
Vivo,Vivo Y21T,3-Jan-22,4.9,128,Fair,10799,19990,refurb
Vivo,Vivo Y21T,3-Jan-22,4.9,128,Good,11199,19990,refurb
Vivo,Vivo Y21a,21-Jan-22,4.9,64,Excellent,11699,17990,refurb
Vivo,Vivo Y21a,21-Jan-22,4.9,64,Fair,10899,17990,refurb
Vivo,Vivo Y21a,21-Jan-22,4.9,64,Good,11299,17990,refurb
Vivo,Vivo Y21e,14-Jan-22,4.9,64,Excellent,10799,16990,refurb
Vivo,Vivo Y21e,14-Jan-22,4.9,64,Fair,9899,16990,refurb
Vivo,Vivo Y21e,14-Jan-22,4.9,64,Good,10299,16990,refurb
Vivo,Vivo Y22 2022,12-Sep-22,4.2,64,Excellent,9899,14899,refurb
Vivo,Vivo Y22 2022,12-Sep-22,4.2,128,Excellent,10899,17299,refurb
Vivo,Vivo Y22 2022,12-Sep-22,4.2,64,Fair,9299,14899,refurb
Vivo,Vivo Y22 2022,12-Sep-22,4.2,128,Fair,10099,17299,refurb
Vivo,Vivo Y22 2022,12-Sep-22,4.2,64,Good,9599,14899,refurb
Vivo,Vivo Y22 2022,12-Sep-22,4.2,128,Good,10499,17299,refurb
Vivo,Vivo Y27,20-Jul-23,3.4,128,Excellent,11699,15000,refurb
Vivo,Vivo Y27,20-Jul-23,3.4,128,Fair,10899,15000,refurb
Vivo,Vivo Y27,20-Jul-23,3.4,128,Good,11299,15000,refurb
Vivo,Vivo Y28 5G,8-Jan-24,2.9,128,Excellent,13299,20099,refurb
Vivo,Vivo Y28 5G,8-Jan-24,2.9,128,Fair,12399,20099,refurb
Vivo,Vivo Y28 5G,8-Jan-24,2.9,128,Good,12799,20099,refurb
Vivo,Vivo Y28e 5G,8-Jul-24,2.4,64,Excellent,9699,14999,refurb
Vivo,Vivo Y28e 5G,8-Jul-24,2.4,128,Excellent,11699,15999,refurb
Vivo,Vivo Y28e 5G,8-Jul-24,2.4,64,Fair,9099,14999,refurb
Vivo,Vivo Y28e 5G,8-Jul-24,2.4,128,Fair,10899,15999,refurb
Vivo,Vivo Y28e 5G,8-Jul-24,2.4,64,Good,9399,14999,refurb
Vivo,Vivo Y28e 5G,8-Jul-24,2.4,128,Good,11299,15999,refurb
Vivo,Vivo Y28s 5G,2-Jul-24,2.4,128,Excellent,12499,20999,refurb
Vivo,Vivo Y28s 5G,2-Jul-24,2.4,128,Fair,11699,20999,refurb
Vivo,Vivo Y28s 5G,2-Jul-24,2.4,128,Good,12099,20999,refurb
Vivo,Vivo Y29 5G,24-Dec-24,1.9,128,Excellent,14799,21899,refurb
Vivo,Vivo Y29 5G,24-Dec-24,1.9,256,Excellent,16999,19499,refurb
Vivo,Vivo Y29 5G,24-Dec-24,1.9,128,Fair,13799,21899,refurb
Vivo,Vivo Y29 5G,24-Dec-24,1.9,256,Fair,15799,19499,refurb
Vivo,Vivo Y29 5G,24-Dec-24,1.9,128,Good,14299,21899,refurb
Vivo,Vivo Y29 5G,24-Dec-24,1.9,256,Good,16399,19499,refurb
Vivo,Vivo Y30,7-May-20,6.6,128,Excellent,11599,26399,refurb
Vivo,Vivo Y30,7-May-20,6.6,128,Fair,10749,26399,refurb
Vivo,Vivo Y30,7-May-20,6.6,128,Good,11199,26399,refurb
Vivo,Vivo Y300 5G,21-Nov-24,2.0,128,Excellent,18599,28299,refurb
Vivo,Vivo Y300 5G,21-Nov-24,2.0,256,Excellent,19799,30799,refurb
Vivo,Vivo Y300 5G,21-Nov-24,2.0,128,Fair,17199,28299,refurb
Vivo,Vivo Y300 5G,21-Nov-24,2.0,256,Fair,18499,30799,refurb
Vivo,Vivo Y300 5G,21-Nov-24,2.0,128,Good,17899,28299,refurb
Vivo,Vivo Y300 5G,21-Nov-24,2.0,256,Good,19199,30799,refurb
Vivo,Vivo Y300 Plus 5G,10-Oct-24,2.1,128,Excellent,19799,30799,refurb
Vivo,Vivo Y300 Plus 5G,10-Oct-24,2.1,128,Fair,18399,30799,refurb
Vivo,Vivo Y300 Plus 5G,10-Oct-24,2.1,128,Good,19099,30799,refurb
Vivo,Vivo Y31 2021,20-Jan-21,5.9,128,Excellent,16999,20999,refurb
Vivo,Vivo Y31 2021,20-Jan-21,5.9,128,Fair,15799,20999,refurb
Vivo,Vivo Y31 2021,20-Jan-21,5.9,128,Good,16399,20999,refurb
Vivo,Vivo Y31 5G,13-Sep-25,1.2,128,Excellent,18099,23299,refurb
Vivo,Vivo Y31 5G,13-Sep-25,1.2,128,Fair,16999,23299,refurb
Vivo,Vivo Y31 5G,13-Sep-25,1.2,128,Good,17449,23299,refurb
Vivo,Vivo Y31 Pro 5G,13-Sep-25,1.2,128,Excellent,21099,25499,refurb
Vivo,Vivo Y31 Pro 5G,13-Sep-25,1.2,256,Excellent,22599,24199,refurb
Vivo,Vivo Y31 Pro 5G,13-Sep-25,1.2,128,Fair,19399,25499,refurb
Vivo,Vivo Y31 Pro 5G,13-Sep-25,1.2,256,Fair,20899,24199,refurb
Vivo,Vivo Y31 Pro 5G,13-Sep-25,1.2,128,Good,20199,25499,refurb
Vivo,Vivo Y31 Pro 5G,13-Sep-25,1.2,256,Good,21699,24199,refurb
Vivo,Vivo Y33T,10-Jan-22,4.9,128,Excellent,13699,22990,refurb
Vivo,Vivo Y33T,10-Jan-22,4.9,128,Fair,12699,22990,refurb
Vivo,Vivo Y33T,10-Jan-22,4.9,128,Good,13199,22990,refurb
Vivo,Vivo Y33s,23-Aug-21,5.3,128,Excellent,13199,17299,refurb
Vivo,Vivo Y33s,23-Aug-21,5.3,128,Fair,12299,17299,refurb
Vivo,Vivo Y33s,23-Aug-21,5.3,128,Good,12699,17299,refurb
Vivo,Vivo Y36,22-Jun-23,3.4,128,Excellent,13699,16800,refurb
Vivo,Vivo Y36,22-Jun-23,3.4,128,Fair,12799,16800,refurb
Vivo,Vivo Y36,22-Jun-23,3.4,128,Good,13199,16800,refurb
Vivo,Vivo Y39 5G,27-Mar-25,1.7,128,Excellent,16099,20399,refurb
Vivo,Vivo Y39 5G,27-Mar-25,1.7,256,Excellent,17199,21399,refurb
Vivo,Vivo Y39 5G,27-Mar-25,1.7,128,Fair,14899,20399,refurb
Vivo,Vivo Y39 5G,27-Mar-25,1.7,256,Fair,15849,21399,refurb
Vivo,Vivo Y39 5G,27-Mar-25,1.7,128,Good,15499,20399,refurb
Vivo,Vivo Y39 5G,27-Mar-25,1.7,256,Good,16599,21399,refurb
Vivo,Vivo Y3s 2021,18-Oct-21,5.1,32,Excellent,10299,17399,refurb
Vivo,Vivo Y3s 2021,18-Oct-21,5.1,32,Fair,9699,17399,refurb
Vivo,Vivo Y3s 2021,18-Oct-21,5.1,32,Good,9999,17399,refurb
Vivo,Vivo Y400 5G,4-Aug-25,1.3,128,Excellent,25599,23999,refurb
Vivo,Vivo Y400 5G,4-Aug-25,1.3,256,Excellent,27399,26199,refurb
Vivo,Vivo Y400 5G,4-Aug-25,1.3,128,Fair,23699,23999,refurb
Vivo,Vivo Y400 5G,4-Aug-25,1.3,256,Fair,25399,26199,refurb
Vivo,Vivo Y400 5G,4-Aug-25,1.3,128,Good,24599,23999,refurb
Vivo,Vivo Y400 5G,4-Aug-25,1.3,256,Good,26399,26199,refurb
Vivo,Vivo Y400 Pro 5G,20-Jun-25,1.5,128,Excellent,22999,28099,refurb
Vivo,Vivo Y400 Pro 5G,20-Jun-25,1.5,256,Excellent,24699,30799,refurb
Vivo,Vivo Y400 Pro 5G,20-Jun-25,1.5,128,Fair,21399,28099,refurb
Vivo,Vivo Y400 Pro 5G,20-Jun-25,1.5,256,Fair,22899,30799,refurb
Vivo,Vivo Y400 Pro 5G,20-Jun-25,1.5,128,Good,22199,28099,refurb
Vivo,Vivo Y400 Pro 5G,20-Jun-25,1.5,256,Good,23799,30799,refurb
Vivo,Vivo Y50,6-Apr-20,6.7,128,Excellent,13399,16400,refurb
Vivo,Vivo Y50,6-Apr-20,6.7,128,Fair,12399,16400,refurb
Vivo,Vivo Y50,6-Apr-20,6.7,128,Good,12899,16400,refurb
Vivo,Vivo Y51 2020,7-Dec-20,6.0,128,Excellent,14699,17890,refurb
Vivo,Vivo Y51 2020,7-Dec-20,6.0,128,Fair,13699,17890,refurb
Vivo,Vivo Y51 2020,7-Dec-20,6.0,128,Good,14199,17890,refurb
Vivo,Vivo Y51 Pro 5G,11-Mar-26,0.7,128,Excellent,28799,27899,refurb
Vivo,Vivo Y51 Pro 5G,11-Mar-26,0.7,256,Excellent,31299,37999,refurb
Vivo,Vivo Y51 Pro 5G,11-Mar-26,0.7,128,Fair,26599,27899,refurb
Vivo,Vivo Y51 Pro 5G,11-Mar-26,0.7,256,Fair,28899,37999,refurb
Vivo,Vivo Y51 Pro 5G,11-Mar-26,0.7,128,Good,27699,27899,refurb
Vivo,Vivo Y51 Pro 5G,11-Mar-26,0.7,256,Good,30099,37999,refurb
Vivo,Vivo Y51A,11-Jan-21,5.9,128,Excellent,15799,18800,refurb
Vivo,Vivo Y51A,11-Jan-21,5.9,128,Fair,14699,18800,refurb
Vivo,Vivo Y51A,11-Jan-21,5.9,128,Good,15099,18800,refurb
Vivo,Vivo Y53s,9-Aug-21,5.3,128,Excellent,7399,22990,refurb
Vivo,Vivo Y53s,9-Aug-21,5.3,128,Fair,6999,22990,refurb
Vivo,Vivo Y53s,9-Aug-21,5.3,128,Good,7199,22990,refurb
Vivo,Vivo Y56 5G,16-Feb-23,3.8,128,Excellent,11499,22799,refurb
Vivo,Vivo Y56 5G,16-Feb-23,3.8,128,Fair,10999,22799,refurb
Vivo,Vivo Y56 5G,16-Feb-23,3.8,128,Good,11099,22799,refurb
Vivo,Vivo Y58 5G,20-Jun-24,2.5,128,Excellent,15999,17099,refurb
Vivo,Vivo Y58 5G,20-Jun-24,2.5,128,Fair,14799,17099,refurb
Vivo,Vivo Y58 5G,20-Jun-24,2.5,128,Good,15399,17099,refurb
Vivo,Vivo Y72 5G,15-Jul-21,5.4,128,Excellent,13499,22319,refurb
Vivo,Vivo Y72 5G,15-Jul-21,5.4,128,Fair,12499,22319,refurb
Vivo,Vivo Y72 5G,15-Jul-21,5.4,128,Good,12999,22319,refurb
Vivo,Vivo Y73,10-Jun-21,5.5,128,Excellent,13899,19699,refurb
Vivo,Vivo Y73,10-Jun-21,5.5,128,Fair,12899,19699,refurb
Vivo,Vivo Y73,10-Jun-21,5.5,128,Good,13399,19699,refurb
Vivo,Vivo Y75,20-May-22,4.5,128,Excellent,15399,19999,refurb
Vivo,Vivo Y75,20-May-22,4.5,128,Fair,14149,19999,refurb
Vivo,Vivo Y75,20-May-22,4.5,128,Good,14799,19999,refurb
Vivo,Vivo Y75 5G,27-Jan-22,4.8,128,Excellent,15799,21899,refurb
Vivo,Vivo Y75 5G,27-Jan-22,4.8,128,Fair,14699,21899,refurb
Vivo,Vivo Y75 5G,27-Jan-22,4.8,128,Good,15199,21899,refurb
Vivo,Vivo Y90,5-Jul-19,7.4,16,Excellent,8499,9959,refurb
Vivo,Vivo Y90,5-Jul-19,7.4,16,Fair,7999,9959,refurb
Vivo,Vivo Y90,5-Jul-19,7.4,16,Good,8199,9959,refurb
Vivo,Vivo Y91i,5-Mar-19,7.7,16,Excellent,8099,8600,refurb
Vivo,Vivo Y91i,5-Mar-19,7.7,32,Excellent,9049,10600,refurb
Vivo,Vivo Y91i,5-Mar-19,7.7,16,Fair,7699,8600,refurb
Vivo,Vivo Y91i,5-Mar-19,7.7,32,Fair,8449,10600,refurb
Vivo,Vivo Y91i,5-Mar-19,7.7,16,Good,7899,8600,refurb
Vivo,Vivo Y91i,5-Mar-19,7.7,32,Good,8549,10600,refurb
Vivo,Vivo Z1 Pro,5-Jul-19,7.4,64,Excellent,12049,15000,refurb
Vivo,Vivo Z1 Pro,5-Jul-19,7.4,128,Excellent,13849,17600,refurb
Vivo,Vivo Z1 Pro,5-Jul-19,7.4,64,Fair,11249,15000,refurb
Vivo,Vivo Z1 Pro,5-Jul-19,7.4,128,Fair,12949,17600,refurb
Vivo,Vivo Z1 Pro,5-Jul-19,7.4,64,Good,11649,15000,refurb
Vivo,Vivo Z1 Pro,5-Jul-19,7.4,128,Good,13399,17600,refurb
Vivo,Vivo Z1x,5-Sep-19,7.2,64,Excellent,13299,15600,refurb
Vivo,Vivo Z1x,5-Sep-19,7.2,128,Excellent,15099,18200,refurb
Vivo,Vivo Z1x,5-Sep-19,7.2,64,Fair,12499,15600,refurb
Vivo,Vivo Z1x,5-Sep-19,7.2,128,Fair,14099,18200,refurb
Vivo,Vivo Z1x,5-Sep-19,7.2,64,Good,12899,15600,refurb
Vivo,Vivo Z1x,5-Sep-19,7.2,128,Good,14599,18200,refurb
Vivo,iQOO 11 5G,10-Jan-23,3.9,256,Excellent,32999,64999,refurb
Vivo,iQOO 11 5G,10-Jan-23,3.9,256,Fair,29499,64999,refurb
Vivo,iQOO 11 5G,10-Jan-23,3.9,256,Good,31699,64999,refurb
Vivo,iQOO 12 5G,12-Dec-23,3.0,256,Excellent,37499,70599,refurb
Vivo,iQOO 12 5G,12-Dec-23,3.0,512,Excellent,39899,74499,refurb
Vivo,iQOO 12 5G,12-Dec-23,3.0,256,Fair,35799,70599,refurb
Vivo,iQOO 12 5G,12-Dec-23,3.0,512,Fair,37399,74499,refurb
Vivo,iQOO 12 5G,12-Dec-23,3.0,256,Good,36049,70599,refurb
Vivo,iQOO 12 5G,12-Dec-23,3.0,512,Good,38899,74499,refurb
Vivo,iQOO 13 5G,3-Dec-24,2.0,256,Excellent,47299,76999,refurb
Vivo,iQOO 13 5G,3-Dec-24,2.0,512,Excellent,51499,76999,refurb
Vivo,iQOO 13 5G,3-Dec-24,2.0,256,Fair,43799,76999,refurb
Vivo,iQOO 13 5G,3-Dec-24,2.0,512,Fair,47499,76999,refurb
Vivo,iQOO 13 5G,3-Dec-24,2.0,256,Good,45499,76999,refurb
Vivo,iQOO 13 5G,3-Dec-24,2.0,512,Good,49049,76999,refurb
Vivo,iQOO 15 5G,26-Nov-25,1.0,256,Excellent,64799,70199,refurb
Vivo,iQOO 15 5G,26-Nov-25,1.0,512,Excellent,71399,76999,refurb
Vivo,iQOO 15 5G,26-Nov-25,1.0,256,Fair,59599,70199,refurb
Vivo,iQOO 15 5G,26-Nov-25,1.0,512,Fair,65799,76999,refurb
Vivo,iQOO 15 5G,26-Nov-25,1.0,256,Good,62299,70199,refurb
Vivo,iQOO 15 5G,26-Nov-25,1.0,512,Good,68499,76999,refurb
Vivo,iQOO 15R,24-Feb-26,0.8,256,Excellent,43649,53990,refurb
Vivo,iQOO 15R,24-Feb-26,0.8,512,Excellent,48799,55499,refurb
Vivo,iQOO 15R,24-Feb-26,0.8,256,Fair,38999,53990,refurb
Vivo,iQOO 15R,24-Feb-26,0.8,512,Fair,45099,55499,refurb
Vivo,iQOO 15R,24-Feb-26,0.8,256,Good,39699,53990,refurb
Vivo,iQOO 15R,24-Feb-26,0.8,512,Good,46899,55499,refurb
Vivo,iQOO 3,25-Feb-20,6.8,128,Excellent,18599,33199,refurb
Vivo,iQOO 3,25-Feb-20,6.8,256,Excellent,19799,29800,refurb
Vivo,iQOO 3,25-Feb-20,6.8,128,Fair,17199,33199,refurb
Vivo,iQOO 3,25-Feb-20,6.8,256,Fair,18499,29800,refurb
Vivo,iQOO 3,25-Feb-20,6.8,128,Good,17899,33199,refurb
Vivo,iQOO 3,25-Feb-20,6.8,256,Good,19199,29800,refurb
Vivo,iQOO 3 5G,4-Mar-20,6.7,256,Excellent,19799,46990,refurb
Vivo,iQOO 3 5G,4-Mar-20,6.7,256,Fair,18899,46990,refurb
Vivo,iQOO 3 5G,4-Mar-20,6.7,256,Good,19599,46990,refurb
Vivo,iQOO 7 5G,1-May-21,5.6,128,Excellent,18699,33200,refurb
Vivo,iQOO 7 5G,1-May-21,5.6,256,Excellent,20699,37600,refurb
Vivo,iQOO 7 5G,1-May-21,5.6,128,Fair,17299,33200,refurb
Vivo,iQOO 7 5G,1-May-21,5.6,256,Fair,18599,37600,refurb
Vivo,iQOO 7 5G,1-May-21,5.6,128,Good,17999,33200,refurb
Vivo,iQOO 7 5G,1-May-21,5.6,256,Good,20049,37600,refurb
Vivo,iQOO 7 Legend 5G,1-May-21,5.6,128,Excellent,23599,36500,refurb
Vivo,iQOO 7 Legend 5G,1-May-21,5.6,256,Excellent,25199,40900,refurb
Vivo,iQOO 7 Legend 5G,1-May-21,5.6,128,Fair,21899,36500,refurb
Vivo,iQOO 7 Legend 5G,1-May-21,5.6,128,Good,22699,36500,refurb
Vivo,iQOO 7 Legend 5G,1-May-21,5.6,256,Good,24299,40900,refurb
Vivo,iQOO 9 5G,23-Feb-22,4.8,128,Excellent,19799,40000,refurb
Vivo,iQOO 9 5G,23-Feb-22,4.8,256,Excellent,25199,62599,refurb
Vivo,iQOO 9 5G,23-Feb-22,4.8,128,Fair,18799,40000,refurb
Vivo,iQOO 9 5G,23-Feb-22,4.8,256,Fair,23399,62599,refurb
Vivo,iQOO 9 5G,23-Feb-22,4.8,128,Good,19499,40000,refurb
Vivo,iQOO 9 5G,23-Feb-22,4.8,256,Good,24299,62599,refurb
Vivo,iQOO 9 Pro 5G,23-Feb-22,4.8,256,Excellent,31249,76399,refurb
Vivo,iQOO 9 Pro 5G,23-Feb-22,4.8,256,Fair,28399,76399,refurb
Vivo,iQOO 9 Pro 5G,23-Feb-22,4.8,256,Good,30049,76399,refurb
Vivo,iQOO 9 SE 5G,23-Feb-22,4.8,128,Excellent,19799,36899,refurb
Vivo,iQOO 9 SE 5G,23-Feb-22,4.8,256,Excellent,23099,49300,refurb
Vivo,iQOO 9 SE 5G,23-Feb-22,4.8,128,Fair,18799,36899,refurb
Vivo,iQOO 9 SE 5G,23-Feb-22,4.8,256,Fair,21499,49300,refurb
Vivo,iQOO 9 SE 5G,23-Feb-22,4.8,128,Good,19499,36899,refurb
Vivo,iQOO 9 SE 5G,23-Feb-22,4.8,256,Good,22299,49300,refurb
Vivo,iQOO 9T 5G,2-Aug-22,4.3,128,Excellent,27699,41299,refurb
Vivo,iQOO 9T 5G,2-Aug-22,4.3,256,Excellent,30399,46199,refurb
Vivo,iQOO 9T 5G,2-Aug-22,4.3,128,Fair,25699,41299,refurb
Vivo,iQOO 9T 5G,2-Aug-22,4.3,256,Fair,28199,46199,refurb
Vivo,iQOO 9T 5G,2-Aug-22,4.3,128,Good,26699,41299,refurb
Vivo,iQOO 9T 5G,2-Aug-22,4.3,256,Good,29299,46199,refurb
Vivo,iQOO Neo 10,26-May-25,1.5,128,Excellent,27499,36399,refurb
Vivo,iQOO Neo 10,26-May-25,1.5,256,Excellent,30399,40899,refurb
Vivo,iQOO Neo 10,26-May-25,1.5,512,Excellent,33399,47099,refurb
Vivo,iQOO Neo 10,26-May-25,1.5,128,Fair,25499,36399,refurb
Vivo,iQOO Neo 10,26-May-25,1.5,256,Fair,27299,40899,refurb
Vivo,iQOO Neo 10,26-May-25,1.5,512,Fair,30999,47099,refurb
Vivo,iQOO Neo 10,26-May-25,1.5,128,Good,26499,36399,refurb
Vivo,iQOO Neo 10,26-May-25,1.5,256,Good,29199,40899,refurb
Vivo,iQOO Neo 10,26-May-25,1.5,512,Good,32199,47099,refurb
Vivo,iQOO Neo 10R 5G,11-Mar-25,1.7,128,Excellent,23199,29699,refurb
Vivo,iQOO Neo 10R 5G,11-Mar-25,1.7,256,Excellent,26249,32899,refurb
Vivo,iQOO Neo 10R 5G,11-Mar-25,1.7,128,Fair,21599,29699,refurb
Vivo,iQOO Neo 10R 5G,11-Mar-25,1.7,256,Fair,24999,32899,refurb
Vivo,iQOO Neo 10R 5G,11-Mar-25,1.7,128,Good,22399,29699,refurb
Vivo,iQOO Neo 10R 5G,11-Mar-25,1.7,256,Good,25299,32899,refurb
Vivo,iQOO Neo 6 5G,31-May-22,4.5,128,Excellent,18899,33900,refurb
Vivo,iQOO Neo 6 5G,31-May-22,4.5,256,Excellent,19799,38600,refurb
Vivo,iQOO Neo 6 5G,31-May-22,4.5,128,Fair,17499,33900,refurb
Vivo,iQOO Neo 6 5G,31-May-22,4.5,256,Fair,18799,38600,refurb
Vivo,iQOO Neo 6 5G,31-May-22,4.5,128,Good,18199,33900,refurb
Vivo,iQOO Neo 6 5G,31-May-22,4.5,256,Good,19499,38600,refurb
Vivo,iQOO Neo 7 5G,16-Feb-23,3.8,128,Excellent,19799,29990,refurb
Vivo,iQOO Neo 7 5G,16-Feb-23,3.8,256,Excellent,23099,35990,refurb
Vivo,iQOO Neo 7 5G,16-Feb-23,3.8,128,Fair,18799,29990,refurb
Vivo,iQOO Neo 7 5G,16-Feb-23,3.8,256,Fair,21499,35990,refurb
Vivo,iQOO Neo 7 5G,16-Feb-23,3.8,128,Good,19499,29990,refurb
Vivo,iQOO Neo 7 5G,16-Feb-23,3.8,256,Good,22299,35990,refurb
Vivo,iQOO Neo 7 Pro 5G,4-Jul-23,3.4,128,Excellent,24099,30399,refurb
Vivo,iQOO Neo 7 Pro 5G,4-Jul-23,3.4,256,Excellent,26399,33199,refurb
Vivo,iQOO Neo 7 Pro 5G,4-Jul-23,3.4,128,Fair,22299,30399,refurb
Vivo,iQOO Neo 7 Pro 5G,4-Jul-23,3.4,256,Fair,24499,33199,refurb
Vivo,iQOO Neo 7 Pro 5G,4-Jul-23,3.4,128,Good,23199,30399,refurb
Vivo,iQOO Neo 7 Pro 5G,4-Jul-23,3.4,256,Good,25399,33199,refurb
Vivo,iQOO Neo 9 Pro 5G,22-Feb-24,2.8,128,Excellent,25399,36999,refurb
Vivo,iQOO Neo 9 Pro 5G,22-Feb-24,2.8,256,Excellent,28149,63999,refurb
Vivo,iQOO Neo 9 Pro 5G,22-Feb-24,2.8,128,Fair,23599,36999,refurb
Vivo,iQOO Neo 9 Pro 5G,22-Feb-24,2.8,256,Fair,25199,63999,refurb
Vivo,iQOO Neo 9 Pro 5G,22-Feb-24,2.8,128,Good,24499,36999,refurb
Vivo,iQOO Neo 9 Pro 5G,22-Feb-24,2.8,256,Good,27099,63999,refurb
Vivo,iQOO Z10 5G,11-Apr-25,1.6,128,Excellent,17699,23499,refurb
Vivo,iQOO Z10 5G,11-Apr-25,1.6,256,Excellent,19549,30299,refurb
Vivo,iQOO Z10 5G,11-Apr-25,1.6,128,Fair,16499,23499,refurb
Vivo,iQOO Z10 5G,11-Apr-25,1.6,256,Fair,17599,30299,refurb
Vivo,iQOO Z10 5G,11-Apr-25,1.6,128,Good,17099,23499,refurb
Vivo,iQOO Z10 5G,11-Apr-25,1.6,256,Good,18949,30299,refurb
Vivo,iQOO Z10 Lite 5G,18-Jun-25,1.5,64,Excellent,10799,11399,refurb
Vivo,iQOO Z10 Lite 5G,18-Jun-25,1.5,128,Excellent,11749,12899,refurb
Vivo,iQOO Z10 Lite 5G,18-Jun-25,1.5,256,Excellent,14099,14699,refurb
Vivo,iQOO Z10 Lite 5G,18-Jun-25,1.5,64,Fair,10099,11399,refurb
Vivo,iQOO Z10 Lite 5G,18-Jun-25,1.5,128,Fair,11199,12899,refurb
Vivo,iQOO Z10 Lite 5G,18-Jun-25,1.5,256,Fair,13099,14699,refurb
Vivo,iQOO Z10 Lite 5G,18-Jun-25,1.5,64,Good,10399,11399,refurb
Vivo,iQOO Z10 Lite 5G,18-Jun-25,1.5,128,Good,11349,12899,refurb
Vivo,iQOO Z10 Lite 5G,18-Jun-25,1.5,256,Good,13599,14699,refurb
Vivo,iQOO Z10R 5G,24-Jul-25,1.4,128,Excellent,17999,23499,refurb
Vivo,iQOO Z10R 5G,24-Jul-25,1.4,256,Excellent,19349,29199,refurb
Vivo,iQOO Z10R 5G,24-Jul-25,1.4,128,Fair,16699,23499,refurb
Vivo,iQOO Z10R 5G,24-Jul-25,1.4,256,Fair,17499,29199,refurb
Vivo,iQOO Z10R 5G,24-Jul-25,1.4,128,Good,17299,23499,refurb
Vivo,iQOO Z10R 5G,24-Jul-25,1.4,256,Good,18999,29199,refurb
Vivo,iQOO Z10x 5G,11-Apr-25,1.6,128,Excellent,14599,18999,refurb
Vivo,iQOO Z10x 5G,11-Apr-25,1.6,256,Excellent,16299,20499,refurb
Vivo,iQOO Z10x 5G,11-Apr-25,1.6,128,Fair,14199,18999,refurb
Vivo,iQOO Z10x 5G,11-Apr-25,1.6,256,Fair,15199,20499,refurb
Vivo,iQOO Z10x 5G,11-Apr-25,1.6,128,Good,14099,18999,refurb
Vivo,iQOO Z10x 5G,11-Apr-25,1.6,256,Good,15699,20499,refurb
Vivo,iQOO Z11x 5G,16-Mar-26,0.7,128,Excellent,24099,30999,refurb
Vivo,iQOO Z11x 5G,16-Mar-26,0.7,256,Excellent,27599,33999,refurb
Vivo,iQOO Z11x 5G,16-Mar-26,0.7,128,Fair,23399,30999,refurb
Vivo,iQOO Z11x 5G,16-Mar-26,0.7,256,Fair,25599,33999,refurb
Vivo,iQOO Z11x 5G,16-Mar-26,0.7,128,Good,23249,30999,refurb
Vivo,iQOO Z11x 5G,16-Mar-26,0.7,256,Good,26599,33999,refurb
Vivo,iQOO Z3 5G,8-Jun-21,5.5,128,Excellent,16449,21200,refurb
Vivo,iQOO Z3 5G,8-Jun-21,5.5,256,Excellent,18199,24200,refurb
Vivo,iQOO Z3 5G,8-Jun-21,5.5,128,Fair,15299,21200,refurb
Vivo,iQOO Z3 5G,8-Jun-21,5.5,256,Fair,16899,24200,refurb
Vivo,iQOO Z3 5G,8-Jun-21,5.5,128,Good,15849,21200,refurb
Vivo,iQOO Z3 5G,8-Jun-21,5.5,256,Good,17499,24200,refurb
Vivo,iQOO Z5 5G,27-Sep-21,5.2,128,Excellent,18199,33899,refurb
Vivo,iQOO Z5 5G,27-Sep-21,5.2,256,Excellent,19499,33899,refurb
Vivo,iQOO Z5 5G,27-Sep-21,5.2,128,Fair,16899,33899,refurb
Vivo,iQOO Z5 5G,27-Sep-21,5.2,256,Fair,18099,33899,refurb
Vivo,iQOO Z5 5G,27-Sep-21,5.2,128,Good,17499,33899,refurb
Vivo,iQOO Z5 5G,27-Sep-21,5.2,256,Good,18799,33899,refurb
Vivo,iQOO Z6,27-Apr-22,4.6,128,Excellent,11999,19699,refurb
Vivo,iQOO Z6,27-Apr-22,4.6,128,Fair,11199,19699,refurb
Vivo,iQOO Z6,27-Apr-22,4.6,128,Good,11599,19699,refurb
Vivo,iQOO Z6 5G,16-Mar-22,4.7,128,Excellent,16099,21500,refurb
Vivo,iQOO Z6 5G,16-Mar-22,4.7,128,Fair,14899,21500,refurb
Vivo,iQOO Z6 5G,16-Mar-22,4.7,128,Good,15499,21500,refurb
Vivo,iQOO Z6 Lite 5G,14-Sep-22,4.2,64,Excellent,9599,15299,refurb
Vivo,iQOO Z6 Lite 5G,14-Sep-22,4.2,128,Excellent,10999,18399,refurb
Vivo,iQOO Z6 Lite 5G,14-Sep-22,4.2,64,Fair,8999,15299,refurb
Vivo,iQOO Z6 Lite 5G,14-Sep-22,4.2,128,Fair,10199,18399,refurb
Vivo,iQOO Z6 Lite 5G,14-Sep-22,4.2,64,Good,9299,15299,refurb
Vivo,iQOO Z6 Lite 5G,14-Sep-22,4.2,128,Good,10599,18399,refurb
Vivo,iQOO Z6 Pro 5G,27-Apr-22,4.6,128,Excellent,17649,27899,refurb
Vivo,iQOO Z6 Pro 5G,27-Apr-22,4.6,256,Excellent,19799,32300,refurb
Vivo,iQOO Z6 Pro 5G,27-Apr-22,4.6,128,Fair,16449,27899,refurb
Vivo,iQOO Z6 Pro 5G,27-Apr-22,4.6,256,Fair,18399,32300,refurb
Vivo,iQOO Z6 Pro 5G,27-Apr-22,4.6,128,Good,17049,27899,refurb
Vivo,iQOO Z6 Pro 5G,27-Apr-22,4.6,256,Good,19099,32300,refurb
Vivo,iQOO Z7 5G,21-Mar-23,3.7,128,Excellent,16549,23399,refurb
Vivo,iQOO Z7 5G,21-Mar-23,3.7,128,Fair,15799,23399,refurb
Vivo,iQOO Z7 5G,21-Mar-23,3.7,128,Good,15949,23399,refurb
Vivo,iQOO Z7 Pro 5G,31-Aug-23,3.3,128,Excellent,17699,22099,refurb
Vivo,iQOO Z7 Pro 5G,31-Aug-23,3.3,256,Excellent,19299,22999,refurb
Vivo,iQOO Z7 Pro 5G,31-Aug-23,3.3,128,Fair,16499,22099,refurb
Vivo,iQOO Z7 Pro 5G,31-Aug-23,3.3,256,Fair,17899,22999,refurb
Vivo,iQOO Z7 Pro 5G,31-Aug-23,3.3,128,Good,17099,22099,refurb
Vivo,iQOO Z7 Pro 5G,31-Aug-23,3.3,256,Good,18599,22999,refurb
Vivo,iQOO Z7s 5G,22-May-23,3.5,128,Excellent,12649,21099,refurb
Vivo,iQOO Z7s 5G,22-May-23,3.5,128,Fair,12499,21099,refurb
Vivo,iQOO Z7s 5G,22-May-23,3.5,128,Good,12249,21099,refurb
Vivo,iQOO Z9 5G,12-Mar-24,2.7,128,Excellent,16499,20999,refurb
Vivo,iQOO Z9 5G,12-Mar-24,2.7,256,Excellent,17699,22999,refurb
Vivo,iQOO Z9 5G,12-Mar-24,2.7,128,Fair,15299,20999,refurb
Vivo,iQOO Z9 5G,12-Mar-24,2.7,256,Fair,16499,22999,refurb
Vivo,iQOO Z9 5G,12-Mar-24,2.7,128,Good,15899,20999,refurb
Vivo,iQOO Z9 5G,12-Mar-24,2.7,256,Good,17099,22999,refurb
Vivo,iQOO Z9 Lite 5G,15-Jul-24,2.4,128,Excellent,10599,15799,refurb
Vivo,iQOO Z9 Lite 5G,15-Jul-24,2.4,128,Fair,10199,15799,refurb
Vivo,iQOO Z9 Lite 5G,15-Jul-24,2.4,128,Good,10249,15799,refurb
Vivo,iQOO Z9s 5G,21-Aug-24,2.3,128,Excellent,18499,29399,refurb
Vivo,iQOO Z9s 5G,21-Aug-24,2.3,256,Excellent,19799,26899,refurb
Vivo,iQOO Z9s 5G,21-Aug-24,2.3,128,Fair,17199,29399,refurb
Vivo,iQOO Z9s 5G,21-Aug-24,2.3,256,Fair,19499,26899,refurb
Vivo,iQOO Z9s 5G,21-Aug-24,2.3,128,Good,17799,29399,refurb
Vivo,iQOO Z9s 5G,21-Aug-24,2.3,256,Good,19799,26899,refurb
Vivo,iQOO Z9s Pro 5G,21-Aug-24,2.3,128,Excellent,15899,32199,refurb
Vivo,iQOO Z9s Pro 5G,21-Aug-24,2.3,256,Excellent,17599,29499,refurb
Vivo,iQOO Z9s Pro 5G,21-Aug-24,2.3,128,Fair,14799,32199,refurb
Vivo,iQOO Z9s Pro 5G,21-Aug-24,2.3,256,Fair,15799,29499,refurb
Vivo,iQOO Z9s Pro 5G,21-Aug-24,2.3,128,Good,15299,32199,refurb
Vivo,iQOO Z9s Pro 5G,21-Aug-24,2.3,256,Good,16949,29499,refurb
Vivo,iQOO Z9x 5G,16-May-24,2.5,128,Excellent,11999,18999,refurb
Vivo,iQOO Z9x 5G,16-May-24,2.5,128,Fair,11199,18999,refurb
Vivo,iQOO Z9x 5G,16-May-24,2.5,128,Good,11599,18999,refurb
Xiaomi,POCO C3,6-Oct-20,6.2,32,Excellent,8099,9300,refurb
Xiaomi,POCO C3,6-Oct-20,6.2,64,Excellent,9099,10500,refurb
Xiaomi,POCO C3,6-Oct-20,6.2,32,Fair,7499,9300,refurb
Xiaomi,POCO C3,6-Oct-20,6.2,64,Fair,8499,10500,refurb
Xiaomi,POCO C3,6-Oct-20,6.2,32,Good,7799,9300,refurb
Xiaomi,POCO C3,6-Oct-20,6.2,64,Good,8799,10500,refurb
Xiaomi,POCO C31,30-Sep-21,5.2,32,Excellent,6399,9900,refurb
Xiaomi,POCO C31,30-Sep-21,5.2,64,Excellent,6899,11000,refurb
Xiaomi,POCO C31,30-Sep-21,5.2,32,Fair,5999,9900,refurb
Xiaomi,POCO C31,30-Sep-21,5.2,64,Fair,6499,11000,refurb
Xiaomi,POCO C31,30-Sep-21,5.2,32,Good,6199,9900,refurb
Xiaomi,POCO C31,30-Sep-21,5.2,64,Good,6699,11000,refurb
Xiaomi,POCO C50,3-Jan-23,3.9,32,Excellent,7449,11699,refurb
Xiaomi,POCO C50,3-Jan-23,3.9,32,Fair,7299,11699,refurb
Xiaomi,POCO C50,3-Jan-23,3.9,32,Good,7249,11699,refurb
Xiaomi,POCO C51,7-Apr-23,3.7,64,Excellent,7099,7699,refurb
Xiaomi,POCO C51,7-Apr-23,3.7,128,Excellent,8099,12099,refurb
Xiaomi,POCO C51,7-Apr-23,3.7,64,Fair,6699,7699,refurb
Xiaomi,POCO C51,7-Apr-23,3.7,128,Fair,7699,12099,refurb
Xiaomi,POCO C51,7-Apr-23,3.7,64,Good,6899,7699,refurb
Xiaomi,POCO C51,7-Apr-23,3.7,128,Good,7899,12099,refurb
Xiaomi,POCO C55,21-Feb-23,3.8,64,Excellent,7999,12299,refurb
Xiaomi,POCO C55,21-Feb-23,3.8,64,Fair,7599,12299,refurb
Xiaomi,POCO C55,21-Feb-23,3.8,64,Good,7799,12299,refurb
Xiaomi,POCO C61,26-Mar-24,2.7,64,Excellent,6999,7999,refurb
Xiaomi,POCO C61,26-Mar-24,2.7,128,Excellent,7499,9999,refurb
Xiaomi,POCO C61,26-Mar-24,2.7,64,Fair,6599,7999,refurb
Xiaomi,POCO C61,26-Mar-24,2.7,128,Fair,7099,9999,refurb
Xiaomi,POCO C61,26-Mar-24,2.7,64,Good,6799,7999,refurb
Xiaomi,POCO C61,26-Mar-24,2.7,128,Good,7299,9999,refurb
Xiaomi,POCO C65,15-Dec-23,3.0,128,Excellent,7549,10399,refurb
Xiaomi,POCO C65,15-Dec-23,3.0,256,Excellent,8299,11999,refurb
Xiaomi,POCO C65,15-Dec-23,3.0,128,Fair,7399,10399,refurb
Xiaomi,POCO C65,15-Dec-23,3.0,256,Fair,7899,11999,refurb
Xiaomi,POCO C65,15-Dec-23,3.0,128,Good,7349,10399,refurb
Xiaomi,POCO C65,15-Dec-23,3.0,256,Good,8099,11999,refurb
Xiaomi,POCO C71,4-Apr-25,1.7,64,Excellent,7199,7199,refurb
Xiaomi,POCO C71,4-Apr-25,1.7,128,Excellent,7599,8519,refurb
Xiaomi,POCO C71,4-Apr-25,1.7,64,Fair,6799,7199,refurb
Xiaomi,POCO C71,4-Apr-25,1.7,128,Fair,7199,8519,refurb
Xiaomi,POCO C71,4-Apr-25,1.7,64,Good,6999,7199,refurb
Xiaomi,POCO C71,4-Apr-25,1.7,128,Good,7399,8519,refurb
Xiaomi,POCO C75 5G,17-Dec-24,2.0,64,Excellent,8499,10299,refurb
Xiaomi,POCO C75 5G,17-Dec-24,2.0,128,Excellent,9099,9299,refurb
Xiaomi,POCO C75 5G,17-Dec-24,2.0,64,Fair,7899,10299,refurb
Xiaomi,POCO C75 5G,17-Dec-24,2.0,128,Fair,8499,9299,refurb
Xiaomi,POCO C75 5G,17-Dec-24,2.0,64,Good,8199,10299,refurb
Xiaomi,POCO C75 5G,17-Dec-24,2.0,128,Good,8799,9299,refurb
Xiaomi,POCO C81,21-Apr-26,0.6,64,Excellent,10899,15849,refurb
Xiaomi,POCO C81,21-Apr-26,0.6,64,Fair,9899,15849,refurb
Xiaomi,POCO C81,21-Apr-26,0.6,64,Good,9299,15849,refurb
Xiaomi,POCO C85 5G,9-Dec-25,1.0,128,Excellent,14699,17299,refurb
Xiaomi,POCO C85 5G,9-Dec-25,1.0,128,Fair,13499,17299,refurb
Xiaomi,POCO C85 5G,9-Dec-25,1.0,128,Good,14099,17299,refurb
Xiaomi,POCO C85x,10-Mar-26,0.7,64,Excellent,11899,12299,refurb
Xiaomi,POCO C85x,10-Mar-26,0.7,128,Excellent,13099,13399,refurb
Xiaomi,POCO C85x,10-Mar-26,0.7,64,Fair,11099,12299,refurb
Xiaomi,POCO C85x,10-Mar-26,0.7,128,Fair,12199,13399,refurb
Xiaomi,POCO C85x,10-Mar-26,0.7,64,Good,11499,12299,refurb
Xiaomi,POCO C85x,10-Mar-26,0.7,128,Good,12599,13399,refurb
Xiaomi,POCO F3 GT,23-Jul-21,5.4,128,Excellent,24749,31900,refurb
Xiaomi,POCO F3 GT,23-Jul-21,5.4,256,Excellent,27399,35500,refurb
Xiaomi,POCO F3 GT,23-Jul-21,5.4,128,Fair,23699,31900,refurb
Xiaomi,POCO F3 GT,23-Jul-21,5.4,256,Fair,25399,35500,refurb
Xiaomi,POCO F3 GT,23-Jul-21,5.4,128,Good,23799,31900,refurb
Xiaomi,POCO F3 GT,23-Jul-21,5.4,256,Good,26399,35500,refurb
Xiaomi,POCO F4 5G,23-Jun-22,4.4,128,Excellent,15999,33900,refurb
Xiaomi,POCO F4 5G,23-Jun-22,4.4,256,Excellent,17699,32299,refurb
Xiaomi,POCO F4 5G,23-Jun-22,4.4,128,Fair,14899,33900,refurb
Xiaomi,POCO F4 5G,23-Jun-22,4.4,256,Fair,16499,32299,refurb
Xiaomi,POCO F4 5G,23-Jun-22,4.4,128,Good,15399,33900,refurb
Xiaomi,POCO F4 5G,23-Jun-22,4.4,256,Good,17099,32299,refurb
Xiaomi,POCO F5 5G,9-May-23,3.6,256,Excellent,18499,31199,refurb
Xiaomi,POCO F5 5G,9-May-23,3.6,256,Fair,16599,31199,refurb
Xiaomi,POCO F5 5G,9-May-23,3.6,256,Good,17799,31199,refurb
Xiaomi,POCO F6 5G,23-May-24,2.5,256,Excellent,18299,38699,refurb
Xiaomi,POCO F6 5G,23-May-24,2.5,512,Excellent,19799,45299,refurb
Xiaomi,POCO F6 5G,23-May-24,2.5,256,Fair,16499,38699,refurb
Xiaomi,POCO F6 5G,23-May-24,2.5,512,Fair,19399,45299,refurb
Xiaomi,POCO F6 5G,23-May-24,2.5,256,Good,17649,38699,refurb
Xiaomi,POCO F6 5G,23-May-24,2.5,512,Good,19799,45299,refurb
Xiaomi,POCO F7 5G,24-Jun-25,1.4,256,Excellent,27399,34699,refurb
Xiaomi,POCO F7 5G,24-Jun-25,1.4,512,Excellent,29399,36999,refurb
Xiaomi,POCO F7 5G,24-Jun-25,1.4,256,Fair,25399,34699,refurb
Xiaomi,POCO F7 5G,24-Jun-25,1.4,512,Fair,27299,36999,refurb
Xiaomi,POCO F7 5G,24-Jun-25,1.4,256,Good,26399,34699,refurb
Xiaomi,POCO F7 5G,24-Jun-25,1.4,512,Good,28299,36999,refurb
Xiaomi,POCO M2,8-Sep-20,6.2,64,Excellent,9299,12000,refurb
Xiaomi,POCO M2,8-Sep-20,6.2,128,Excellent,10949,14600,refurb
Xiaomi,POCO M2,8-Sep-20,6.2,64,Fair,8699,12000,refurb
Xiaomi,POCO M2,8-Sep-20,6.2,128,Fair,10399,14600,refurb
Xiaomi,POCO M2,8-Sep-20,6.2,64,Good,8999,12000,refurb
Xiaomi,POCO M2,8-Sep-20,6.2,128,Good,10549,14600,refurb
Xiaomi,POCO M2 Pro,7-Jul-20,6.4,64,Excellent,7649,13199,refurb
Xiaomi,POCO M2 Pro,7-Jul-20,6.4,128,Excellent,8499,16900,refurb
Xiaomi,POCO M2 Pro,7-Jul-20,6.4,64,Fair,7399,13199,refurb
Xiaomi,POCO M2 Pro,7-Jul-20,6.4,128,Fair,7899,16900,refurb
Xiaomi,POCO M2 Pro,7-Jul-20,6.4,64,Good,7399,13199,refurb
Xiaomi,POCO M2 Pro,7-Jul-20,6.4,128,Good,8199,16900,refurb
Xiaomi,POCO M3,3-Feb-21,5.8,64,Excellent,7499,12300,refurb
Xiaomi,POCO M3,3-Feb-21,5.8,128,Excellent,8299,15599,refurb
Xiaomi,POCO M3,3-Feb-21,5.8,64,Fair,7299,12300,refurb
Xiaomi,POCO M3,3-Feb-21,5.8,128,Fair,7849,15599,refurb
Xiaomi,POCO M3,3-Feb-21,5.8,64,Good,7299,12300,refurb
Xiaomi,POCO M3,3-Feb-21,5.8,128,Good,8049,15599,refurb
Xiaomi,POCO M3 Pro 5G,8-Jun-21,5.5,64,Excellent,7899,23799,refurb
Xiaomi,POCO M3 Pro 5G,8-Jun-21,5.5,128,Excellent,8499,15000,refurb
Xiaomi,POCO M3 Pro 5G,8-Jun-21,5.5,64,Fair,7399,23799,refurb
Xiaomi,POCO M3 Pro 5G,8-Jun-21,5.5,128,Fair,7899,15000,refurb
Xiaomi,POCO M3 Pro 5G,8-Jun-21,5.5,64,Good,7599,23799,refurb
Xiaomi,POCO M3 Pro 5G,8-Jun-21,5.5,128,Good,8199,15000,refurb
Xiaomi,POCO M4 5G,29-Apr-22,4.6,64,Excellent,8199,14899,refurb
Xiaomi,POCO M4 5G,29-Apr-22,4.6,128,Excellent,8799,17599,refurb
Xiaomi,POCO M4 5G,29-Apr-22,4.6,64,Fair,7599,14899,refurb
Xiaomi,POCO M4 5G,29-Apr-22,4.6,128,Fair,8199,17599,refurb
Xiaomi,POCO M4 5G,29-Apr-22,4.6,64,Good,7899,14899,refurb
Xiaomi,POCO M4 5G,29-Apr-22,4.6,128,Good,8499,17599,refurb
Xiaomi,POCO M4 Pro,28-Feb-22,4.8,64,Excellent,8699,16600,refurb
Xiaomi,POCO M4 Pro,28-Feb-22,4.8,128,Excellent,9649,19600,refurb
Xiaomi,POCO M4 Pro,28-Feb-22,4.8,64,Fair,8099,16600,refurb
Xiaomi,POCO M4 Pro,28-Feb-22,4.8,128,Fair,9399,19600,refurb
Xiaomi,POCO M4 Pro,28-Feb-22,4.8,64,Good,8399,16600,refurb
Xiaomi,POCO M4 Pro,28-Feb-22,4.8,128,Good,9349,19600,refurb
Xiaomi,POCO M4 Pro 5G,15-Feb-22,4.8,64,Excellent,9599,15200,refurb
Xiaomi,POCO M4 Pro 5G,15-Feb-22,4.8,128,Excellent,10699,20800,refurb
Xiaomi,POCO M4 Pro 5G,15-Feb-22,4.8,64,Fair,8999,15200,refurb
Xiaomi,POCO M4 Pro 5G,15-Feb-22,4.8,128,Fair,9899,20800,refurb
Xiaomi,POCO M4 Pro 5G,15-Feb-22,4.8,64,Good,9299,15200,refurb
Xiaomi,POCO M4 Pro 5G,15-Feb-22,4.8,128,Good,10299,20800,refurb
Xiaomi,POCO M5,5-Sep-22,4.2,64,Excellent,8799,12399,refurb
Xiaomi,POCO M5,5-Sep-22,4.2,128,Excellent,9499,13699,refurb
Xiaomi,POCO M5,5-Sep-22,4.2,64,Fair,8199,12399,refurb
Xiaomi,POCO M5,5-Sep-22,4.2,128,Fair,8899,13699,refurb
Xiaomi,POCO M5,5-Sep-22,4.2,64,Good,8499,12399,refurb
Xiaomi,POCO M5,5-Sep-22,4.2,128,Good,9199,13699,refurb
Xiaomi,POCO M6 5G,22-Dec-23,2.9,64,Excellent,8299,10699,refurb
Xiaomi,POCO M6 5G,22-Dec-23,2.9,128,Excellent,9199,12499,refurb
Xiaomi,POCO M6 5G,22-Dec-23,2.9,256,Excellent,10199,17499,refurb
Xiaomi,POCO M6 5G,22-Dec-23,2.9,64,Fair,7699,10699,refurb
Xiaomi,POCO M6 5G,22-Dec-23,2.9,128,Fair,8899,12499,refurb
Xiaomi,POCO M6 5G,22-Dec-23,2.9,256,Fair,9599,17499,refurb
Xiaomi,POCO M6 5G,22-Dec-23,2.9,64,Good,7999,10699,refurb
Xiaomi,POCO M6 5G,22-Dec-23,2.9,128,Good,8899,12499,refurb
Xiaomi,POCO M6 5G,22-Dec-23,2.9,256,Good,9899,17499,refurb
Xiaomi,POCO M6 Plus 5G,1-Aug-24,2.3,128,Excellent,11199,13799,refurb
Xiaomi,POCO M6 Plus 5G,1-Aug-24,2.3,128,Fair,10699,13799,refurb
Xiaomi,POCO M6 Plus 5G,1-Aug-24,2.3,128,Good,10849,13799,refurb
Xiaomi,POCO M6 Pro 5G,5-Aug-23,3.3,64,Excellent,10699,12299,refurb
Xiaomi,POCO M6 Pro 5G,5-Aug-23,3.3,128,Excellent,11399,13679,refurb
Xiaomi,POCO M6 Pro 5G,5-Aug-23,3.3,256,Excellent,13099,18599,refurb
Xiaomi,POCO M6 Pro 5G,5-Aug-23,3.3,64,Fair,9899,12299,refurb
Xiaomi,POCO M6 Pro 5G,5-Aug-23,3.3,128,Fair,10599,13679,refurb
Xiaomi,POCO M6 Pro 5G,5-Aug-23,3.3,256,Fair,12199,18599,refurb
Xiaomi,POCO M6 Pro 5G,5-Aug-23,3.3,64,Good,10199,12299,refurb
Xiaomi,POCO M6 Pro 5G,5-Aug-23,3.3,128,Good,10999,13679,refurb
Xiaomi,POCO M6 Pro 5G,5-Aug-23,3.3,256,Good,12599,18599,refurb
Xiaomi,POCO M7 5G,3-Mar-25,1.8,128,Excellent,9849,11899,refurb
Xiaomi,POCO M7 5G,3-Mar-25,1.8,128,Fair,9499,11899,refurb
Xiaomi,POCO M7 5G,3-Mar-25,1.8,128,Good,9549,11899,refurb
Xiaomi,POCO M7 Plus 5G,13-Aug-25,1.3,128,Excellent,13799,16999,refurb
Xiaomi,POCO M7 Plus 5G,13-Aug-25,1.3,128,Fair,12899,16999,refurb
Xiaomi,POCO M7 Plus 5G,13-Aug-25,1.3,128,Good,13299,16999,refurb
Xiaomi,POCO M7 Pro 5G,17-Dec-24,2.0,128,Excellent,11999,17999,refurb
Xiaomi,POCO M7 Pro 5G,17-Dec-24,2.0,256,Excellent,13199,20599,refurb
Xiaomi,POCO M7 Pro 5G,17-Dec-24,2.0,128,Fair,11199,17999,refurb
Xiaomi,POCO M7 Pro 5G,17-Dec-24,2.0,256,Fair,12399,20599,refurb
Xiaomi,POCO M7 Pro 5G,17-Dec-24,2.0,128,Good,11599,17999,refurb
Xiaomi,POCO M7 Pro 5G,17-Dec-24,2.0,256,Good,12799,20599,refurb
Xiaomi,POCO M8 5G,13-Jan-26,0.9,128,Excellent,18749,21499,refurb
Xiaomi,POCO M8 5G,13-Jan-26,0.9,256,Excellent,21199,23399,refurb
Xiaomi,POCO M8 5G,13-Jan-26,0.9,128,Fair,18199,21499,refurb
Xiaomi,POCO M8 5G,13-Jan-26,0.9,256,Fair,19499,23399,refurb
Xiaomi,POCO M8 5G,13-Jan-26,0.9,128,Good,18099,21499,refurb
Xiaomi,POCO M8 5G,13-Jan-26,0.9,256,Good,19799,23399,refurb
Xiaomi,POCO X2,5-Feb-20,6.8,64,Excellent,10099,14900,refurb
Xiaomi,POCO X2,5-Feb-20,6.8,128,Excellent,10899,14899,refurb
Xiaomi,POCO X2,5-Feb-20,6.8,256,Excellent,11699,17500,refurb
Xiaomi,POCO X2,5-Feb-20,6.8,64,Fair,9499,14900,refurb
Xiaomi,POCO X2,5-Feb-20,6.8,128,Fair,9999,14899,refurb
Xiaomi,POCO X2,5-Feb-20,6.8,256,Fair,10899,17500,refurb
Xiaomi,POCO X2,5-Feb-20,6.8,64,Good,9799,14900,refurb
Xiaomi,POCO X2,5-Feb-20,6.8,128,Good,10399,14899,refurb
Xiaomi,POCO X2,5-Feb-20,6.8,256,Good,11299,17500,refurb
Xiaomi,POCO X3,22-Sep-20,6.2,64,Excellent,11199,16000,refurb
Xiaomi,POCO X3,22-Sep-20,6.2,128,Excellent,12449,17600,refurb
Xiaomi,POCO X3,22-Sep-20,6.2,64,Fair,10299,16000,refurb
Xiaomi,POCO X3,22-Sep-20,6.2,128,Fair,11999,17600,refurb
Xiaomi,POCO X3,22-Sep-20,6.2,64,Good,10799,16000,refurb
Xiaomi,POCO X3,22-Sep-20,6.2,128,Good,11999,17600,refurb
Xiaomi,POCO X3 Pro,30-Mar-21,5.7,128,Excellent,11999,18200,refurb
Xiaomi,POCO X3 Pro,30-Mar-21,5.7,128,Fair,11199,18200,refurb
Xiaomi,POCO X3 Pro,30-Mar-21,5.7,128,Good,11599,18200,refurb
Xiaomi,POCO X4 Pro 5G,28-Mar-22,4.7,64,Excellent,11199,17500,refurb
Xiaomi,POCO X4 Pro 5G,28-Mar-22,4.7,128,Excellent,12449,20900,refurb
Xiaomi,POCO X4 Pro 5G,28-Mar-22,4.7,64,Fair,10299,17500,refurb
Xiaomi,POCO X4 Pro 5G,28-Mar-22,4.7,128,Fair,11999,20900,refurb
Xiaomi,POCO X4 Pro 5G,28-Mar-22,4.7,64,Good,10799,17500,refurb
Xiaomi,POCO X4 Pro 5G,28-Mar-22,4.7,128,Good,11999,20900,refurb
Xiaomi,POCO X5 5G,14-Mar-23,3.7,128,Excellent,13799,17199,refurb
Xiaomi,POCO X5 5G,14-Mar-23,3.7,256,Excellent,14799,18099,refurb
Xiaomi,POCO X5 5G,14-Mar-23,3.7,128,Fair,12899,17199,refurb
Xiaomi,POCO X5 5G,14-Mar-23,3.7,256,Fair,13799,18099,refurb
Xiaomi,POCO X5 5G,14-Mar-23,3.7,128,Good,13299,17199,refurb
Xiaomi,POCO X5 5G,14-Mar-23,3.7,256,Good,14299,18099,refurb
Xiaomi,POCO X5 Pro 5G,6-Feb-23,3.8,128,Excellent,16699,42599,refurb
Xiaomi,POCO X5 Pro 5G,6-Feb-23,3.8,256,Excellent,17899,24999,refurb
Xiaomi,POCO X5 Pro 5G,6-Feb-23,3.8,128,Fair,15499,42599,refurb
Xiaomi,POCO X5 Pro 5G,6-Feb-23,3.8,256,Fair,16599,24999,refurb
Xiaomi,POCO X5 Pro 5G,6-Feb-23,3.8,128,Good,16099,42599,refurb
Xiaomi,POCO X5 Pro 5G,6-Feb-23,3.8,256,Good,17199,24999,refurb
Xiaomi,POCO X6 5G,11-Jan-24,2.9,256,Excellent,17099,25099,refurb
Xiaomi,POCO X6 5G,11-Jan-24,2.9,512,Excellent,19399,26199,refurb
Xiaomi,POCO X6 5G,11-Jan-24,2.9,256,Fair,16549,25099,refurb
Xiaomi,POCO X6 5G,11-Jan-24,2.9,512,Fair,17999,26199,refurb
Xiaomi,POCO X6 5G,11-Jan-24,2.9,256,Good,16499,25099,refurb
Xiaomi,POCO X6 5G,11-Jan-24,2.9,512,Good,18699,26199,refurb
Xiaomi,POCO X6 Neo 5G,13-Mar-24,2.7,128,Excellent,12299,17499,refurb
Xiaomi,POCO X6 Neo 5G,13-Mar-24,2.7,256,Excellent,13099,23999,refurb
Xiaomi,POCO X6 Neo 5G,13-Mar-24,2.7,128,Fair,11499,17499,refurb
Xiaomi,POCO X6 Neo 5G,13-Mar-24,2.7,256,Fair,12299,23999,refurb
Xiaomi,POCO X6 Neo 5G,13-Mar-24,2.7,128,Good,11899,17499,refurb
Xiaomi,POCO X6 Neo 5G,13-Mar-24,2.7,256,Good,12699,23999,refurb
Xiaomi,POCO X6 Pro 5G,11-Jan-24,2.9,256,Excellent,18899,29599,refurb
Xiaomi,POCO X6 Pro 5G,11-Jan-24,2.9,512,Excellent,19799,31799,refurb
Xiaomi,POCO X6 Pro 5G,11-Jan-24,2.9,256,Fair,17499,29599,refurb
Xiaomi,POCO X6 Pro 5G,11-Jan-24,2.9,512,Fair,19399,31799,refurb
Xiaomi,POCO X6 Pro 5G,11-Jan-24,2.9,256,Good,18199,29599,refurb
Xiaomi,POCO X6 Pro 5G,11-Jan-24,2.9,512,Good,19799,31799,refurb
Xiaomi,POCO X7 5G,9-Jan-25,1.9,128,Excellent,15699,24499,refurb
Xiaomi,POCO X7 5G,9-Jan-25,1.9,256,Excellent,16799,26999,refurb
Xiaomi,POCO X7 5G,9-Jan-25,1.9,128,Fair,14599,24499,refurb
Xiaomi,POCO X7 5G,9-Jan-25,1.9,256,Fair,15599,26999,refurb
Xiaomi,POCO X7 5G,9-Jan-25,1.9,128,Good,15099,24499,refurb
Xiaomi,POCO X7 5G,9-Jan-25,1.9,256,Good,16199,26999,refurb
Xiaomi,POCO X7 Pro 5G,9-Jan-25,1.9,256,Excellent,19799,38499,refurb
Xiaomi,POCO X7 Pro 5G,9-Jan-25,1.9,256,Fair,18499,38499,refurb
Xiaomi,POCO X7 Pro 5G,9-Jan-25,1.9,256,Good,19499,38499,refurb
Xiaomi,POCO X8 Pro,17-Mar-26,0.7,256,Excellent,29599,33199,refurb
Xiaomi,POCO X8 Pro,17-Mar-26,0.7,256,Fair,27399,33199,refurb
Xiaomi,POCO X8 Pro Max 5G,17-Mar-26,0.7,256,Excellent,40199,53599,refurb
Xiaomi,POCO X8 Pro Max 5G,17-Mar-26,0.7,512,Excellent,44299,54299,refurb
Xiaomi,POCO X8 Pro Max 5G,17-Mar-26,0.7,256,Good,39099,53599,refurb
Xiaomi,POCO X8 Pro Max 5G,17-Mar-26,0.7,512,Good,41999,54299,refurb
Xiaomi,Xiaomi 11 Lite NE 5G,29-Sep-21,5.2,128,Excellent,14399,27900,refurb
Xiaomi,Xiaomi 11 Lite NE 5G,29-Sep-21,5.2,128,Fair,13899,27900,refurb
Xiaomi,Xiaomi 11 Lite NE 5G,29-Sep-21,5.2,128,Good,13899,27900,refurb
Xiaomi,Xiaomi 11T Pro 5G,19-Jan-22,4.9,128,Excellent,18299,37900,refurb
Xiaomi,Xiaomi 11T Pro 5G,19-Jan-22,4.9,256,Excellent,19449,39500,refurb
Xiaomi,Xiaomi 11T Pro 5G,19-Jan-22,4.9,128,Fair,17099,37900,refurb
Xiaomi,Xiaomi 11T Pro 5G,19-Jan-22,4.9,256,Fair,18099,39500,refurb
Xiaomi,Xiaomi 11T Pro 5G,19-Jan-22,4.9,128,Good,17699,37900,refurb
Xiaomi,Xiaomi 11T Pro 5G,19-Jan-22,4.9,256,Good,18749,39500,refurb
Xiaomi,Xiaomi 11i 5G,6-Jan-22,4.9,128,Excellent,15599,28000,refurb
Xiaomi,Xiaomi 11i 5G,6-Jan-22,4.9,128,Fair,13999,28000,refurb
Xiaomi,Xiaomi 11i 5G,6-Jan-22,4.9,128,Good,15049,28000,refurb
Xiaomi,Xiaomi 11i Hypercharge 5G,6-Jan-22,4.9,128,Excellent,14099,28600,refurb
Xiaomi,Xiaomi 11i Hypercharge 5G,6-Jan-22,4.9,128,Fair,13599,28600,refurb
Xiaomi,Xiaomi 11i Hypercharge 5G,6-Jan-22,4.9,128,Good,13599,28600,refurb
Xiaomi,Xiaomi 12 Pro 5G,27-Apr-22,4.6,256,Excellent,28049,66999,refurb
Xiaomi,Xiaomi 12 Pro 5G,27-Apr-22,4.6,256,Fair,25099,66999,refurb
Xiaomi,Xiaomi 12 Pro 5G,27-Apr-22,4.6,256,Good,26999,66999,refurb
Xiaomi,Xiaomi 13 Pro 5G,26-Feb-23,3.8,256,Excellent,34999,87599,refurb
Xiaomi,Xiaomi 13 Pro 5G,26-Feb-23,3.8,256,Fair,32399,87599,refurb
Xiaomi,Xiaomi 13 Pro 5G,26-Feb-23,3.8,256,Good,33699,87599,refurb
Xiaomi,Xiaomi 14,7-Mar-24,2.7,512,Excellent,39699,72999,refurb
Xiaomi,Xiaomi 14,7-Mar-24,2.7,512,Fair,36899,72999,refurb
Xiaomi,Xiaomi 14,7-Mar-24,2.7,512,Good,38399,72999,refurb
Xiaomi,Xiaomi 14 CIVI,12-Jun-24,2.5,256,Excellent,26299,54999,refurb
Xiaomi,Xiaomi 14 CIVI,12-Jun-24,2.5,512,Excellent,28799,60399,refurb
Xiaomi,Xiaomi 14 CIVI,12-Jun-24,2.5,256,Fair,24399,54999,refurb
Xiaomi,Xiaomi 14 CIVI,12-Jun-24,2.5,512,Fair,26699,60399,refurb
Xiaomi,Xiaomi 14 CIVI,12-Jun-24,2.5,256,Good,25299,54999,refurb
Xiaomi,Xiaomi 14 CIVI,12-Jun-24,2.5,512,Good,27699,60399,refurb
Xiaomi,Xiaomi 14 Ultra,7-Mar-24,2.7,512,Excellent,66799,126499,refurb
Xiaomi,Xiaomi 14 Ultra,7-Mar-24,2.7,512,Fair,61699,126499,refurb
Xiaomi,Xiaomi 14 Ultra,7-Mar-24,2.7,512,Good,64199,126499,refurb
Xiaomi,Xiaomi 15,11-Mar-25,1.7,512,Fair,59599,73999,refurb
Xiaomi,Xiaomi 15 Ultra,11-Mar-25,1.7,512,Excellent,74999,109999,refurb
Xiaomi,Xiaomi 15 Ultra,11-Mar-25,1.7,512,Fair,69199,109999,refurb
Xiaomi,Xiaomi 15 Ultra,11-Mar-25,1.7,512,Good,72099,109999,refurb
Xiaomi,Xiaomi 17,11-Mar-26,0.7,256,Excellent,70799,84799,refurb
Xiaomi,Xiaomi 17,11-Mar-26,0.7,512,Excellent,66399,119999,refurb
Xiaomi,Xiaomi 17,11-Mar-26,0.7,256,Fair,65399,84799,refurb
Xiaomi,Xiaomi 17,11-Mar-26,0.7,512,Fair,61299,119999,refurb
Xiaomi,Xiaomi 17,11-Mar-26,0.7,256,Good,67999,84799,refurb
Xiaomi,Xiaomi 17,11-Mar-26,0.7,512,Good,63799,119999,refurb
Xiaomi,Xiaomi 17 Ultra,11-Mar-26,0.7,512,Excellent,117699,135799,refurb
Xiaomi,Xiaomi 17 Ultra,11-Mar-26,0.7,512,Fair,108399,135799,refurb
Xiaomi,Xiaomi 17 Ultra,11-Mar-26,0.7,512,Good,112999,135799,refurb
Xiaomi,Xiaomi 17T,4-Jun-26,0.5,256,Excellent,53299,84899,refurb
Xiaomi,Xiaomi 17T,4-Jun-26,0.5,512,Excellent,74399,113599,refurb
Xiaomi,Xiaomi 17T,4-Jun-26,0.5,256,Good,51199,84899,refurb
Xiaomi,Xiaomi Black Shark 2,1-Jun-19,7.5,128,Excellent,19799,25399,refurb
Xiaomi,Xiaomi Black Shark 2,1-Jun-19,7.5,256,Excellent,21799,26499,refurb
Xiaomi,Xiaomi Black Shark 2,1-Jun-19,7.5,128,Fair,18999,25399,refurb
Xiaomi,Xiaomi Black Shark 2,1-Jun-19,7.5,256,Fair,19799,26499,refurb
Xiaomi,Xiaomi Black Shark 2,1-Jun-19,7.5,128,Good,19699,25399,refurb
Xiaomi,Xiaomi Black Shark 2,1-Jun-19,7.5,256,Good,20999,26499,refurb
Xiaomi,Xiaomi Mi 10,13-Feb-20,6.8,128,Excellent,24999,38300,refurb
Xiaomi,Xiaomi Mi 10,13-Feb-20,6.8,256,Excellent,26699,40500,refurb
Xiaomi,Xiaomi Mi 10,13-Feb-20,6.8,128,Fair,23199,38300,refurb
Xiaomi,Xiaomi Mi 10,13-Feb-20,6.8,256,Fair,24799,40500,refurb
Xiaomi,Xiaomi Mi 10,13-Feb-20,6.8,128,Good,24099,38300,refurb
Xiaomi,Xiaomi Mi 10,13-Feb-20,6.8,256,Good,25699,40500,refurb
Xiaomi,Xiaomi Mi 10T,30-Sep-20,6.2,128,Excellent,17699,28600,refurb
Xiaomi,Xiaomi Mi 10T,30-Sep-20,6.2,128,Fair,16999,28600,refurb
Xiaomi,Xiaomi Mi 10T,30-Sep-20,6.2,128,Good,17049,28600,refurb
Xiaomi,Xiaomi Mi 10T Pro,30-Sep-20,6.2,128,Excellent,18199,29990,refurb
Xiaomi,Xiaomi Mi 10T Pro,30-Sep-20,6.2,128,Fair,16999,29990,refurb
Xiaomi,Xiaomi Mi 10T Pro,30-Sep-20,6.2,128,Good,17599,29990,refurb
Xiaomi,Xiaomi Mi 10i,5-Jan-20,6.9,64,Excellent,11599,19800,refurb
Xiaomi,Xiaomi Mi 10i,5-Jan-20,6.9,128,Excellent,12799,22600,refurb
Xiaomi,Xiaomi Mi 10i,5-Jan-20,6.9,64,Fair,10799,19800,refurb
Xiaomi,Xiaomi Mi 10i,5-Jan-20,6.9,128,Fair,12399,22600,refurb
Xiaomi,Xiaomi Mi 10i,5-Jan-20,6.9,64,Good,11199,19800,refurb
Xiaomi,Xiaomi Mi 10i,5-Jan-20,6.9,128,Good,12399,22600,refurb
Xiaomi,Xiaomi Mi 11 Lite,22-Jun-21,5.4,128,Excellent,13099,23500,refurb
Xiaomi,Xiaomi Mi 11 Lite,22-Jun-21,5.4,128,Fair,13199,23500,refurb
Xiaomi,Xiaomi Mi 11 Lite,22-Jun-21,5.4,128,Good,12649,23500,refurb
Xiaomi,Xiaomi Mi 11 Ultra,29-Apr-21,5.6,256,Excellent,59599,73899,refurb
Xiaomi,Xiaomi Mi 11 Ultra,29-Apr-21,5.6,256,Fair,55599,73899,refurb
Xiaomi,Xiaomi Mi 11 Ultra,29-Apr-21,5.6,256,Good,57799,73899,refurb
Xiaomi,Xiaomi Mi 11X,27-Apr-21,5.6,128,Excellent,16049,27299,refurb
Xiaomi,Xiaomi Mi 11X,27-Apr-21,5.6,128,Fair,15799,27299,refurb
Xiaomi,Xiaomi Mi 11X,27-Apr-21,5.6,128,Good,15499,27299,refurb
Xiaomi,Xiaomi Mi 11X Pro,24-Apr-21,5.6,128,Excellent,18899,26990,refurb
Xiaomi,Xiaomi Mi 11X Pro,24-Apr-21,5.6,256,Excellent,19799,33000,refurb
Xiaomi,Xiaomi Mi 11X Pro,24-Apr-21,5.6,128,Fair,17499,26990,refurb
Xiaomi,Xiaomi Mi 11X Pro,24-Apr-21,5.6,256,Fair,19399,33000,refurb
Xiaomi,Xiaomi Mi 11X Pro,24-Apr-21,5.6,128,Good,18199,26990,refurb
Xiaomi,Xiaomi Mi 11X Pro,24-Apr-21,5.6,256,Good,19799,33000,refurb
Xiaomi,Xiaomi Mi A3,5-Jul-19,7.4,64,Excellent,8499,12199,refurb
Xiaomi,Xiaomi Mi A3,5-Jul-19,7.4,128,Excellent,9449,15300,refurb
Xiaomi,Xiaomi Mi A3,5-Jul-19,7.4,64,Fair,7899,12199,refurb
Xiaomi,Xiaomi Mi A3,5-Jul-19,7.4,128,Fair,9099,15300,refurb
Xiaomi,Xiaomi Mi A3,5-Jul-19,7.4,64,Good,8199,12199,refurb
Xiaomi,Xiaomi Mi A3,5-Jul-19,7.4,128,Good,9149,15300,refurb
Xiaomi,Xiaomi Redmi 10,17-Mar-22,4.7,64,Excellent,8099,11999,refurb
Xiaomi,Xiaomi Redmi 10,17-Mar-22,4.7,128,Excellent,9299,14299,refurb
Xiaomi,Xiaomi Redmi 10,17-Mar-22,4.7,64,Fair,7499,11999,refurb
Xiaomi,Xiaomi Redmi 10,17-Mar-22,4.7,128,Fair,8699,14299,refurb
Xiaomi,Xiaomi Redmi 10,17-Mar-22,4.7,64,Good,7799,11999,refurb
Xiaomi,Xiaomi Redmi 10,17-Mar-22,4.7,128,Good,8999,14299,refurb
Xiaomi,Xiaomi Redmi 10 5G,29-Mar-22,4.7,64,Excellent,9299,10799,refurb
Xiaomi,Xiaomi Redmi 10 5G,29-Mar-22,4.7,64,Fair,8699,10799,refurb
Xiaomi,Xiaomi Redmi 10 5G,29-Mar-22,4.7,64,Good,8999,10799,refurb
Xiaomi,Xiaomi Redmi 10 Power,20-Apr-22,4.6,128,Excellent,10899,18999,refurb
Xiaomi,Xiaomi Redmi 10 Power,20-Apr-22,4.6,128,Fair,9999,18999,refurb
Xiaomi,Xiaomi Redmi 10 Power,20-Apr-22,4.6,128,Good,10399,18999,refurb
Xiaomi,Xiaomi Redmi 10 Prime,7-Sep-21,5.2,64,Excellent,8399,12799,refurb
Xiaomi,Xiaomi Redmi 10 Prime,7-Sep-21,5.2,128,Excellent,9799,14299,refurb
Xiaomi,Xiaomi Redmi 10 Prime,7-Sep-21,5.2,64,Fair,7799,12799,refurb
Xiaomi,Xiaomi Redmi 10 Prime,7-Sep-21,5.2,128,Fair,9199,14299,refurb
Xiaomi,Xiaomi Redmi 10 Prime,7-Sep-21,5.2,64,Good,8099,12799,refurb
Xiaomi,Xiaomi Redmi 10 Prime,7-Sep-21,5.2,128,Good,9499,14299,refurb
Xiaomi,Xiaomi Redmi 10 Prime 2022,10-May-22,4.6,64,Excellent,9899,13300,refurb
Xiaomi,Xiaomi Redmi 10 Prime 2022,10-May-22,4.6,128,Excellent,10699,16399,refurb
Xiaomi,Xiaomi Redmi 10 Prime 2022,10-May-22,4.6,64,Fair,9299,13300,refurb
Xiaomi,Xiaomi Redmi 10 Prime 2022,10-May-22,4.6,128,Fair,9999,16399,refurb
Xiaomi,Xiaomi Redmi 10 Prime 2022,10-May-22,4.6,64,Good,9599,13300,refurb
Xiaomi,Xiaomi Redmi 10 Prime 2022,10-May-22,4.6,128,Good,10299,16399,refurb
Xiaomi,Xiaomi Redmi 10A,20-Apr-22,4.6,32,Excellent,6999,15599,refurb
Xiaomi,Xiaomi Redmi 10A,20-Apr-22,4.6,64,Excellent,7399,10799,refurb
Xiaomi,Xiaomi Redmi 10A,20-Apr-22,4.6,32,Fair,6599,15599,refurb
Xiaomi,Xiaomi Redmi 10A,20-Apr-22,4.6,64,Fair,7199,10799,refurb
Xiaomi,Xiaomi Redmi 10A,20-Apr-22,4.6,32,Good,6799,15599,refurb
Xiaomi,Xiaomi Redmi 10A,20-Apr-22,4.6,64,Good,7399,10799,refurb
Xiaomi,Xiaomi Redmi 10A Sport,22-Jul-22,4.4,128,Excellent,9899,11399,refurb
Xiaomi,Xiaomi Redmi 10A Sport,22-Jul-22,4.4,128,Fair,9299,11399,refurb
Xiaomi,Xiaomi Redmi 10A Sport,22-Jul-22,4.4,128,Good,9599,11399,refurb
Xiaomi,Xiaomi Redmi 11 Prime,6-Sep-22,4.2,64,Excellent,8199,12799,refurb
Xiaomi,Xiaomi Redmi 11 Prime,6-Sep-22,4.2,128,Excellent,8699,22099,refurb
Xiaomi,Xiaomi Redmi 11 Prime,6-Sep-22,4.2,64,Fair,7799,12799,refurb
Xiaomi,Xiaomi Redmi 11 Prime,6-Sep-22,4.2,128,Fair,8099,22099,refurb
Xiaomi,Xiaomi Redmi 11 Prime,6-Sep-22,4.2,64,Good,7999,12799,refurb
Xiaomi,Xiaomi Redmi 11 Prime,6-Sep-22,4.2,128,Good,8399,22099,refurb
Xiaomi,Xiaomi Redmi 11 Prime 5G,6-Sep-22,4.2,64,Excellent,10799,23299,refurb
Xiaomi,Xiaomi Redmi 11 Prime 5G,6-Sep-22,4.2,128,Excellent,11899,18300,refurb
Xiaomi,Xiaomi Redmi 11 Prime 5G,6-Sep-22,4.2,64,Fair,10099,23299,refurb
Xiaomi,Xiaomi Redmi 11 Prime 5G,6-Sep-22,4.2,128,Fair,11099,18300,refurb
Xiaomi,Xiaomi Redmi 11 Prime 5G,6-Sep-22,4.2,64,Good,10399,23299,refurb
Xiaomi,Xiaomi Redmi 11 Prime 5G,6-Sep-22,4.2,128,Good,11499,18300,refurb
Xiaomi,Xiaomi Redmi 12,1-Aug-23,3.3,128,Excellent,8999,13699,refurb
Xiaomi,Xiaomi Redmi 12,1-Aug-23,3.3,128,Fair,8699,13699,refurb
Xiaomi,Xiaomi Redmi 12,1-Aug-23,3.3,128,Good,8699,13699,refurb
Xiaomi,Xiaomi Redmi 12 5G,1-Aug-23,3.3,128,Excellent,12099,18999,refurb
Xiaomi,Xiaomi Redmi 12 5G,1-Aug-23,3.3,256,Excellent,12799,20599,refurb
Xiaomi,Xiaomi Redmi 12 5G,1-Aug-23,3.3,128,Fair,11299,18999,refurb
Xiaomi,Xiaomi Redmi 12 5G,1-Aug-23,3.3,256,Fair,11999,20599,refurb
Xiaomi,Xiaomi Redmi 12 5G,1-Aug-23,3.3,128,Good,11699,18999,refurb
Xiaomi,Xiaomi Redmi 12 5G,1-Aug-23,3.3,256,Good,12399,20599,refurb
Xiaomi,Xiaomi Redmi 12C,30-Mar-23,3.7,64,Excellent,6999,10399,refurb
Xiaomi,Xiaomi Redmi 12C,30-Mar-23,3.7,128,Excellent,7749,10799,refurb
Xiaomi,Xiaomi Redmi 12C,30-Mar-23,3.7,64,Fair,6599,10399,refurb
Xiaomi,Xiaomi Redmi 12C,30-Mar-23,3.7,128,Fair,7499,10799,refurb
Xiaomi,Xiaomi Redmi 12C,30-Mar-23,3.7,64,Good,6799,10399,refurb
Xiaomi,Xiaomi Redmi 12C,30-Mar-23,3.7,128,Good,7499,10799,refurb
Xiaomi,Xiaomi Redmi 13 5G,9-Jul-24,2.4,128,Excellent,12399,16964,refurb
Xiaomi,Xiaomi Redmi 13 5G,9-Jul-24,2.4,128,Fair,11999,16964,refurb
Xiaomi,Xiaomi Redmi 13 5G,9-Jul-24,2.4,128,Good,11949,16964,refurb
Xiaomi,Xiaomi Redmi 13C,10-Nov-23,3.1,128,Excellent,8199,10999,refurb
Xiaomi,Xiaomi Redmi 13C,10-Nov-23,3.1,256,Excellent,9299,13999,refurb
Xiaomi,Xiaomi Redmi 13C,10-Nov-23,3.1,128,Fair,7799,10999,refurb
Xiaomi,Xiaomi Redmi 13C,10-Nov-23,3.1,256,Fair,8699,13999,refurb
Xiaomi,Xiaomi Redmi 13C,10-Nov-23,3.1,128,Good,7949,10999,refurb
Xiaomi,Xiaomi Redmi 13C,10-Nov-23,3.1,256,Good,8999,13999,refurb
Xiaomi,Xiaomi Redmi 13C 5G,6-Dec-23,3.0,128,Excellent,8749,16399,refurb
Xiaomi,Xiaomi Redmi 13C 5G,6-Dec-23,3.0,256,Excellent,9699,16699,refurb
Xiaomi,Xiaomi Redmi 13C 5G,6-Dec-23,3.0,128,Fair,8399,16399,refurb
Xiaomi,Xiaomi Redmi 13C 5G,6-Dec-23,3.0,256,Fair,9099,16699,refurb
Xiaomi,Xiaomi Redmi 13C 5G,6-Dec-23,3.0,128,Good,8449,16399,refurb
Xiaomi,Xiaomi Redmi 13C 5G,6-Dec-23,3.0,256,Good,9399,16699,refurb
Xiaomi,Xiaomi Redmi 14C 5G,6-Jan-25,1.9,64,Excellent,9799,12899,refurb
Xiaomi,Xiaomi Redmi 14C 5G,6-Jan-25,1.9,128,Excellent,11149,15399,refurb
Xiaomi,Xiaomi Redmi 14C 5G,6-Jan-25,1.9,64,Fair,9199,12899,refurb
Xiaomi,Xiaomi Redmi 14C 5G,6-Jan-25,1.9,128,Fair,10799,15399,refurb
Xiaomi,Xiaomi Redmi 14C 5G,6-Jan-25,1.9,64,Good,9499,12899,refurb
Xiaomi,Xiaomi Redmi 14C 5G,6-Jan-25,1.9,128,Good,10699,15399,refurb
Xiaomi,Xiaomi Redmi 15 5G,19-Aug-25,1.3,128,Excellent,16599,34999,refurb
Xiaomi,Xiaomi Redmi 15 5G,19-Aug-25,1.3,256,Excellent,22799,36999,refurb
Xiaomi,Xiaomi Redmi 15 5G,19-Aug-25,1.3,128,Fair,15299,34999,refurb
Xiaomi,Xiaomi Redmi 15 5G,19-Aug-25,1.3,256,Fair,21199,36999,refurb
Xiaomi,Xiaomi Redmi 15 5G,19-Aug-25,1.3,128,Good,21799,34999,refurb
Xiaomi,Xiaomi Redmi 15 5G,19-Aug-25,1.3,256,Good,21999,36999,refurb
Xiaomi,Xiaomi Redmi 15A 5G,27-Mar-26,0.7,64,Excellent,15199,14199,refurb
Xiaomi,Xiaomi Redmi 15A 5G,27-Mar-26,0.7,128,Excellent,18099,17099,refurb
Xiaomi,Xiaomi Redmi 15A 5G,27-Mar-26,0.7,64,Fair,14099,14199,refurb
Xiaomi,Xiaomi Redmi 15A 5G,27-Mar-26,0.7,128,Fair,16799,17099,refurb
Xiaomi,Xiaomi Redmi 15A 5G,27-Mar-26,0.7,64,Good,14599,14199,refurb
Xiaomi,Xiaomi Redmi 15A 5G,27-Mar-26,0.7,128,Good,17449,17099,refurb
Xiaomi,Xiaomi Redmi 15C 5G,3-Dec-25,1.0,128,Excellent,16299,21479,refurb
Xiaomi,Xiaomi Redmi 15C 5G,3-Dec-25,1.0,128,Fair,15099,21479,refurb
Xiaomi,Xiaomi Redmi 15C 5G,3-Dec-25,1.0,128,Good,15699,21479,refurb
Xiaomi,Xiaomi Redmi 7,5-Mar-19,7.7,16,Excellent,6799,8499,refurb
Xiaomi,Xiaomi Redmi 7,5-Mar-19,7.7,32,Excellent,7449,8900,refurb
Xiaomi,Xiaomi Redmi 7,5-Mar-19,7.7,64,Excellent,8299,10399,refurb
Xiaomi,Xiaomi Redmi 7,5-Mar-19,7.7,16,Fair,6399,8499,refurb
Xiaomi,Xiaomi Redmi 7,5-Mar-19,7.7,32,Fair,7049,8900,refurb
Xiaomi,Xiaomi Redmi 7,5-Mar-19,7.7,64,Fair,7699,10399,refurb
Xiaomi,Xiaomi Redmi 7,5-Mar-19,7.7,16,Good,6599,8499,refurb
Xiaomi,Xiaomi Redmi 7,5-Mar-19,7.7,32,Good,7249,8900,refurb
Xiaomi,Xiaomi Redmi 7,5-Mar-19,7.7,64,Good,7999,10399,refurb
Xiaomi,Xiaomi Redmi 7A,11-Jul-19,7.4,16,Excellent,6099,6900,refurb
Xiaomi,Xiaomi Redmi 7A,11-Jul-19,7.4,32,Excellent,7049,9000,refurb
Xiaomi,Xiaomi Redmi 7A,11-Jul-19,7.4,16,Fair,5699,6900,refurb
Xiaomi,Xiaomi Redmi 7A,11-Jul-19,7.4,32,Fair,6649,9000,refurb
Xiaomi,Xiaomi Redmi 7A,11-Jul-19,7.4,16,Good,5899,6900,refurb
Xiaomi,Xiaomi Redmi 7A,11-Jul-19,7.4,32,Good,6849,9000,refurb
Xiaomi,Xiaomi Redmi 8,12-Oct-20,6.1,32,Excellent,8399,9899,refurb
Xiaomi,Xiaomi Redmi 8,12-Oct-20,6.1,64,Excellent,8999,10999,refurb
Xiaomi,Xiaomi Redmi 8,12-Oct-20,6.1,32,Fair,7799,9899,refurb
Xiaomi,Xiaomi Redmi 8,12-Oct-20,6.1,64,Fair,8399,10999,refurb
Xiaomi,Xiaomi Redmi 8,12-Oct-20,6.1,32,Good,8099,9899,refurb
Xiaomi,Xiaomi Redmi 8,12-Oct-20,6.1,64,Good,8699,10999,refurb
Xiaomi,Xiaomi Redmi 8A,29-Sep-19,7.2,32,Excellent,6999,8879,refurb
Xiaomi,Xiaomi Redmi 8A,29-Sep-19,7.2,64,Excellent,7699,8099,refurb
Xiaomi,Xiaomi Redmi 8A,29-Sep-19,7.2,32,Fair,6799,8879,refurb
Xiaomi,Xiaomi Redmi 8A,29-Sep-19,7.2,64,Fair,7299,8099,refurb
Xiaomi,Xiaomi Redmi 8A,29-Sep-19,7.2,32,Good,6799,8879,refurb
Xiaomi,Xiaomi Redmi 8A,29-Sep-19,7.2,64,Good,7499,8099,refurb
Xiaomi,Xiaomi Redmi 8A Dual,11-Feb-20,6.8,32,Excellent,8049,10319,refurb
Xiaomi,Xiaomi Redmi 8A Dual,11-Feb-20,6.8,64,Excellent,8799,10439,refurb
Xiaomi,Xiaomi Redmi 8A Dual,11-Feb-20,6.8,32,Fair,7499,10319,refurb
Xiaomi,Xiaomi Redmi 8A Dual,11-Feb-20,6.8,64,Fair,8199,10439,refurb
Xiaomi,Xiaomi Redmi 8A Dual,11-Feb-20,6.8,32,Good,7749,10319,refurb
Xiaomi,Xiaomi Redmi 8A Dual,11-Feb-20,6.8,64,Good,8499,10439,refurb
Xiaomi,Xiaomi Redmi 9,27-Aug-20,6.3,32,Excellent,6399,15599,refurb
Xiaomi,Xiaomi Redmi 9,27-Aug-20,6.3,64,Excellent,6799,10600,refurb
Xiaomi,Xiaomi Redmi 9,27-Aug-20,6.3,128,Excellent,7449,13399,refurb
Xiaomi,Xiaomi Redmi 9,27-Aug-20,6.3,32,Fair,5999,15599,refurb
Xiaomi,Xiaomi Redmi 9,27-Aug-20,6.3,64,Fair,6399,10600,refurb
Xiaomi,Xiaomi Redmi 9,27-Aug-20,6.3,128,Fair,7049,13399,refurb
Xiaomi,Xiaomi Redmi 9,27-Aug-20,6.3,32,Good,6199,15599,refurb
Xiaomi,Xiaomi Redmi 9,27-Aug-20,6.3,64,Good,6599,10600,refurb
Xiaomi,Xiaomi Redmi 9,27-Aug-20,6.3,128,Good,6999,13399,refurb
Xiaomi,Xiaomi Redmi 9 Activ,24-Sep-21,5.2,64,Excellent,9399,10399,refurb
Xiaomi,Xiaomi Redmi 9 Activ,24-Sep-21,5.2,128,Excellent,9999,11899,refurb
Xiaomi,Xiaomi Redmi 9 Activ,24-Sep-21,5.2,64,Fair,8799,10399,refurb
Xiaomi,Xiaomi Redmi 9 Activ,24-Sep-21,5.2,128,Fair,9399,11899,refurb
Xiaomi,Xiaomi Redmi 9 Activ,24-Sep-21,5.2,64,Good,9099,10399,refurb
Xiaomi,Xiaomi Redmi 9 Activ,24-Sep-21,5.2,128,Good,9699,11899,refurb
Xiaomi,Xiaomi Redmi 9 Power,17-Dec-20,6.0,64,Excellent,7599,10699,refurb
Xiaomi,Xiaomi Redmi 9 Power,17-Dec-20,6.0,128,Excellent,8299,13999,refurb
Xiaomi,Xiaomi Redmi 9 Power,17-Dec-20,6.0,64,Fair,7199,10699,refurb
Xiaomi,Xiaomi Redmi 9 Power,17-Dec-20,6.0,128,Fair,7799,13999,refurb
Xiaomi,Xiaomi Redmi 9 Power,17-Dec-20,6.0,64,Good,7399,10699,refurb
Xiaomi,Xiaomi Redmi 9 Power,17-Dec-20,6.0,128,Good,8049,13999,refurb
Xiaomi,Xiaomi Redmi 9 Prime,4-Aug-20,6.3,64,Excellent,8099,12200,refurb
Xiaomi,Xiaomi Redmi 9 Prime,4-Aug-20,6.3,128,Excellent,8499,10799,refurb
Xiaomi,Xiaomi Redmi 9 Prime,4-Aug-20,6.3,64,Fair,7499,12200,refurb
Xiaomi,Xiaomi Redmi 9 Prime,4-Aug-20,6.3,128,Fair,7899,10799,refurb
Xiaomi,Xiaomi Redmi 9 Prime,4-Aug-20,6.3,64,Good,7799,12200,refurb
Xiaomi,Xiaomi Redmi 9 Prime,4-Aug-20,6.3,128,Good,8199,10799,refurb
Xiaomi,Xiaomi Redmi 9A,30-Jun-20,6.4,32,Excellent,6199,8900,refurb
Xiaomi,Xiaomi Redmi 9A,30-Jun-20,6.4,64,Excellent,6999,9099,refurb
Xiaomi,Xiaomi Redmi 9A,30-Jun-20,6.4,32,Fair,6199,8900,refurb
Xiaomi,Xiaomi Redmi 9A,30-Jun-20,6.4,64,Fair,6599,9099,refurb
Xiaomi,Xiaomi Redmi 9A,30-Jun-20,6.4,32,Good,5999,8900,refurb
Xiaomi,Xiaomi Redmi 9A,30-Jun-20,6.4,64,Good,6799,9099,refurb
Xiaomi,Xiaomi Redmi 9i,9-Sep-20,6.2,64,Excellent,6299,10300,refurb
Xiaomi,Xiaomi Redmi 9i,9-Sep-20,6.2,128,Excellent,6699,11300,refurb
Xiaomi,Xiaomi Redmi 9i,9-Sep-20,6.2,64,Fair,5899,10300,refurb
Xiaomi,Xiaomi Redmi 9i,9-Sep-20,6.2,128,Fair,6299,11300,refurb
Xiaomi,Xiaomi Redmi 9i,9-Sep-20,6.2,64,Good,6099,10300,refurb
Xiaomi,Xiaomi Redmi 9i,9-Sep-20,6.2,128,Good,6499,11300,refurb
Xiaomi,Xiaomi Redmi A1,6-Sep-22,4.2,32,Excellent,6299,6229,refurb
Xiaomi,Xiaomi Redmi A1,6-Sep-22,4.2,32,Fair,5899,6229,refurb
Xiaomi,Xiaomi Redmi A1,6-Sep-22,4.2,32,Good,6099,6229,refurb
Xiaomi,Xiaomi Redmi A1 Plus,14-Oct-22,4.1,32,Excellent,8049,8639,refurb
Xiaomi,Xiaomi Redmi A1 Plus,14-Oct-22,4.1,32,Fair,7599,8639,refurb
Xiaomi,Xiaomi Redmi A1 Plus,14-Oct-22,4.1,32,Good,7799,8639,refurb
Xiaomi,Xiaomi Redmi A2,19-May-23,3.5,32,Excellent,6799,7199,refurb
Xiaomi,Xiaomi Redmi A2,19-May-23,3.5,64,Excellent,7549,8499,refurb
Xiaomi,Xiaomi Redmi A2,19-May-23,3.5,32,Fair,6399,7199,refurb
Xiaomi,Xiaomi Redmi A2,19-May-23,3.5,64,Fair,7149,8499,refurb
Xiaomi,Xiaomi Redmi A2,19-May-23,3.5,32,Good,6599,7199,refurb
Xiaomi,Xiaomi Redmi A2,19-May-23,3.5,64,Good,7599,8499,refurb
Xiaomi,Xiaomi Redmi A2 Plus,19-May-23,3.5,64,Excellent,8199,9099,refurb
Xiaomi,Xiaomi Redmi A2 Plus,19-May-23,3.5,128,Excellent,8699,9959,refurb
Xiaomi,Xiaomi Redmi A2 Plus,19-May-23,3.5,64,Fair,7799,9099,refurb
Xiaomi,Xiaomi Redmi A2 Plus,19-May-23,3.5,128,Fair,8099,9959,refurb
Xiaomi,Xiaomi Redmi A2 Plus,19-May-23,3.5,64,Good,7999,9099,refurb
Xiaomi,Xiaomi Redmi A2 Plus,19-May-23,3.5,128,Good,8399,9959,refurb
Xiaomi,Xiaomi Redmi A3,14-Feb-24,2.8,64,Excellent,7999,8499,refurb
Xiaomi,Xiaomi Redmi A3,14-Feb-24,2.8,128,Excellent,8799,10599,refurb
Xiaomi,Xiaomi Redmi A3,14-Feb-24,2.8,64,Fair,7499,8499,refurb
Xiaomi,Xiaomi Redmi A3,14-Feb-24,2.8,128,Fair,8199,10599,refurb
Xiaomi,Xiaomi Redmi A3,14-Feb-24,2.8,64,Good,7699,8499,refurb
Xiaomi,Xiaomi Redmi A3,14-Feb-24,2.8,128,Good,8499,10599,refurb
Xiaomi,Xiaomi Redmi A3x,30-Jun-24,2.4,64,Excellent,8899,10399,refurb
Xiaomi,Xiaomi Redmi A3x,30-Jun-24,2.4,128,Excellent,9799,9999,refurb
Xiaomi,Xiaomi Redmi A3x,30-Jun-24,2.4,64,Fair,8299,10399,refurb
Xiaomi,Xiaomi Redmi A3x,30-Jun-24,2.4,128,Fair,9199,9999,refurb
Xiaomi,Xiaomi Redmi A3x,30-Jun-24,2.4,64,Good,8899,10399,refurb
Xiaomi,Xiaomi Redmi A3x,30-Jun-24,2.4,128,Good,9499,9999,refurb
Xiaomi,Xiaomi Redmi A4 5G,20-Nov-24,2.0,64,Excellent,9499,9699,refurb
Xiaomi,Xiaomi Redmi A4 5G,20-Nov-24,2.0,128,Excellent,9799,10399,refurb
Xiaomi,Xiaomi Redmi A4 5G,20-Nov-24,2.0,64,Fair,8899,9699,refurb
Xiaomi,Xiaomi Redmi A4 5G,20-Nov-24,2.0,128,Fair,9199,10399,refurb
Xiaomi,Xiaomi Redmi A4 5G,20-Nov-24,2.0,64,Good,9199,9699,refurb
Xiaomi,Xiaomi Redmi A4 5G,20-Nov-24,2.0,128,Good,9499,10399,refurb
Xiaomi,Xiaomi Redmi A5,15-Apr-25,1.6,64,Excellent,7899,7699,refurb
Xiaomi,Xiaomi Redmi A5,15-Apr-25,1.6,128,Excellent,8199,8199,refurb
Xiaomi,Xiaomi Redmi A5,15-Apr-25,1.6,64,Fair,7499,7699,refurb
Xiaomi,Xiaomi Redmi A5,15-Apr-25,1.6,128,Fair,7599,8199,refurb
Xiaomi,Xiaomi Redmi A5,15-Apr-25,1.6,64,Good,7699,7699,refurb
Xiaomi,Xiaomi Redmi A5,15-Apr-25,1.6,128,Good,7899,8199,refurb
Xiaomi,Xiaomi Redmi A7,21-Apr-26,0.6,64,Excellent,11899,14999,refurb
Xiaomi,Xiaomi Redmi A7,21-Apr-26,0.6,64,Fair,11499,14999,refurb
Xiaomi,Xiaomi Redmi A7,21-Apr-26,0.6,64,Good,11899,14999,refurb
Xiaomi,Xiaomi Redmi A7 Pro 5G,15-Apr-26,0.6,64,Excellent,12299,15999,refurb
Xiaomi,Xiaomi Redmi A7 Pro 5G,15-Apr-26,0.6,128,Excellent,13499,19399,refurb
Xiaomi,Xiaomi Redmi A7 Pro 5G,15-Apr-26,0.6,64,Fair,11499,15999,refurb
Xiaomi,Xiaomi Redmi A7 Pro 5G,15-Apr-26,0.6,128,Fair,12499,19399,refurb
Xiaomi,Xiaomi Redmi A7 Pro 5G,15-Apr-26,0.6,64,Good,11899,15999,refurb
Xiaomi,Xiaomi Redmi A7 Pro 5G,15-Apr-26,0.6,128,Good,12999,19399,refurb
Xiaomi,Xiaomi Redmi Go,5-Jan-19,7.9,16,Excellent,6799,7799,refurb
Xiaomi,Xiaomi Redmi Go,5-Jan-19,7.9,16,Fair,6399,7799,refurb
Xiaomi,Xiaomi Redmi Go,5-Jan-19,7.9,16,Good,6599,7799,refurb
Xiaomi,Xiaomi Redmi K20,5-May-19,7.6,64,Excellent,15399,19319,refurb
Xiaomi,Xiaomi Redmi K20,5-May-19,7.6,128,Excellent,16499,17800,refurb
Xiaomi,Xiaomi Redmi K20,5-May-19,7.6,64,Fair,14299,19319,refurb
Xiaomi,Xiaomi Redmi K20,5-May-19,7.6,128,Fair,15399,17800,refurb
Xiaomi,Xiaomi Redmi K20,5-May-19,7.6,64,Good,14799,19319,refurb
Xiaomi,Xiaomi Redmi K20,5-May-19,7.6,128,Good,15899,17800,refurb
Xiaomi,Xiaomi Redmi K20 Pro,28-May-19,7.5,64,Excellent,15199,19500,refurb
Xiaomi,Xiaomi Redmi K20 Pro,28-May-19,7.5,128,Excellent,16299,17500,refurb
Xiaomi,Xiaomi Redmi K20 Pro,28-May-19,7.5,256,Excellent,17499,22600,refurb
Xiaomi,Xiaomi Redmi K20 Pro,28-May-19,7.5,64,Fair,14199,19500,refurb
Xiaomi,Xiaomi Redmi K20 Pro,28-May-19,7.5,128,Fair,15199,17500,refurb
Xiaomi,Xiaomi Redmi K20 Pro,28-May-19,7.5,256,Fair,16299,22600,refurb
Xiaomi,Xiaomi Redmi K20 Pro,28-May-19,7.5,64,Good,14699,19500,refurb
Xiaomi,Xiaomi Redmi K20 Pro,28-May-19,7.5,128,Good,15699,17500,refurb
Xiaomi,Xiaomi Redmi K20 Pro,28-May-19,7.5,256,Good,16899,22600,refurb
Xiaomi,Xiaomi Redmi K50i 5G,20-Jul-22,4.4,128,Excellent,15599,27900,refurb
Xiaomi,Xiaomi Redmi K50i 5G,20-Jul-22,4.4,256,Excellent,16599,30900,refurb
Xiaomi,Xiaomi Redmi K50i 5G,20-Jul-22,4.4,128,Fair,14599,27900,refurb
Xiaomi,Xiaomi Redmi K50i 5G,20-Jul-22,4.4,256,Fair,15399,30900,refurb
Xiaomi,Xiaomi Redmi K50i 5G,20-Jul-22,4.4,128,Good,15099,27900,refurb
Xiaomi,Xiaomi Redmi K50i 5G,20-Jul-22,4.4,256,Good,15999,30900,refurb
Xiaomi,Xiaomi Redmi Note 10,16-Mar-21,5.7,64,Excellent,8699,13499,refurb
Xiaomi,Xiaomi Redmi Note 10,16-Mar-21,5.7,128,Excellent,9299,16099,refurb
Xiaomi,Xiaomi Redmi Note 10,16-Mar-21,5.7,64,Fair,8099,13499,refurb
Xiaomi,Xiaomi Redmi Note 10,16-Mar-21,5.7,128,Fair,8699,16099,refurb
Xiaomi,Xiaomi Redmi Note 10,16-Mar-21,5.7,64,Good,8399,13499,refurb
Xiaomi,Xiaomi Redmi Note 10,16-Mar-21,5.7,128,Good,8999,16099,refurb
Xiaomi,Xiaomi Redmi Note 10 5G,4-Aug-20,6.3,64,Excellent,14299,16799,refurb
Xiaomi,Xiaomi Redmi Note 10 5G,4-Aug-20,6.3,128,Excellent,15899,17299,refurb
Xiaomi,Xiaomi Redmi Note 10 5G,4-Aug-20,6.3,64,Fair,13299,16799,refurb
Xiaomi,Xiaomi Redmi Note 10 5G,4-Aug-20,6.3,128,Fair,14899,17299,refurb
Xiaomi,Xiaomi Redmi Note 10 5G,4-Aug-20,6.3,64,Good,13799,16799,refurb
Xiaomi,Xiaomi Redmi Note 10 5G,4-Aug-20,6.3,128,Good,15399,17299,refurb
Xiaomi,Xiaomi Redmi Note 10 Lite,30-Sep-21,5.2,64,Excellent,9899,15000,refurb
Xiaomi,Xiaomi Redmi Note 10 Lite,30-Sep-21,5.2,128,Excellent,11099,16900,refurb
Xiaomi,Xiaomi Redmi Note 10 Lite,30-Sep-21,5.2,64,Fair,9299,15000,refurb
Xiaomi,Xiaomi Redmi Note 10 Lite,30-Sep-21,5.2,128,Fair,10299,16900,refurb
Xiaomi,Xiaomi Redmi Note 10 Lite,30-Sep-21,5.2,64,Good,9599,15000,refurb
Xiaomi,Xiaomi Redmi Note 10 Lite,30-Sep-21,5.2,128,Good,10649,16900,refurb
Xiaomi,Xiaomi Redmi Note 10 Pro,17-Mar-21,5.7,64,Excellent,10399,18300,refurb
Xiaomi,Xiaomi Redmi Note 10 Pro,17-Mar-21,5.7,128,Excellent,10999,27799,refurb
Xiaomi,Xiaomi Redmi Note 10 Pro,17-Mar-21,5.7,64,Fair,9799,18300,refurb
Xiaomi,Xiaomi Redmi Note 10 Pro,17-Mar-21,5.7,128,Fair,10099,27799,refurb
Xiaomi,Xiaomi Redmi Note 10 Pro,17-Mar-21,5.7,64,Good,10099,18300,refurb
Xiaomi,Xiaomi Redmi Note 10 Pro,17-Mar-21,5.7,128,Good,10899,27799,refurb
Xiaomi,Xiaomi Redmi Note 10 Pro Max,18-Mar-21,5.7,64,Excellent,11399,17600,refurb
Xiaomi,Xiaomi Redmi Note 10 Pro Max,18-Mar-21,5.7,128,Excellent,12499,20899,refurb
Xiaomi,Xiaomi Redmi Note 10 Pro Max,18-Mar-21,5.7,64,Fair,10599,17600,refurb
Xiaomi,Xiaomi Redmi Note 10 Pro Max,18-Mar-21,5.7,128,Fair,11349,20899,refurb
Xiaomi,Xiaomi Redmi Note 10 Pro Max,18-Mar-21,5.7,64,Good,10999,17600,refurb
Xiaomi,Xiaomi Redmi Note 10 Pro Max,18-Mar-21,5.7,128,Good,11399,20899,refurb
Xiaomi,Xiaomi Redmi Note 10T 5G,26-Jul-21,5.4,64,Excellent,10299,15599,refurb
Xiaomi,Xiaomi Redmi Note 10T 5G,26-Jul-21,5.4,128,Excellent,10999,17000,refurb
Xiaomi,Xiaomi Redmi Note 10T 5G,26-Jul-21,5.4,64,Fair,9599,15599,refurb
Xiaomi,Xiaomi Redmi Note 10T 5G,26-Jul-21,5.4,128,Fair,10099,17000,refurb
Xiaomi,Xiaomi Redmi Note 10T 5G,26-Jul-21,5.4,64,Good,9899,15599,refurb
Xiaomi,Xiaomi Redmi Note 10T 5G,26-Jul-21,5.4,128,Good,10599,17000,refurb
Xiaomi,Xiaomi Redmi Note 10s,13-May-21,5.6,64,Excellent,9299,18999,refurb
Xiaomi,Xiaomi Redmi Note 10s,13-May-21,5.6,128,Excellent,10299,21299,refurb
Xiaomi,Xiaomi Redmi Note 10s,13-May-21,5.6,64,Fair,8699,18999,refurb
Xiaomi,Xiaomi Redmi Note 10s,13-May-21,5.6,128,Fair,9999,21299,refurb
Xiaomi,Xiaomi Redmi Note 10s,13-May-21,5.6,64,Good,8999,18999,refurb
Xiaomi,Xiaomi Redmi Note 10s,13-May-21,5.6,128,Good,9949,21299,refurb
Xiaomi,Xiaomi Redmi Note 11,9-Feb-22,4.8,64,Excellent,9349,15000,refurb
Xiaomi,Xiaomi Redmi Note 11,9-Feb-22,4.8,128,Excellent,10849,18499,refurb
Xiaomi,Xiaomi Redmi Note 11,9-Feb-22,4.8,64,Fair,9099,15000,refurb
Xiaomi,Xiaomi Redmi Note 11,9-Feb-22,4.8,128,Fair,10049,18499,refurb
Xiaomi,Xiaomi Redmi Note 11,9-Feb-22,4.8,64,Good,8699,15000,refurb
Xiaomi,Xiaomi Redmi Note 11,9-Feb-22,4.8,128,Good,10449,18499,refurb
Xiaomi,Xiaomi Redmi Note 11 Pro,9-Mar-22,4.7,128,Excellent,12849,22900,refurb
Xiaomi,Xiaomi Redmi Note 11 Pro,9-Mar-22,4.7,128,Fair,12599,22900,refurb
Xiaomi,Xiaomi Redmi Note 11 Pro,9-Mar-22,4.7,128,Good,11799,22900,refurb
Xiaomi,Xiaomi Redmi Note 11 Pro Plus 5G,9-Mar-22,4.7,128,Excellent,13599,24800,refurb
Xiaomi,Xiaomi Redmi Note 11 Pro Plus 5G,9-Mar-22,4.7,256,Excellent,15499,26399,refurb
Xiaomi,Xiaomi Redmi Note 11 Pro Plus 5G,9-Mar-22,4.7,128,Fair,13099,24800,refurb
Xiaomi,Xiaomi Redmi Note 11 Pro Plus 5G,9-Mar-22,4.7,256,Fair,14499,26399,refurb
Xiaomi,Xiaomi Redmi Note 11 Pro Plus 5G,9-Mar-22,4.7,128,Good,13099,24800,refurb
Xiaomi,Xiaomi Redmi Note 11 Pro Plus 5G,9-Mar-22,4.7,256,Good,14999,26399,refurb
Xiaomi,Xiaomi Redmi Note 11 SE,26-Aug-22,4.3,64,Excellent,11999,16999,refurb
Xiaomi,Xiaomi Redmi Note 11 SE,26-Aug-22,4.3,64,Fair,11199,16999,refurb
Xiaomi,Xiaomi Redmi Note 11 SE,26-Aug-22,4.3,64,Good,11599,16999,refurb
Xiaomi,Xiaomi Redmi Note 11S,9-Feb-22,4.8,64,Excellent,8899,17800,refurb
Xiaomi,Xiaomi Redmi Note 11S,9-Feb-22,4.8,128,Excellent,9949,19600,refurb
Xiaomi,Xiaomi Redmi Note 11S,9-Feb-22,4.8,64,Fair,8299,17800,refurb
Xiaomi,Xiaomi Redmi Note 11S,9-Feb-22,4.8,128,Fair,9699,19600,refurb
Xiaomi,Xiaomi Redmi Note 11S,9-Feb-22,4.8,64,Good,8599,17800,refurb
Xiaomi,Xiaomi Redmi Note 11S,9-Feb-22,4.8,128,Good,9649,19600,refurb
Xiaomi,Xiaomi Redmi Note 11T 5G,30-Nov-21,5.0,64,Excellent,11199,18600,refurb
Xiaomi,Xiaomi Redmi Note 11T 5G,30-Nov-21,5.0,128,Excellent,12599,20600,refurb
Xiaomi,Xiaomi Redmi Note 11T 5G,30-Nov-21,5.0,64,Fair,10299,18600,refurb
Xiaomi,Xiaomi Redmi Note 11T 5G,30-Nov-21,5.0,128,Fair,12299,20600,refurb
Xiaomi,Xiaomi Redmi Note 11T 5G,30-Nov-21,5.0,64,Good,10799,18600,refurb
Xiaomi,Xiaomi Redmi Note 11T 5G,30-Nov-21,5.0,128,Good,12149,20600,refurb
Xiaomi,Xiaomi Redmi Note 12,30-Mar-23,3.7,64,Excellent,10699,17399,refurb
Xiaomi,Xiaomi Redmi Note 12,30-Mar-23,3.7,128,Excellent,11499,18199,refurb
Xiaomi,Xiaomi Redmi Note 12,30-Mar-23,3.7,64,Fair,9899,17399,refurb
Xiaomi,Xiaomi Redmi Note 12,30-Mar-23,3.7,128,Fair,10699,18199,refurb
Xiaomi,Xiaomi Redmi Note 12,30-Mar-23,3.7,64,Good,10199,17399,refurb
Xiaomi,Xiaomi Redmi Note 12,30-Mar-23,3.7,128,Good,11099,18199,refurb
Xiaomi,Xiaomi Redmi Note 12 5G,5-Jan-23,3.9,128,Excellent,11999,23899,refurb
Xiaomi,Xiaomi Redmi Note 12 5G,5-Jan-23,3.9,256,Excellent,13299,37799,refurb
Xiaomi,Xiaomi Redmi Note 12 5G,5-Jan-23,3.9,128,Fair,11599,23899,refurb
Xiaomi,Xiaomi Redmi Note 12 5G,5-Jan-23,3.9,256,Fair,12499,37799,refurb
Xiaomi,Xiaomi Redmi Note 12 5G,5-Jan-23,3.9,128,Good,11599,23899,refurb
Xiaomi,Xiaomi Redmi Note 12 5G,5-Jan-23,3.9,256,Good,12899,37799,refurb
Xiaomi,Xiaomi Redmi Note 12 Pro 5G,5-Jan-23,3.9,128,Excellent,14849,28199,refurb
Xiaomi,Xiaomi Redmi Note 12 Pro 5G,5-Jan-23,3.9,256,Excellent,16299,30699,refurb
Xiaomi,Xiaomi Redmi Note 12 Pro 5G,5-Jan-23,3.9,128,Fair,13849,28199,refurb
Xiaomi,Xiaomi Redmi Note 12 Pro 5G,5-Jan-23,3.9,256,Fair,15099,30699,refurb
Xiaomi,Xiaomi Redmi Note 12 Pro 5G,5-Jan-23,3.9,128,Good,14349,28199,refurb
Xiaomi,Xiaomi Redmi Note 12 Pro 5G,5-Jan-23,3.9,256,Good,15699,30699,refurb
Xiaomi,Xiaomi Redmi Note 12 Pro Plus 5G,5-Jan-23,3.9,256,Excellent,18249,36299,refurb
Xiaomi,Xiaomi Redmi Note 12 Pro Plus 5G,5-Jan-23,3.9,256,Fair,16299,36299,refurb
Xiaomi,Xiaomi Redmi Note 12 Pro Plus 5G,5-Jan-23,3.9,256,Good,17599,36299,refurb
Xiaomi,Xiaomi Redmi Note 13 5G,4-Jan-24,2.9,128,Excellent,13999,22699,refurb
Xiaomi,Xiaomi Redmi Note 13 5G,4-Jan-24,2.9,256,Excellent,15599,25099,refurb
Xiaomi,Xiaomi Redmi Note 13 5G,4-Jan-24,2.9,128,Fair,12999,22699,refurb
Xiaomi,Xiaomi Redmi Note 13 5G,4-Jan-24,2.9,256,Fair,14099,25099,refurb
Xiaomi,Xiaomi Redmi Note 13 5G,4-Jan-24,2.9,128,Good,13499,22699,refurb
Xiaomi,Xiaomi Redmi Note 13 5G,4-Jan-24,2.9,256,Good,15049,25099,refurb
Xiaomi,Xiaomi Redmi Note 13 Pro 5G,4-Jan-24,2.9,128,Excellent,16799,29599,refurb
Xiaomi,Xiaomi Redmi Note 13 Pro 5G,4-Jan-24,2.9,256,Excellent,17899,33999,refurb
Xiaomi,Xiaomi Redmi Note 13 Pro 5G,4-Jan-24,2.9,128,Fair,15599,29599,refurb
Xiaomi,Xiaomi Redmi Note 13 Pro 5G,4-Jan-24,2.9,256,Fair,16699,33999,refurb
Xiaomi,Xiaomi Redmi Note 13 Pro 5G,4-Jan-24,2.9,128,Good,16199,29599,refurb
Xiaomi,Xiaomi Redmi Note 13 Pro 5G,4-Jan-24,2.9,256,Good,17299,33999,refurb
Xiaomi,Xiaomi Redmi Note 13 Pro Plus 5G,4-Jan-24,2.9,256,Excellent,19799,38699,refurb
Xiaomi,Xiaomi Redmi Note 13 Pro Plus 5G,4-Jan-24,2.9,512,Excellent,23099,40899,refurb
Xiaomi,Xiaomi Redmi Note 13 Pro Plus 5G,4-Jan-24,2.9,256,Fair,18899,38699,refurb
Xiaomi,Xiaomi Redmi Note 13 Pro Plus 5G,4-Jan-24,2.9,512,Fair,21499,40899,refurb
Xiaomi,Xiaomi Redmi Note 13 Pro Plus 5G,4-Jan-24,2.9,256,Good,19449,38699,refurb
Xiaomi,Xiaomi Redmi Note 13 Pro Plus 5G,4-Jan-24,2.9,512,Good,22299,40899,refurb
Xiaomi,Xiaomi Redmi Note 14 5G,9-Dec-24,2.0,128,Excellent,15149,25699,refurb
Xiaomi,Xiaomi Redmi Note 14 5G,9-Dec-24,2.0,256,Excellent,16799,29599,refurb
Xiaomi,Xiaomi Redmi Note 14 5G,9-Dec-24,2.0,128,Fair,14499,25699,refurb
Xiaomi,Xiaomi Redmi Note 14 5G,9-Dec-24,2.0,256,Fair,15599,29599,refurb
Xiaomi,Xiaomi Redmi Note 14 5G,9-Dec-24,2.0,128,Good,14599,25699,refurb
Xiaomi,Xiaomi Redmi Note 14 5G,9-Dec-24,2.0,256,Good,16199,29599,refurb
Xiaomi,Xiaomi Redmi Note 14 Pro 5G,9-Dec-24,2.0,128,Excellent,22399,32199,refurb
Xiaomi,Xiaomi Redmi Note 14 Pro 5G,9-Dec-24,2.0,256,Excellent,24899,34699,refurb
Xiaomi,Xiaomi Redmi Note 14 Pro 5G,9-Dec-24,2.0,128,Fair,20799,32199,refurb
Xiaomi,Xiaomi Redmi Note 14 Pro 5G,9-Dec-24,2.0,256,Fair,23099,34699,refurb
Xiaomi,Xiaomi Redmi Note 14 Pro 5G,9-Dec-24,2.0,128,Good,21599,32199,refurb
Xiaomi,Xiaomi Redmi Note 14 Pro 5G,9-Dec-24,2.0,256,Good,23999,34699,refurb
Xiaomi,Xiaomi Redmi Note 14 Pro Plus 5G,9-Dec-24,2.0,128,Excellent,22399,39899,refurb
Xiaomi,Xiaomi Redmi Note 14 Pro Plus 5G,9-Dec-24,2.0,256,Excellent,23899,42399,refurb
Xiaomi,Xiaomi Redmi Note 14 Pro Plus 5G,9-Dec-24,2.0,512,Excellent,26099,46199,refurb
Xiaomi,Xiaomi Redmi Note 14 Pro Plus 5G,9-Dec-24,2.0,128,Fair,20799,39899,refurb
Xiaomi,Xiaomi Redmi Note 14 Pro Plus 5G,9-Dec-24,2.0,256,Fair,22199,42399,refurb
Xiaomi,Xiaomi Redmi Note 14 Pro Plus 5G,9-Dec-24,2.0,512,Fair,24199,46199,refurb
Xiaomi,Xiaomi Redmi Note 14 Pro Plus 5G,9-Dec-24,2.0,128,Good,21599,39899,refurb
Xiaomi,Xiaomi Redmi Note 14 Pro Plus 5G,9-Dec-24,2.0,256,Good,22999,42399,refurb
Xiaomi,Xiaomi Redmi Note 14 Pro Plus 5G,9-Dec-24,2.0,512,Good,25099,46199,refurb
Xiaomi,Xiaomi Redmi Note 14 SE 5G,28-Jul-25,1.3,128,Excellent,13599,19284,refurb
Xiaomi,Xiaomi Redmi Note 14 SE 5G,28-Jul-25,1.3,128,Fair,12599,19284,refurb
Xiaomi,Xiaomi Redmi Note 14 SE 5G,28-Jul-25,1.3,128,Good,13099,19284,refurb
Xiaomi,Xiaomi Redmi Note 15 5G,9-Jan-26,0.9,128,Excellent,23899,26999,refurb
Xiaomi,Xiaomi Redmi Note 15 5G,9-Jan-26,0.9,256,Excellent,26599,27199,refurb
Xiaomi,Xiaomi Redmi Note 15 5G,9-Jan-26,0.9,128,Fair,22199,26999,refurb
Xiaomi,Xiaomi Redmi Note 15 5G,9-Jan-26,0.9,256,Fair,24599,27199,refurb
Xiaomi,Xiaomi Redmi Note 15 5G,9-Jan-26,0.9,128,Good,22999,26999,refurb
Xiaomi,Xiaomi Redmi Note 15 5G,9-Jan-26,0.9,256,Good,25599,27199,refurb
Xiaomi,Xiaomi Redmi Note 15 Pro 5G,29-Jan-26,0.8,128,Excellent,27499,33999,refurb
Xiaomi,Xiaomi Redmi Note 15 Pro 5G,29-Jan-26,0.8,256,Excellent,29899,34999,refurb
Xiaomi,Xiaomi Redmi Note 15 Pro 5G,29-Jan-26,0.8,128,Fair,25499,33999,refurb
Xiaomi,Xiaomi Redmi Note 15 Pro 5G,29-Jan-26,0.8,256,Fair,27699,34999,refurb
Xiaomi,Xiaomi Redmi Note 15 Pro 5G,29-Jan-26,0.8,128,Good,26499,33999,refurb
Xiaomi,Xiaomi Redmi Note 15 Pro 5G,29-Jan-26,0.8,256,Good,28799,34999,refurb
Xiaomi,Xiaomi Redmi Note 15 Pro Plus 5G,29-Jan-26,0.8,256,Excellent,34299,41999,refurb
Xiaomi,Xiaomi Redmi Note 15 Pro Plus 5G,29-Jan-26,0.8,512,Excellent,37099,44999,refurb
Xiaomi,Xiaomi Redmi Note 15 Pro Plus 5G,29-Jan-26,0.8,256,Fair,30699,41999,refurb
Xiaomi,Xiaomi Redmi Note 15 Pro Plus 5G,29-Jan-26,0.8,512,Fair,34299,44999,refurb
Xiaomi,Xiaomi Redmi Note 15 Pro Plus 5G,29-Jan-26,0.8,256,Good,31949,41999,refurb
Xiaomi,Xiaomi Redmi Note 15 Pro Plus 5G,29-Jan-26,0.8,512,Good,35699,44999,refurb
Xiaomi,Xiaomi Redmi Note 15 SE 5G,2-Apr-26,0.7,128,Excellent,21399,35999,refurb
Xiaomi,Xiaomi Redmi Note 15 SE 5G,2-Apr-26,0.7,256,Excellent,24999,38299,refurb
Xiaomi,Xiaomi Redmi Note 15 SE 5G,2-Apr-26,0.7,128,Fair,19799,35999,refurb
Xiaomi,Xiaomi Redmi Note 15 SE 5G,2-Apr-26,0.7,128,Good,20199,35999,refurb
Xiaomi,Xiaomi Redmi Note 17 5G,6-Aug-26,0.3,128,Excellent,24799,43099,refurb
Xiaomi,Xiaomi Redmi Note 17 5G,6-Aug-26,0.3,128,Fair,23799,43099,refurb
Xiaomi,Xiaomi Redmi Note 17 5G,6-Aug-26,0.3,128,Good,22799,43099,refurb
Xiaomi,Xiaomi Redmi Note 17 Pro 5G,15-Sep-26,0.2,128,Excellent,30699,45749,refurb
Xiaomi,Xiaomi Redmi Note 17 Pro 5G,15-Sep-26,0.2,256,Excellent,34899,53099,refurb
Xiaomi,Xiaomi Redmi Note 17 Pro 5G,15-Sep-26,0.2,128,Fair,27299,45749,refurb
Xiaomi,Xiaomi Redmi Note 17 Pro 5G,15-Sep-26,0.2,128,Good,28999,45749,refurb
Xiaomi,Xiaomi Redmi Note 17 Pro 5G,15-Sep-26,0.2,256,Good,31199,53099,refurb
Xiaomi,Xiaomi Redmi Note 2,5-Aug-20,6.3,16,Excellent,5299,5199,refurb
Xiaomi,Xiaomi Redmi Note 2,5-Aug-20,6.3,16,Fair,5099,5199,refurb
Xiaomi,Xiaomi Redmi Note 2,5-Aug-20,6.3,16,Good,5199,5199,refurb
Xiaomi,Xiaomi Redmi Note 7,5-Jan-19,7.9,32,Excellent,8499,9800,refurb
Xiaomi,Xiaomi Redmi Note 7,5-Jan-19,7.9,64,Excellent,9149,12499,refurb
Xiaomi,Xiaomi Redmi Note 7,5-Jan-19,7.9,128,Excellent,9899,18799,refurb
Xiaomi,Xiaomi Redmi Note 7,5-Jan-19,7.9,32,Fair,7999,9800,refurb
Xiaomi,Xiaomi Redmi Note 7,5-Jan-19,7.9,64,Fair,8549,12499,refurb
Xiaomi,Xiaomi Redmi Note 7,5-Jan-19,7.9,128,Fair,9299,18799,refurb
Xiaomi,Xiaomi Redmi Note 7,5-Jan-19,7.9,32,Good,8199,9800,refurb
Xiaomi,Xiaomi Redmi Note 7,5-Jan-19,7.9,64,Good,8849,12499,refurb
Xiaomi,Xiaomi Redmi Note 7 Pro,13-Mar-19,7.7,64,Excellent,9449,11399,refurb
Xiaomi,Xiaomi Redmi Note 7 Pro,13-Mar-19,7.7,128,Excellent,10599,12300,refurb
Xiaomi,Xiaomi Redmi Note 7 Pro,13-Mar-19,7.7,64,Fair,9199,11399,refurb
Xiaomi,Xiaomi Redmi Note 7 Pro,13-Mar-19,7.7,128,Fair,9799,12300,refurb
Xiaomi,Xiaomi Redmi Note 7 Pro,13-Mar-19,7.7,64,Good,9149,11399,refurb
Xiaomi,Xiaomi Redmi Note 7 Pro,13-Mar-19,7.7,128,Good,10099,12300,refurb
Xiaomi,Xiaomi Redmi Note 7S,5-May-19,7.6,32,Excellent,8599,9600,refurb
Xiaomi,Xiaomi Redmi Note 7S,5-May-19,7.6,64,Excellent,9399,10800,refurb
Xiaomi,Xiaomi Redmi Note 7S,5-May-19,7.6,32,Fair,8099,9600,refurb
Xiaomi,Xiaomi Redmi Note 7S,5-May-19,7.6,64,Fair,8799,10800,refurb
Xiaomi,Xiaomi Redmi Note 7S,5-May-19,7.6,32,Good,8299,9600,refurb
Xiaomi,Xiaomi Redmi Note 7S,5-May-19,7.6,64,Good,9099,10800,refurb
Xiaomi,Xiaomi Redmi Note 8,5-Aug-19,7.3,32,Excellent,7799,11300,refurb
Xiaomi,Xiaomi Redmi Note 8,5-Aug-19,7.3,64,Excellent,8299,10999,refurb
Xiaomi,Xiaomi Redmi Note 8,5-Aug-19,7.3,128,Excellent,8899,12499,refurb
Xiaomi,Xiaomi Redmi Note 8,5-Aug-19,7.3,32,Fair,7399,11300,refurb
Xiaomi,Xiaomi Redmi Note 8,5-Aug-19,7.3,64,Fair,7899,10999,refurb
Xiaomi,Xiaomi Redmi Note 8,5-Aug-19,7.3,128,Fair,8299,12499,refurb
Xiaomi,Xiaomi Redmi Note 8,5-Aug-19,7.3,32,Good,7599,11300,refurb
Xiaomi,Xiaomi Redmi Note 8,5-Aug-19,7.3,64,Good,8099,10999,refurb
Xiaomi,Xiaomi Redmi Note 8,5-Aug-19,7.3,128,Good,8599,12499,refurb
Xiaomi,Xiaomi Redmi Note 8 Pro,5-Aug-19,7.3,64,Excellent,9799,14299,refurb
Xiaomi,Xiaomi Redmi Note 8 Pro,5-Aug-19,7.3,128,Excellent,11299,15600,refurb
Xiaomi,Xiaomi Redmi Note 8 Pro,5-Aug-19,7.3,256,Excellent,13199,19199,refurb
Xiaomi,Xiaomi Redmi Note 8 Pro,5-Aug-19,7.3,64,Fair,9199,14299,refurb
Xiaomi,Xiaomi Redmi Note 8 Pro,5-Aug-19,7.3,128,Fair,11199,15600,refurb
Xiaomi,Xiaomi Redmi Note 8 Pro,5-Aug-19,7.3,256,Fair,12399,19199,refurb
Xiaomi,Xiaomi Redmi Note 8 Pro,5-Aug-19,7.3,64,Good,9499,14299,refurb
Xiaomi,Xiaomi Redmi Note 8 Pro,5-Aug-19,7.3,128,Good,10849,15600,refurb
Xiaomi,Xiaomi Redmi Note 8 Pro,5-Aug-19,7.3,256,Good,12799,19199,refurb
Xiaomi,Xiaomi Redmi Note 9,30-Apr-20,6.6,64,Excellent,8049,12990,refurb
Xiaomi,Xiaomi Redmi Note 9,30-Apr-20,6.6,128,Excellent,9199,15200,refurb
Xiaomi,Xiaomi Redmi Note 9,30-Apr-20,6.6,64,Fair,7699,12990,refurb
Xiaomi,Xiaomi Redmi Note 9,30-Apr-20,6.6,128,Fair,8599,15200,refurb
Xiaomi,Xiaomi Redmi Note 9,30-Apr-20,6.6,64,Good,7999,12990,refurb
Xiaomi,Xiaomi Redmi Note 9,30-Apr-20,6.6,128,Good,8899,15200,refurb
Xiaomi,Xiaomi Redmi Note 9 Pro,17-Mar-20,6.7,64,Excellent,8699,13300,refurb
Xiaomi,Xiaomi Redmi Note 9 Pro,17-Mar-20,6.7,128,Excellent,9649,16199,refurb
Xiaomi,Xiaomi Redmi Note 9 Pro,17-Mar-20,6.7,64,Fair,8099,13300,refurb
Xiaomi,Xiaomi Redmi Note 9 Pro,17-Mar-20,6.7,128,Fair,9399,16199,refurb
Xiaomi,Xiaomi Redmi Note 9 Pro,17-Mar-20,6.7,64,Good,8399,13300,refurb
Xiaomi,Xiaomi Redmi Note 9 Pro,17-Mar-20,6.7,128,Good,9349,16199,refurb
Xiaomi,Xiaomi Redmi Note 9 Pro Max,12-Mar-20,6.7,64,Excellent,9099,14299,refurb
Xiaomi,Xiaomi Redmi Note 9 Pro Max,12-Mar-20,6.7,128,Excellent,10149,18199,refurb
Xiaomi,Xiaomi Redmi Note 9 Pro Max,12-Mar-20,6.7,64,Fair,8499,14299,refurb
Xiaomi,Xiaomi Redmi Note 9 Pro Max,12-Mar-20,6.7,128,Fair,9799,18199,refurb
Xiaomi,Xiaomi Redmi Note 9 Pro Max,12-Mar-20,6.7,64,Good,8799,14299,refurb
Xiaomi,Xiaomi Redmi Note 9 Pro Max,12-Mar-20,6.7,128,Good,9749,18199,refurb
Xiaomi,Xiaomi Redmi Turbo 5,16-Jun-26,0.5,256,Excellent,33899,53099,refurb
Xiaomi,Xiaomi Redmi Y3,5-Apr-19,7.7,32,Excellent,8599,9699,refurb
Xiaomi,Xiaomi Redmi Y3,5-Apr-19,7.7,64,Excellent,10199,11200,refurb
Xiaomi,Xiaomi Redmi Y3,5-Apr-19,7.7,32,Fair,8099,9699,refurb
Xiaomi,Xiaomi Redmi Y3,5-Apr-19,7.7,64,Fair,9599,11200,refurb
Xiaomi,Xiaomi Redmi Y3,5-Apr-19,7.7,32,Good,8299,9699,refurb
Xiaomi,Xiaomi Redmi Y3,5-Apr-19,7.7,64,Good,9899,11200,refurb
`;

if (typeof module !== "undefined") module.exports = { REAL_SALES_CSV };
