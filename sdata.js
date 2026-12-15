/* Space Data with Python (adult area, id "sdata"): 8 lessons, the Pixel detective lab, quiz. Adults only. */
(function(){
"use strict";
Object.assign(STR.en,{areaSdata:"Space Data with Python",areaDescSdata:"Download real satellite data and analyse it with Python, one small project at a time",
sdLabTitle:"Try it: Pixel detective",sdLabHint:"A tiny false-colour satellite scene: a river, farmland, a town and desert. Move the threshold and watch which pixels the computer calls vegetation, then read the histogram and the numbers.",
sdThresh:"NDVI threshold",sdVeg:"Vegetation",sdMean:"Mean NDVI of marked pixels",sdCells:"Pixels marked",sdReset:"Reset",
sdNote:"NDVI = (NIR - red) / (NIR + red), computed per pixel. Healthy leaves reflect near-infrared strongly and absorb red light, so they score high; water scores negative. Real scenes come from Sentinel-2 or Landsat, and lessons 4 and 8 show how to do exactly this on real files.",
sdLessonsTitle:"Lessons",subLabD:"Lab"});
Object.assign(STR.ar,{areaSdata:"بيانات الفضاء مع بايثون",areaDescSdata:"حمّل بيانات أقمار حقيقية وحلّلها ببايثون، مشروعًا صغيرًا في كل مرة",
sdLabTitle:"جرّب: محقق البكسلات",sdLabHint:"مشهد صغير بألوان زائفة من قمر صناعي: نهر وحقول وبلدة وصحراء. حرّك العتبة وراقب أي البكسلات يعدّها الحاسوب غطاءً نباتيًا، ثم اقرأ المدرج والأرقام.",
sdThresh:"عتبة NDVI",sdVeg:"الغطاء النباتي",sdMean:"متوسط NDVI للبكسلات المحددة",sdCells:"البكسلات المحددة",sdReset:"إعادة",
sdNote:"NDVI = (الأشعة تحت الحمراء القريبة - الأحمر) / (الأشعة تحت الحمراء القريبة + الأحمر)، ويُحسب لكل بكسل. الأوراق السليمة تعكس القريب من تحت الأحمر بقوة وتمتص الأحمر، فتسجّل قيمة عالية، بينما يسجّل الماء قيمة سالبة. تأتي المشاهد الحقيقية من Sentinel-2 أو Landsat ، ويوضح الدرسان 4 و8 كيف تفعل هذا نفسه على ملفات حقيقية.",
sdLessonsTitle:"الدروس",subLabD:"المعمل"});

const SDL=[
{en:{title:"Where space data lives",tag:"free archives, licences and formats",body:"Space agencies publish most of their data for free. NASA runs Earthdata for Earth science and open APIs for images and asteroids, ESA runs the Copernicus Data Space for the Sentinel satellites, the USGS runs EarthExplorer for Landsat, and CelesTrak publishes the orbit elements of tracked satellites. Each portal asks for a free account, and each dataset carries a licence, usually open, that says how you may reuse it. Data arrives in a handful of formats: CSV and JSON for tables, GeoTIFF for imagery tied to a map grid, FITS for astronomy, and netCDF or HDF for climate and weather cubes. Knowing which portal holds what, and which format you will get, is half the job. If Python itself is new to you, the AI in Python lessons introduce running code, NumPy and pandas.",cap:"Every analysis starts with two questions: which portal, and which format?"},
 ar:{title:"أين تعيش بيانات الفضاء",tag:"أرشيفات مجانية ورخص وصيغ",body:"تنشر وكالات الفضاء معظم بياناتها مجانًا. لدى ناسا أرشيف Earthdata لعلوم الأرض وواجهات برمجية مفتوحة للصور والكويكبات، ولدى وكالة الفضاء الأوروبية منصة Copernicus Data Space لأقمار Sentinel ، ولدى هيئة المسح الجيولوجي الأمريكية منصة EarthExplorer لبيانات Landsat ، وينشر CelesTrak عناصر مدارات الأقمار المتتبَّعة. وتطلب كل بوابة حسابًا مجانيًا، وتحمل كل مجموعة بيانات رخصة، مفتوحة غالبًا، توضح كيف يجوز لك إعادة استخدامها. وتصل البيانات في حفنة من الصيغ: CSV و JSON للجداول، و GeoTIFF للصور المرتبطة بشبكة خريطة، و FITS لعلم الفلك، و netCDF أو HDF لمكعبات المناخ والطقس. ومعرفة أي بوابة تحوي ماذا، وأي صيغة ستحصل عليها، نصف العمل. وإذا كانت بايثون نفسها جديدة عليك، فدروس الذكاء الاصطناعي ببايثون تقدّم تشغيل الشيفرة و NumPy و pandas.",cap:"كل تحليل يبدأ بسؤالين: أي بوابة؟ وأي صيغة؟"},
 code:`portals = {
    "NASA Earthdata": "earthdata.nasa.gov",
    "Copernicus Data Space": "dataspace.copernicus.eu",
    "USGS EarthExplorer": "earthexplorer.usgs.gov",
    "CelesTrak": "celestrak.org",
}
for name, url in portals.items():
    print(name, "->", url)`},
{en:{title:"Tables and time series with pandas",tag:"telemetry and light curves",body:"A table of measurements over time is the most common space dataset: satellite telemetry, magnetometer readings, the brightness of a star. pandas loads a CSV into a DataFrame, and if you make the time column the index, the table becomes a time series. Then the useful moves are resample, which changes the time step (a hundred readings a second become one mean per hour), and rolling, which smooths noise with a moving window. describe gives a quick health check of every column. Cleaning basics such as missing values and wrong types are covered in the AI in Python section; here the focus is time. A classic project is an exoplanet light curve: the star's brightness dips slightly, by a percent or two, when a planet crosses in front of it.",cap:"Make time the index first; every later step gets easier."},
 ar:{title:"الجداول والسلاسل الزمنية مع pandas",tag:"القياس عن بعد ومنحنيات الضوء",body:"جدول القياسات عبر الزمن هو أكثر بيانات الفضاء شيوعًا: قياسات القمر الصناعي، وقراءات مقياس المغناطيسية، وسطوع نجم. يحمّل pandas ملف CSV في جدول DataFrame ، وإذا جعلت عمود الزمن هو الفهرس صار الجدول سلسلة زمنية. وحينها أهم حركتان هما resample التي تغيّر الخطوة الزمنية (مئة قراءة في الثانية تصبح متوسطًا واحدًا كل ساعة)، و rolling التي تنعّم الضوضاء بنافذة متحركة. وتعطي describe فحصًا سريعًا لكل عمود. أما أساسيات التنظيف كالقيم المفقودة والأنواع الخاطئة فهي في قسم الذكاء الاصطناعي ببايثون، وتركيزنا هنا على الزمن. ومشروع كلاسيكي هو منحنى ضوء كوكب خارجي: ينخفض سطوع النجم قليلًا، بنسبة واحد أو اثنين بالمئة، حين يمر الكوكب أمامه.",cap:"اجعل الزمن هو الفهرس أولًا، فيسهل كل ما بعده."},
 code:`import pandas as pd

# Sample file (synthetic teaching data): https://abdelrahmanbassemali.github.io/Nujoom/data/iss_telemetry.csv
# Download it next to your script, or point read_csv at that URL.
df = pd.read_csv("iss_telemetry.csv", parse_dates=["time"])
df = df.set_index("time").sort_index()

hourly = df["battery_v"].resample("1h").mean()
smooth = df["battery_v"].rolling(60).mean()

print(df.describe())
hourly.plot(title="ISS battery voltage, hourly mean")`}
,{en:{title:"Images are arrays",tag:"pixels, histograms and contrast",body:"To Python, a satellite image band is just a two-dimensional NumPy array: one number per pixel, rows by columns. That means every array trick you know works on images. shape and dtype tell you the size and the value type, slicing cuts out a region, and a histogram shows how the brightness values are spread. Raw imagery is often dark because a few very bright pixels stretch the scale, so a contrast stretch helps: take the 2nd and 98th percentiles and rescale everything between them to the range zero to one. The NumPy basics are in the AI in Python section; this lesson is about applying them to pixels. Once you can see one band clearly, stacking three bands into a colour image is the same idea three times.",cap:"Look at the histogram before you look at the picture."},
 ar:{title:"الصور مصفوفات",tag:"البكسلات والمدرجات والتباين",body:"بالنسبة إلى بايثون، نطاق صورة قمر صناعي هو مجرد مصفوفة NumPy ثنائية الأبعاد: رقم واحد لكل بكسل، صفوفًا وأعمدة. وهذا يعني أن كل حيلة تعرفها عن المصفوفات تعمل على الصور. يخبرك shape و dtype بالحجم ونوع القيمة، والتقطيع يقتطع منطقة، والمدرج يوضح كيف تتوزع قيم السطوع. وغالبًا تكون الصور الخام داكنة لأن بضعة بكسلات ساطعة جدًا تمدّد المقياس، لذا يساعد تمديد التباين: خذ المئويين الثاني والثامن والتسعين وأعد قياس ما بينهما إلى المدى من صفر إلى واحد. وأساسيات NumPy في قسم الذكاء الاصطناعي ببايثون، وهذا الدرس عن تطبيقها على البكسلات. وحين تستطيع رؤية نطاق واحد بوضوح، فتراكيب ثلاثة نطاقات في صورة ملونة هي الفكرة نفسها ثلاث مرات.",cap:"انظر إلى المدرج قبل أن تنظر إلى الصورة."},
 code:`import numpy as np
import matplotlib.pyplot as plt

# Sample array (synthetic): https://abdelrahmanbassemali.github.io/Nujoom/data/sentinel2_red.npy
img = np.load("sentinel2_red.npy")   # one band: a 2-D array
print(img.shape, img.dtype)          # rows, cols and value type

plt.hist(img.ravel(), bins=100)      # how bright are the pixels?
lo, hi = np.percentile(img, [2, 98]) # cut the extreme 2% each side
plt.imshow(np.clip((img - lo) / (hi - lo), 0, 1), cmap="gray")`},
{en:{title:"Maps in Python: GeoTIFF and rasterio",tag:"pixels that know where they are",body:"A GeoTIFF is an image whose pixels know where on Earth they sit. Alongside the numbers it stores a coordinate reference system, which says what map grid the file uses, and a transform, which converts a pixel's row and column into map coordinates. rasterio reads both. Open a file and you can ask for its crs, its size and its bounds, then read only the window you need instead of loading a whole country into memory. The Remote Sensing lessons explain what the bands and resolutions mean; this lesson is the plumbing. The one trap is mixing grids: two files can both be GeoTIFF yet use different projections, and combining them without reprojecting shifts everything. reproject in rasterio.warp fixes that.",cap:"A raster without its transform is just a picture; with it, it is a map."},
 ar:{title:"الخرائط في بايثون: GeoTIFF و rasterio",tag:"بكسلات تعرف مكانها",body:"ملف GeoTIFF هو صورة تعرف بكسلاتها أين تقع على الأرض. فإلى جانب الأرقام يخزّن نظام إحداثيات مرجعي يوضح أي شبكة خريطة يستخدم الملف، ومصفوفة تحويل تحوّل صف البكسل وعموده إلى إحداثيات خريطة. ويقرأ rasterio كليهما. افتح الملف ويمكنك أن تسأل عن crs وحجمه وحدوده، ثم تقرأ النافذة التي تحتاجها فقط بدل تحميل بلد كامل في الذاكرة. وتشرح دروس الاستشعار عن بعد ماذا تعني النطاقات والدقات، أما هذا الدرس فهو الأنابيب. والفخ الوحيد هو خلط الشبكات: قد يكون ملفان كلاهما GeoTIFF لكنهما يستخدمان إسقاطين مختلفين، ودمجهما دون إعادة إسقاط يزيح كل شيء. وتصلح reproject في rasterio.warp ذلك.",cap:"الصورة النقطية بلا تحويلها مجرد صورة، ومعه تصبح خريطة."},
 code:`import rasterio
from rasterio.windows import from_bounds

# Install first: pip install rasterio
# Example file: any single-band GeoTIFF from Copernicus Data Space or USGS EarthExplorer
with rasterio.open("S2_dubai_red.tif") as ds:
    print(ds.crs, ds.width, ds.height)   # map grid and size
    win = from_bounds(55.1, 24.9, 55.5, 25.3, ds.transform)
    crop = ds.read(1, window=win)        # read only the city`},
{en:{title:"FITS and netCDF: astronomy and climate formats",tag:"two formats you will meet everywhere",body:"Astronomy and climate science each settled on their own container. FITS, older than the web, holds telescope images plus headers full of metadata: which filter, what exposure, where the telescope pointed. astropy opens it, lists what is inside and hands you the image as a NumPy array. Climate and weather data come as netCDF or HDF, which are cubes: a variable like sea-surface temperature measured over time, latitude and longitude. xarray keeps the labels attached, so instead of remembering that axis two is longitude you write sel with a place's coordinates and it picks the nearest grid point. Both libraries are one pip install away, and both formats turn up in nearly every space-agency archive.",cap:"Read the header or the dimensions first; the cube makes sense after that."},
 ar:{title:"FITS و netCDF: صيغ الفلك والمناخ",tag:"صيغتان ستقابلهما في كل مكان",body:"استقر علم الفلك وعلم المناخ كلٌّ على حاوية خاصة به. فصيغة FITS ، الأقدم من الويب، تحمل صور التلسكوبات مع ترويسات مليئة بالبيانات الوصفية: أي مرشح، وأي زمن تعريض، وأين وجّه التلسكوب. ويفتحها astropy ويسرد محتواها ويعطيك الصورة مصفوفة NumPy. أما بيانات المناخ والطقس فتأتي بصيغة netCDF أو HDF وهي مكعبات: متغير مثل حرارة سطح البحر مقيسًا عبر الزمن وخط العرض وخط الطول. ويُبقي xarray التسميات مرفقة، فبدل أن تتذكر أن المحور الثاني هو خط الطول تكتب sel بإحداثيات المكان فيختار أقرب نقطة شبكة. وكلتا المكتبتين على بُعد أمر pip واحد، وكلتا الصيغتين تظهر في أرشيف كل وكالة فضاء تقريبًا.",cap:"اقرأ الترويسة أو الأبعاد أولًا، وبعدها يصبح المكعب مفهومًا."},
 code:`from astropy.io import fits
import xarray as xr

# Install first: pip install astropy xarray netCDF4
# Example file names: download any FITS image from MAST (archive.stsci.edu)
# and any NetCDF file from NOAA or Copernicus Climate (cds.climate.copernicus.eu)
hdul = fits.open("jwst_image.fits")
hdul.info()                  # what is inside
img = hdul[1].data           # the science array
hdul.close()

ds = xr.open_dataset("sst_2026.nc")   # example name: any NetCDF file
print(ds["sst"].dims)        # time, lat, lon
dubai = ds["sst"].sel(lat=25.2, lon=55.3, method="nearest")`}
,{en:{title:"APIs and catalog search",tag:"ask the archive for exactly what you need",body:"Downloading by clicking does not scale, so archives expose APIs: URLs your code can ask questions with. NASA's open APIs start with a free key, and even the demo key answers simple calls such as the astronomy picture of the day or this week's near-Earth asteroids, returned as JSON. Searching satellite scenes uses a shared standard called STAC: you post a query with a bounding box, a date range and a rule such as cloud cover below ten percent, and the catalog returns matching scenes with download links. The requests library handles all of it in a few lines. The habit that matters is reading the returned metadata before downloading: check the date, the cloud cover and the footprint, and you will not fill your disk with the wrong scenes.",cap:"Let the catalog filter first; download only what survives."},
 ar:{title:"واجهات البرمجة والبحث في الفهارس",tag:"اسأل الأرشيف عمّا تحتاجه بالضبط",body:"التحميل بالنقر لا يتوسع، لذا توفّر الأرشيفات واجهات برمجية: عناوين تسألها شيفرتك أسئلة. تبدأ واجهات ناسا المفتوحة بمفتاح مجاني، وحتى المفتاح التجريبي يجيب عن طلبات بسيطة مثل صورة اليوم الفلكية أو كويكبات الأسبوع القريبة من الأرض، ويرد بصيغة JSON. أما البحث عن مشاهد الأقمار فيستخدم معيارًا مشتركًا اسمه STAC: ترسل استعلامًا بمستطيل إحداثيات ومدى زمني وقاعدة مثل أن يكون الغطاء السحابي أقل من عشرة بالمئة، فيعيد الفهرس المشاهد المطابقة بروابط تحميلها. وتتولى مكتبة requests كل ذلك في أسطر قليلة. والعادة المهمة هي قراءة البيانات الوصفية قبل التحميل: تحقق من التاريخ والغطاء السحابي والبصمة، فلا تملأ قرصك بمشاهد خاطئة.",cap:"دع الفهرس يصفّي أولًا، ولا تحمّل إلا ما يبقى."},
 code:`import requests

# DEMO_KEY works but is rate-limited. Get your own free key at https://api.nasa.gov
r = requests.get("https://api.nasa.gov/planetary/apod",
                 params={"api_key": "DEMO_KEY"})
pic = r.json()
print(pic["title"], pic["url"])

# STAC: search Sentinel-2 scenes over Dubai with little cloud
body = {"collections": ["sentinel-2-l2a"],
        "bbox": [55.1, 24.9, 55.5, 25.3],
        "query": {"eo:cloud_cover": {"lt": 10}}}
hits = requests.post(
    "https://earth-search.aws.element84.com/v1/search",
    json=body).json()
print(len(hits["features"]), "scenes found")`},
{en:{title:"Tracking satellites: TLEs and pass prediction",tag:"two lines of text, one moving dot",body:"Every tracked satellite has a two-line element set, a TLE: two short lines of numbers that describe its orbit at a moment in time. CelesTrak publishes fresh sets daily. A model called SGP4 turns a TLE into a position at any time you ask, and the skyfield library wraps it in a few lines of Python. Give skyfield your own location and it can list the next visible passes: when the satellite rises above your horizon, how high it climbs and when it sets. TLEs go stale because drag slowly changes every low orbit, so a set older than a couple of weeks gives noticeably wrong times. This is the practical side of the orbit maths in Space Math and Physics: instead of deriving the path, you download it.",cap:"A fresh TLE is the difference between looking up at the right minute and missing the pass."},
 ar:{title:"تتبّع الأقمار: عناصر TLE والتنبؤ بالعبور",tag:"سطران من النص ونقطة متحركة",body:"لكل قمر صناعي متتبَّع مجموعة عناصر من سطرين، TLE: سطران قصيران من الأرقام يصفان مداره في لحظة زمنية. وينشر CelesTrak مجموعات جديدة يوميًا. ويحوّل نموذج اسمه SGP4 عناصر TLE إلى موضع في أي زمن تطلبه، وتغلّفه مكتبة skyfield في أسطر قليلة من بايثون. أعطِ skyfield موقعك أنت فيسرد العبورات المرئية التالية: متى يرتفع القمر فوق أفقك، وكم يعلو، ومتى يغيب. وتهرم عناصر TLE لأن السحب يغيّر كل مدار منخفض ببطء، فمجموعة أقدم من أسبوعين تعطي أوقاتًا خاطئة بوضوح. هذا هو الجانب العملي لرياضيات المدارات في قسم رياضيات وفيزياء الفضاء: فبدل أن تشتق المسار، تحمّله.",cap:"عناصر TLE الحديثة هي الفرق بين أن تنظر في الدقيقة الصحيحة وأن يفوتك العبور."},
 code:`from skyfield.api import load, wgs84

ts = load.timescale()
# Install first: pip install skyfield
# Real TLEs: https://abdelrahmanbassemali.github.io/Nujoom/data/stations.txt  (fresh copy: celestrak.org, TLEs go stale in days)
sat = load.tle_file("stations.txt")[0]     # ISS, from CelesTrak
dubai = wgs84.latlon(25.2048, 55.2708)

t, events = sat.find_events(dubai, ts.now(), ts.now() + 1)   # +1 = one day (skyfield adds days)
for ti, ev in zip(t, events):
    if ev == 0:  # 0 = rises above the horizon
        print("ISS rises:", ti.utc_iso())`},
{en:{title:"Project: change detection over the UAE",tag:"two dates, one difference map",body:"Everything in this section comes together in one small project: measuring how a place changed. Pick two Sentinel-2 scenes of the same area, one older and one recent, with low cloud. For each, load the red and near-infrared bands and compute NDVI per pixel, as the Pixel detective lab does above. Subtract the old NDVI from the new one and you get a change map: positive values where vegetation grew or greened, negative where it was lost, near zero where nothing happened. New districts, farms and coastal works all show up clearly over the UAE. The careful steps are the same as any real analysis: match the grids before subtracting, mask clouds and water, and plot both dates side by side before trusting the difference. That is a complete, honest satellite-data project, small enough for an afternoon.",cap:"Same grid, clouds masked, both dates plotted: then trust the difference."},
 ar:{title:"مشروع: كشف التغيّر فوق الإمارات",tag:"تاريخان وخريطة فرق واحدة",body:"يجتمع كل ما في هذا القسم في مشروع صغير واحد: قياس كيف تغيّر مكان. اختر مشهدين من Sentinel-2 للمنطقة نفسها، أحدهما أقدم والآخر حديث، بغطاء سحابي قليل. ولكل مشهد حمّل النطاقين الأحمر والقريب من تحت الأحمر واحسب NDVI لكل بكسل، كما يفعل معمل محقق البكسلات أعلاه. اطرح NDVI القديم من الجديد فتحصل على خريطة تغيّر: قيم موجبة حيث نما الغطاء النباتي أو اخضرّ، وسالبة حيث فُقد، وقريبة من الصفر حيث لم يحدث شيء. وتظهر الأحياء الجديدة والمزارع والأعمال الساحلية بوضوح فوق الإمارات. والخطوات الدقيقة هي نفسها في أي تحليل حقيقي: طابق الشبكتين قبل الطرح، واحجب السحب والماء، وارسم التاريخين جنبًا إلى جنب قبل أن تثق بالفرق. هذا مشروع بيانات أقمار كامل وصادق، صغير بما يكفي لأمسية واحدة.",cap:"نفس الشبكة، والسحب محجوبة، والتاريخان مرسومان: عندها ثق بالفرق."},
 code:`import rasterio
import numpy as np

def ndvi(red_file, nir_file):
    with rasterio.open(red_file) as r, rasterio.open(nir_file) as n:
        red, nir = r.read(1).astype(float), n.read(1).astype(float)
    return (nir - red) / (nir + red)

before = ndvi("2019_red.tif", "2019_nir.tif")
after  = ndvi("2026_red.tif", "2026_nir.tif")
change = after - before          # green where the city greened`}
];
window.SDL=SDL;

const SDQ=[
{en:{q:"Landsat imagery is downloaded from…",o:["USGS EarthExplorer","CelesTrak","the NASA APOD API","a FITS file"],a:0},
 ar:{q:"تُحمَّل صور Landsat من…",o:["منصة USGS EarthExplorer","موقع CelesTrak","واجهة NASA APOD","ملف FITS"],a:0}},
{en:{q:"A GeoTIFF differs from a normal image because it also stores…",o:["its map grid and projection","sound","animations","passwords"],a:0},
 ar:{q:"يختلف GeoTIFF عن الصورة العادية لأنه يخزّن أيضًا…",o:["شبكة الخريطة والإسقاط","الصوت","الرسوم المتحركة","كلمات المرور"],a:0}},
{en:{q:"In pandas, resampling a time series means…",o:["changing the time step, for example minutes to hourly means","deleting rows","translating text","renaming columns"],a:0},
 ar:{q:"في pandas ، إعادة أخذ العينات resample لسلسلة زمنية تعني…",o:["تغيير الخطوة الزمنية، مثلًا من دقائق إلى متوسطات ساعية","حذف الصفوف","ترجمة النص","إعادة تسمية الأعمدة"],a:0}},
{en:{q:"One band of a satellite image, in Python, is…",o:["a 2-D array of numbers","a video","a web page","a sound file"],a:0},
 ar:{q:"نطاق واحد من صورة قمر صناعي، في بايثون، هو…",o:["مصفوفة ثنائية الأبعاد من الأرقام","فيديو","صفحة ويب","ملف صوتي"],a:0}},
{en:{q:"FITS is the standard file format of…",o:["astronomy","music","fonts","spreadsheets"],a:0},
 ar:{q:"FITS هي الصيغة القياسية في…",o:["علم الفلك","الموسيقى","الخطوط","جداول البيانات"],a:0}},
{en:{q:"An API key such as DEMO_KEY is used to…",o:["identify your requests and apply rate limits","encrypt images","speed up downloads","name your files"],a:0},
 ar:{q:"يُستخدم مفتاح الواجهة مثل DEMO_KEY من أجل…",o:["تعريف طلباتك وتطبيق حدود المعدل","تشفير الصور","تسريع التحميلات","تسمية ملفاتك"],a:0}},
{en:{q:"A TLE (two-line element set) describes…",o:["a satellite's orbit","a star's colour","a map projection","a file licence"],a:0},
 ar:{q:"تصف مجموعة العناصر من سطرين TLE…",o:["مدار قمر صناعي","لون نجم","إسقاط خريطة","رخصة ملف"],a:0}},
{en:{q:"SGP4 is…",o:["the model that predicts a satellite's position from its TLE","an image format","a Python table library","a telescope"],a:0},
 ar:{q:"SGP4 هو…",o:["النموذج الذي يتنبأ بموضع القمر من عناصر TLE","صيغة صور","مكتبة بايثون للجداول","تلسكوب"],a:0}},
{en:{q:"NDVI combines which two bands?",o:["near-infrared and red","red and green","blue and green","thermal and radar"],a:0},
 ar:{q:"أي نطاقين يجمع مؤشر NDVI ؟",o:["القريب من تحت الأحمر والأحمر","الأحمر والأخضر","الأزرق والأخضر","الحراري والرادار"],a:0}},
{en:{q:"In two-date change detection, a positive NDVI difference means…",o:["more or healthier vegetation at the later date","more water","more clouds","nothing changed"],a:0},
 ar:{q:"في كشف التغيّر بتاريخين، الفرق الموجب في NDVI يعني…",o:["غطاء نباتيًا أكثر أو أكثر صحة في التاريخ الأحدث","ماء أكثر","سحبًا أكثر","لم يتغير شيء"],a:0}}
];
if(typeof QUIZ!=="undefined")QUIZ.sdata=SDQ;

const SRC={
"Where space data lives":[["NASA Earthdata","https://www.earthdata.nasa.gov/"],["Copernicus Data Space Ecosystem","https://dataspace.copernicus.eu/"],["USGS EarthExplorer","https://earthexplorer.usgs.gov/"]],
"Tables and time series with pandas":[["pandas: 10 minutes to pandas","https://pandas.pydata.org/docs/user_guide/10min.html"],["pandas: time series and date functionality","https://pandas.pydata.org/docs/user_guide/timeseries.html"]],
"Images are arrays":[["NumPy: the absolute beginner's guide","https://numpy.org/doc/stable/user/absolute_beginners.html"],["Matplotlib tutorials","https://matplotlib.org/stable/tutorials/"]],
"Maps in Python: GeoTIFF and rasterio":[["rasterio documentation","https://rasterio.readthedocs.io/en/stable/"],["USGS: Landsat 8","https://www.usgs.gov/landsat-missions/landsat-8"]],
"FITS and netCDF: astronomy and climate formats":[["Astropy","https://www.astropy.org/"],["xarray documentation","https://docs.xarray.dev/en/stable/"]],
"APIs and catalog search":[["NASA open APIs","https://api.nasa.gov/"],["STAC: SpatioTemporal Asset Catalogs","https://stacspec.org/en"]],
"Tracking satellites: TLEs and pass prediction":[["CelesTrak","https://celestrak.org/"],["Skyfield","https://rhodesmill.org/skyfield/"]],
"Project: change detection over the UAE":[["USGS: Landsat Normalized Difference Vegetation Index","https://www.usgs.gov/landsat-missions/landsat-normalized-difference-vegetation-index"],["Copernicus Data Space Ecosystem","https://dataspace.copernicus.eu/"]]
};
if(typeof LESSON_SOURCES!=="undefined")Object.assign(LESSON_SOURCES,SRC);

/* ---------- Pixel detective lab ---------- */
const GW=48,GH=30,TH0=0.4;
const S={th:TH0};
function nz(i,j){return (((i*37+j*53+7)%100)/100-0.5)*0.06}
function cellType(i,j){
  const ry=GH*0.55+Math.sin(i*0.22)*3.2;
  if(Math.abs(j-ry)<1.6+((i*13)%3)*0.3)return "water";
  if(i>4&&i<20&&j>5&&j<15)return "veg";
  if(i>24&&i<42&&j>16&&j<26)return "veg";
  if(i>30&&i<38&&j>4&&j<10)return "urban";
  return "desert";
}
const BANDS={water:[0.05,0.03],veg:[0.08,0.50],urban:[0.18,0.20],desert:[0.30,0.28]};
const GRID=[];
for(let j=0;j<GH;j++)for(let i=0;i<GW;i++){
  const b=BANDS[cellType(i,j)],red=b[0]+nz(i,j),nir=Math.max(0.01,b[1]+nz(j,i));
  GRID.push({red,nir,nd:(nir-red)/(nir+red)});
}
function drawSd(){
  const cv=document.getElementById("sdCv");if(!cv)return;
  const W=640,H=400,g=fitCanvas(cv,W,H);
  const cw=W/GW,sh=330,hh=H-sh-6,chh=sh/GH;
  g.fillStyle="#050a1e";g.fillRect(0,0,W,H);
  let marked=0,sum=0;
  for(let j=0;j<GH;j++)for(let i=0;i<GW;i++){
    const c=GRID[j*GW+i],x=i*cw,y=j*chh;
    const r=Math.min(255,c.nir*500),gg=Math.min(255,c.red*380),b=Math.min(255,c.red*330);
    g.fillStyle="rgb("+(r|0)+","+(gg|0)+","+(b|0)+")";
    g.fillRect(x,y,cw+0.5,chh+0.5);
    if(c.nd>=S.th){marked++;sum+=c.nd;
      g.fillStyle="rgba(92,242,160,.45)";g.fillRect(x,y,cw+0.5,chh+0.5);
      g.strokeStyle="rgba(92,242,160,.9)";g.lineWidth=1;g.strokeRect(x+0.5,y+0.5,cw-1,chh-1);}
  }
  /* histogram of NDVI, -0.4..1.0 */
  const B=28,bins=new Array(B).fill(0),lo=-0.4,span=1.4;
  for(const c of GRID){let k=Math.floor((c.nd-lo)/span*B);if(k<0)k=0;if(k>=B)k=B-1;bins[k]++}
  const mx=Math.max(...bins),hy=sh+8,bw=W/B;
  for(let k=0;k<B;k++){
    const v=bins[k]/mx*(hh-14),mid=lo+span*(k+0.5)/B;
    g.fillStyle=mid>=S.th?"#5cf2a0":"#3a5a8a";
    g.fillRect(k*bw+1,hy+(hh-14)-v,bw-2,v);
  }
  const tx=(S.th-lo)/span*W;
  g.strokeStyle="#ffd479";g.lineWidth=2;g.beginPath();g.moveTo(tx,hy-2);g.lineTo(tx,hy+hh-12);g.stroke();
  const rd=document.getElementById("sdRead");
  const row=(a,b)=>`<div><i>${a}</i><b>${b}</b></div>`;
  const pct=(100*marked/GRID.length).toFixed(1);
  rd.innerHTML=row(t("sdCells"),marked+" / "+GRID.length)+row(t("sdVeg"),pct+" %")+row(t("sdMean"),marked?(sum/marked).toFixed(2):"-");
}
function renderSdata(){
  const root=document.getElementById("sdataRoot");if(!root)return;
  root.innerHTML=`
  <section class="panel" id="sdLab">
    <h2>${t("sdLabTitle")}</h2><p class="hint">${t("sdLabHint")}</p>
    <div class="sliders">
      <label><span><b>${t("sdThresh")}</b> <output id="sdTOut"></output></span><input type="range" id="sdT" min="-0.2" max="0.9" step="0.01" value="${S.th}"></label>
    </div>
    <canvas id="sdCv" style="width:100%;max-width:640px;aspect-ratio:8/5;display:block;margin:8px auto;border-radius:12px" role="img" aria-label="${t("sdLabTitle")}"></canvas>
    <div class="readouts" id="sdRead"></div>
    <div style="display:flex;gap:8px;justify-content:center;margin:8px 0"><button type="button" id="sdReset">${t("sdReset")}</button></div>
    <p class="note">${t("sdNote")}</p>
  </section>
  <section class="panel"><h2>${t("sdLessonsTitle")}</h2><div class="lessons" id="sdLessons"></div></section>
  <section class="panel quiz-panel" id="quiz-sdata"><h2 data-i18n="quizTitle"></h2><p class="hint" data-i18n="quizHint"></p><div class="quiz" data-area="sdata"></div></section>`;
  mountAcc(document.getElementById("sdLessons"),SDL,-1);
  const it=document.getElementById("sdT");
  const lab=()=>{document.getElementById("sdTOut").textContent=S.th.toFixed(2)};
  lab();drawSd();
  it.addEventListener("input",()=>{S.th=+it.value;lab();drawSd()});
  document.getElementById("sdReset").addEventListener("click",()=>{S.th=TH0;it.value=TH0;lab();drawSd()});
  root.querySelectorAll("[data-i18n]").forEach(el=>{const k=el.dataset.i18n;if(STR[LANG][k])el.textContent=STR[LANG][k]});
  if(typeof renderQuizzes==="function")renderQuizzes();
  if(typeof refreshDone==="function")refreshDone();
}
EXT_RENDER.push(renderSdata);
renderSdata();
})();
