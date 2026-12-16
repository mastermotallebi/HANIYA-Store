import type { CategoryId } from './categories';

import linenSetImg from '../assets/images/product_set_blush_linen_1797409793291.jpg';
import denimJacketImg from '../assets/images/product_denim_jacket_girl_1797409792213.jpg';
import satinDressImg from '../assets/images/product_satin_midi_dress_1797409793653.jpg';
import pleatedSkirtSetImg from '../assets/images/product_pleated_skirt_blouse_1797409793830.jpg';
import crossbodyBagImg from '../assets/images/product_leather_crossbody_bag_1797409794587.jpg';
import heroStyleImg from '../assets/images/hero_haniya_fashion_1797409793327.jpg';
import trenchCoatSvg from '../assets/images/product_trench_coat.svg';
import knitCardiganSvg from '../assets/images/product_knit_cardigan.svg';
import wideTrousersSvg from '../assets/images/product_wide_trousers.svg';
import silkShawlSvg from '../assets/images/product_silk_shawl.svg';
import poplinShirtSvg from '../assets/images/product_poplin_shirt.svg';

export interface ProductVariant {
  id: string;
  label: string;
  colorName: string;
  colorHex: string;
  optionGroupLabel: string;
  optionValue: string;
  price: number;
  originalPrice?: number;
  stock: number;
  image: string;
}

export interface ProductSpec {
  label: string;
  value: string;
}

export interface ProductFaq {
  question: string;
  answer: string;
}

export interface Product {
  id: string;
  title: string;
  englishModel: string;
  brandName: string;
  categoryId: Exclude<CategoryId, 'all'>;
  categoryLabel: string;
  image: string;
  gallery: string[];
  hasVariants: boolean;
  variants: ProductVariant[];
  shortDescription: string;
  fullDescription: string;
  specs: ProductSpec[];
  faqs: ProductFaq[];
  isSpecialOffer?: boolean;
  specialBadge?: string;
  bestSellerRank?: number;
}

export const PRODUCTS: Product[] = [
  {
    id: 'haniya-linen-set',
    title: 'ست دو تکه شومیز لنین رز و شلوار وایدلگ کرم',
    englishModel: 'Rose Linen Co-Ord Set',
    brandName: 'Haniya Studio',
    categoryId: 'sets',
    categoryLabel: 'ست‌های آماده استایل',
    image: linenSetImg,
    gallery: [linenSetImg, wideTrousersSvg],
    hasVariants: true,
    isSpecialOffer: true,
    specialBadge: 'پیشنهاد استایلیست',
    bestSellerRank: 1,
    shortDescription:
      'ست آماده و هماهنگ با شومیز آزاد لنین و شلوار وایدلگ کمر بلند؛ آماده پوشیدن برای قرارهای روزانه و کافه‌گردی.',
    fullDescription:
      'این ست دو تکه یکی از ترکیب‌های پیشنهادی هانیا استور برای روزهایی است که می‌خواهید بدون دغدغه ست کردن، استایلی تمیز و مدرن داشته باشید. شومیز لنین تنفس‌پذیر با رنگ رز خاکی و شلوار وایدلگ کرم به‌راحتی با کیف کراس‌بادی کرم یا صندل مینیمال تکمیل می‌شوند. (اطلاعات و قیمت‌های این محصول در پیش‌نمایش به‌صورت نمونه درج شده‌اند.)',
    variants: [
      {
        id: 'linen-rose-s',
        label: 'رز خاکی و کرم · سایز ۱ (۳۶ تا ۳۸)',
        colorName: 'رز خاکی و کرم',
        colorHex: '#c6838d',
        optionGroupLabel: 'سایز و تن‌خور',
        optionValue: 'سایز ۱ (مناسب ۳۶ تا ۳۸)',
        price: 2480000,
        originalPrice: 2850000,
        stock: 8,
        image: linenSetImg,
      },
      {
        id: 'linen-rose-m',
        label: 'رز خاکی و کرم · سایز ۲ (۴۰ تا ۴۲)',
        colorName: 'رز خاکی و کرم',
        colorHex: '#c6838d',
        optionGroupLabel: 'سایز و تن‌خور',
        optionValue: 'سایز ۲ (مناسب ۴۰ تا ۴۲)',
        price: 2480000,
        originalPrice: 2850000,
        stock: 5,
        image: linenSetImg,
      },
      {
        id: 'linen-cream-l',
        label: 'شیری و نباتی · سایز ۳ (۴۴ تا ۴۶)',
        colorName: 'شیری و نباتی',
        colorHex: '#e7dccb',
        optionGroupLabel: 'سایز و تن‌خور',
        optionValue: 'سایز ۳ (مناسب ۴۴ تا ۴۶)',
        price: 2580000,
        stock: 0,
        image: linenSetImg,
      },
    ],
    specs: [
      { label: 'جنس پارچه', value: 'ترکیب لنین طبیعی و نخ ویسکوز (سبک و خنک)' },
      { label: 'تن‌خور (Fit)', value: 'شومیز آزاد (Relaxed) + شلوار راسته وایدلگ' },
      { label: 'قد شومیز / شلوار', value: 'شومیز ۶۸ سانتی‌متر · شلوار ۱۰۴ سانتی‌متر' },
      { label: 'پیشنهاد تکمیل استایل', value: 'کیف کراس‌بادی کرم و شال ابریشمی گل‌دار' },
      { label: 'نحوه نگهداری (نمونه)', value: 'شست‌وشوی ملایم با آب ۳۰ درجه و اتوکشی بخار' },
    ],
    faqs: [
      {
        question: 'آیا شومیز و شلوار این ست به‌صورت یکجا ارسال می‌شوند؟',
        answer: 'بله، در این پکیج نمونه هر دو تکه شومیز و شلوار هماهنگ‌شده با هم قرار دارند.',
      },
      {
        question: 'اگر سایزم بین ۳۸ و ۴۰ باشد کدام گزینه مناسب‌تر است؟',
        answer: 'به دلیل تن‌خور آزاد شومیز و کش پشت کمر شلوار در مدل نمونه، سایز ۱ برای استایل فیت‌تر و سایز ۲ برای تن‌خور راحت‌تر پیشنهاد می‌شود.',
      },
    ],
  },
  {
    id: 'haniya-satin-dress',
    title: 'پیراهن میدی ساتن چپ‌وراست مدل ویولت',
    englishModel: 'Violet Satin Wrap Midi',
    brandName: 'Haniya Evening',
    categoryId: 'dresses',
    categoryLabel: 'پیراهن و سارافون',
    image: satinDressImg,
    gallery: [satinDressImg],
    hasVariants: true,
    isSpecialOffer: true,
    specialBadge: 'ترند مهمانی',
    bestSellerRank: 2,
    shortDescription:
      'پیراهن میدی ساتن با یقه هفت ظریف، دراپه کمر و ریزش نرم برای مهمانی‌ها و دورهمی‌های عصرانه.',
    fullDescription:
      'پیراهن ویولت با برش چپ‌وراست و چین‌های مورب روی کمر، فرم بدن را متناسب و کشیده نشان می‌دهد. براقیت لطیف پارچه ساتن در رنگ شامپاینی‌رز باعث می‌شود تنها با یک گوشواره ظریف و کیف دستی کوچک استایل شما کامل شود. (اطلاعات و قیمت‌ها نمونه هستند.)',
    variants: [
      {
        id: 'satin-mauve-s',
        label: 'شامپاینی رز · سایز ۳۶ تا ۳۸',
        colorName: 'شامپاینی رز',
        colorHex: '#bfa1a1',
        optionGroupLabel: 'سایز و قد',
        optionValue: 'سایز S (۳۶–۳۸) · قد ۱۲۰ سانت',
        price: 3150000,
        originalPrice: 3650000,
        stock: 6,
        image: satinDressImg,
      },
      {
        id: 'satin-plum-m',
        label: 'آلبالویی تیره · سایز ۴۰ تا ۴۲',
        colorName: 'آلبالویی تیره',
        colorHex: '#6c2d4a',
        optionGroupLabel: 'سایز و قد',
        optionValue: 'سایز M (۴۰–۴۲) · قد ۱۲۲ سانت',
        price: 3250000,
        stock: 4,
        image: satinDressImg,
      },
    ],
    specs: [
      { label: 'جنس پارچه', value: 'ساتن ابریشم مصنوعی مات با آستر نخی سبک' },
      { label: 'فرم یقه و آستین', value: 'یقه هفت چپ‌وراست · آستین کوتاه افتاده' },
      { label: 'قد پیراهن', value: 'حدود ۱۲۰ تا ۱۲۲ سانتی‌متر (میدی)' },
      { label: 'پیشنهاد ست هانیا', value: 'کیف مینی کرم و کفش پاشنه‌کوتاه نود' },
    ],
    faqs: [
      {
        question: 'آیا پارچه این مدل بدن‌نما است؟',
        answer: 'خیر، در طراحی نمونه این مدل آستر سبک هم‌رنگ در قسمت دامن و بالاتنه در نظر گرفته شده است.',
      },
    ],
  },
  {
    id: 'haniya-blazer-suit',
    title: 'ست کت بلیزر کژوال و شلوار راسته رزگلد هانیا',
    englishModel: 'Haniya Tailored Blazer Set',
    brandName: 'Haniya Signature',
    categoryId: 'sets',
    categoryLabel: 'ست‌های آماده استایل',
    image: heroStyleImg,
    gallery: [heroStyleImg, wideTrousersSvg],
    hasVariants: true,
    isSpecialOffer: true,
    specialBadge: 'امضای هانیا',
    bestSellerRank: 3,
    shortDescription:
      'کت بلیزر خوش‌دوخت با شلوار پیلی‌دار هم‌رنگ؛ ترکیبی مدرن برای استایل نیمه‌رسمی، دانشگاه و قرار کاری.',
    fullDescription:
      'اگر به دنبال یک استایل شیک، قدرتمند و در عین حال دخترانه هستید، ست کت و شلوار رزگلد هانیا استور بدون نیاز به آزمون‌وخطا بهترین هماهنگی رنگ و برش را در اختیارتان می‌گذارد. می‌توانید آن را با تاپ ساتن کرم یا تیشرت سفید ساده استایل کنید. (اطلاعات نمایشی است.)',
    variants: [
      {
        id: 'blazer-rose-38',
        label: 'رزگلد خاکی · سایز ۳۸',
        colorName: 'رزگلد خاکی',
        colorHex: '#b37574',
        optionGroupLabel: 'سایز استاندارد',
        optionValue: 'سایز ۳۸ (مناسب ۴۸ تا ۵۶ کیلوگرم)',
        price: 3890000,
        originalPrice: 4450000,
        stock: 7,
        image: heroStyleImg,
      },
      {
        id: 'blazer-rose-40',
        label: 'رزگلد خاکی · سایز ۴۰',
        colorName: 'رزگلد خاکی',
        colorHex: '#b37574',
        optionGroupLabel: 'سایز استاندارد',
        optionValue: 'سایز ۴۰ (مناسب ۵۷ تا ۶۵ کیلوگرم)',
        price: 3890000,
        originalPrice: 4450000,
        stock: 5,
        image: heroStyleImg,
      },
      {
        id: 'blazer-mocha-42',
        label: 'موکا گرم · سایز ۴۲',
        colorName: 'موکا گرم',
        colorHex: '#7c5d58',
        optionGroupLabel: 'سایز استاندارد',
        optionValue: 'سایز ۴۲ (مناسب ۶۶ تا ۷۴ کیلوگرم)',
        price: 3980000,
        stock: 3,
        image: heroStyleImg,
      },
    ],
    specs: [
      { label: 'جنس پارچه', value: 'کرپ مازراتی اعلا با ایستایی تمیز و بدون چروک' },
      { label: 'جزئیات کت', value: 'یقه انگلیسی، اپل ظریف شانه، دو جیب فیلتاپ و آستر کامل' },
      { label: 'قد کت / شلوار', value: 'کت ۷۴ سانتی‌متر · شلوار ۱۰۵ سانتی‌متر' },
      { label: 'کاربری پیشنهادی', value: 'قرارهای کاری، مهمانی رسمی و استایل خیابانی شیک' },
    ],
    faqs: [
      {
        question: 'آیا تاپ زیر کت همراه این ست عرضه می‌شود؟',
        answer: 'این ست نمونه شامل کت بلیزر و شلوار هم‌رنگ است و شومیز یا تاپ زیر کت به‌صورت جداگانه قابل انتخاب است.',
      },
    ],
  },
  {
    id: 'haniya-pleated-set',
    title: 'ست شومیز آستین پفی کرم و دامن پلیسه یاسی تیره',
    englishModel: 'Poplin & Pleated Skirt Look',
    brandName: 'Haniya Studio',
    categoryId: 'sets',
    categoryLabel: 'ست‌های آماده استایل',
    image: pleatedSkirtSetImg,
    gallery: [pleatedSkirtSetImg, poplinShirtSvg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 4,
    shortDescription:
      'ترکیب رمانتیک و دخترانه شومیز نخی آستین پفی همراه با دامن پلیسه ریزش‌دار با کمر کشی راحت.',
    fullDescription:
      'برای علاقه‌مندان به استایل‌های لطیف و جوان‌پسند، ترکیب رنگ کرم و یاسی خاکی یکی از محبوب‌ترین پیشنهادهای استایلیست‌های هانیا استور است. هر دو آیتم قابلیت ست شدن جداگانه با سایر لباس‌های کمد شما را نیز دارند. (مشخصات نمونه)',
    variants: [
      {
        id: 'pleated-plum-1',
        label: 'یاسی خاکی و کرم · سایز ۱ (۳۶–۴۰)',
        colorName: 'یاسی خاکی و کرم',
        colorHex: '#7a586b',
        optionGroupLabel: 'سایز ست',
        optionValue: 'سایز ۱ (مناسب ۳۶ تا ۴۰)',
        price: 2190000,
        originalPrice: 2590000,
        stock: 11,
        image: pleatedSkirtSetImg,
      },
      {
        id: 'pleated-rose-2',
        label: 'صورتی چرک و کرم · سایز ۲ (۴۲–۴۴)',
        colorName: 'صورتی چرک و کرم',
        colorHex: '#b8768b',
        optionGroupLabel: 'سایز ست',
        optionValue: 'سایز ۲ (مناسب ۴۲ تا ۴۴)',
        price: 2190000,
        stock: 7,
        image: pleatedSkirtSetImg,
      },
    ],
    specs: [
      { label: 'جنس شومیز', value: 'نخ پاپلین سبک و تنفس‌پذیر با دکمه صدفی' },
      { label: 'جنس دامن', value: 'کرپ حریر پلیسه حرارتی ماندگار با آستر' },
      { label: 'قد دامن', value: '۸۶ سانتی‌متر (میدی بلند) با کمر کشی منعطف' },
    ],
    faqs: [
      {
        question: 'آیا پلیسه دامن بعد از شست‌وشو باز می‌شود؟',
        answer: 'در نمونه توصیف‌شده، پلیسه حرارتی بوده و با شست‌وشوی دستی یا برنامه ملایم ماشین و خشک‌کردن روی چوب‌لباسی فرم خود را حفظ می‌کند.',
      },
    ],
  },
  {
    id: 'haniya-denim-cropped',
    title: 'کت جین کراپ دخترانه شست‌روشن مدل اسکای',
    englishModel: 'Sky Cropped Denim Jacket',
    brandName: 'Haniya Street',
    categoryId: 'outerwear',
    categoryLabel: 'کت و ترنچ‌کت',
    image: denimJacketImg,
    gallery: [denimJacketImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 5,
    shortDescription:
      'کت جین روزمره با دوخت تمیز، جیب‌های پاکتی و قد کراپ مناسب ست کردن با شلوار فاق بلند و دامن.',
    fullDescription:
      'کت جین کراپ اسکای یک قطعه کلیدی برای استایل‌های روزمره دانشگاه، سفر و پیاده‌روی است. کافیست آن را روی یک تیشرت یا شومیز سفید بیندازید و با دامن پلیسه یا شلوار پارچه‌ای مشکی بپوشید. (اطلاعات محصول نمونه است.)',
    variants: [
      {
        id: 'denim-sky-s',
        label: 'آبی شست‌روشن · سایز S',
        colorName: 'آبی شست‌روشن',
        colorHex: '#7da1c4',
        optionGroupLabel: 'سایز',
        optionValue: 'S (دور سینه تا ۹۸ سانت)',
        price: 1790000,
        originalPrice: 2100000,
        stock: 13,
        image: denimJacketImg,
      },
      {
        id: 'denim-sky-m',
        label: 'آبی شست‌روشن · سایز M',
        colorName: 'آبی شست‌روشن',
        colorHex: '#7da1c4',
        optionGroupLabel: 'سایز',
        optionValue: 'M (دور سینه تا ۱۰۶ سانت)',
        price: 1790000,
        originalPrice: 2100000,
        stock: 9,
        image: denimJacketImg,
      },
      {
        id: 'denim-indigo-l',
        label: 'آبی سرمه‌ای کلاسیک · سایز L',
        colorName: 'سرمه‌ای کلاسیک',
        colorHex: '#334e6f',
        optionGroupLabel: 'سایز',
        optionValue: 'L (دور سینه تا ۱۱۴ سانت)',
        price: 1850000,
        stock: 6,
        image: denimJacketImg,
      },
    ],
    specs: [
      { label: 'جنس پارچه', value: 'جین ۱۰۰٪ پنبه ضخامت متوسط (بدون آبرفت در شست‌وشوی سرد)' },
      { label: 'قد کت', value: '۵۲ سانتی‌متر (برش کراپ متعادل)' },
      { label: 'پیشنهاد ست', value: 'تیشرت کبریتی سفید + دامن میدی یا شلوار وایدلگ' },
    ],
    faqs: [
      {
        question: 'آیا این کت جین کشسانی دارد؟',
        answer: 'در این مدل نمونه از جین پنبه‌ای ایستاده استفاده شده که فرم کژوال و تمیز خود را در طول روز حفظ می‌کند.',
      },
    ],
  },
  {
    id: 'haniya-crossbody-bag',
    title: 'کیف مینی کراس‌بادی کرم با روبان ابریشمی گل‌دار',
    englishModel: 'Silk-Bow Cream Mini Bag',
    brandName: 'Haniya Accessories',
    categoryId: 'accessories',
    categoryLabel: 'کیف، شال و اکسسوری',
    image: crossbodyBagImg,
    gallery: [crossbodyBagImg, silkShawlSvg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 6,
    shortDescription:
      'کیف دستی و دوشی خوش‌فرم از چرم مصنوعی با قفل فلزی طلایی مات و اسکارف ابریشمی جداشونده روی دسته.',
    fullDescription:
      'این کیف مینی با رنگ کرم خنثی و پاپیون ابریشمی رزپودری، امضای ظریف هانیا استور برای تکمیل استایل‌های مجلسی و کژوال است. بند دوشی قابل تنظیم و جدا شدن روبان به شما اجازه می‌دهد در هر موقعیت ظاهر متفاوتی بسازید. (اطلاعات نمونه)',
    variants: [
      {
        id: 'bag-cream-bow',
        label: 'کرم استخوانی با اسکارف رز',
        colorName: 'کرم استخوانی',
        colorHex: '#e7dfd1',
        optionGroupLabel: 'جزئیات بند',
        optionValue: 'بند دوشی بلند + اسکارف دسته',
        price: 1380000,
        originalPrice: 1620000,
        stock: 14,
        image: crossbodyBagImg,
      },
      {
        id: 'bag-blush-bow',
        label: 'صورتی پودری ملایم',
        colorName: 'صورتی پودری',
        colorHex: '#dfb9c4',
        optionGroupLabel: 'جزئیات بند',
        optionValue: 'بند دوشی بلند + اسکارف دسته',
        price: 1420000,
        stock: 7,
        image: crossbodyBagImg,
      },
    ],
    specs: [
      { label: 'جنس بدنه', value: 'چرم مصنوعی طرح‌دار با یراق طلایی مات' },
      { label: 'ابعاد کیف', value: '۲۲ × ۱۵ × ۹ سانتی‌متر (مناسب گوشی، کیف پول و لوازم ضروری)' },
      { label: 'اقلام همراه', value: 'بند دوشی قابل تنظیم + اسکارف ابریشمی دسته' },
    ],
    faqs: [
      {
        question: 'آیا گوشی موبایل داخل این کیف جا می‌شود؟',
        answer: 'بله، عرض ۲۲ سانتی‌متری کیف فضای کافی برای گوشی، کیف کارت و وسایل روزمره دارد.',
      },
    ],
  },
  {
    id: 'haniya-trench-sand',
    title: 'ترنچ‌کت کلاسیک کمربنددار رنگ شتری روشن',
    englishModel: 'Classic Sand Trench Coat',
    brandName: 'Haniya Studio',
    categoryId: 'outerwear',
    categoryLabel: 'کت و ترنچ‌کت',
    image: trenchCoatSvg,
    gallery: [trenchCoatSvg],
    hasVariants: true,
    bestSellerRank: 7,
    shortDescription:
      'ترنچ‌کت میدی ضدباد با یقه انگلیسی دو ردیف دکمه و کمربند پارچه‌ای؛ انتخاب همیشگی فصل‌های خنک.',
    fullDescription:
      'ترنچ‌کت کلاسیک شتری یکی از پایه‌های اصلی کمد کپسولی است که از استایل دانشجویی تا قرارهای رسمی قابل استفاده است. به‌سادگی روی شومیز سفید و شلوار وایدلگ تیره بنشیند و ظاهری آراسته بسازد. (اطلاعات نمونه)',
    variants: [
      {
        id: 'trench-sand-1',
        label: 'شتری روشن · سایز ۱ (۳۶ تا ۴۰)',
        colorName: 'شتری روشن',
        colorHex: '#d4b8a0',
        optionGroupLabel: 'سایز',
        optionValue: 'سایز ۱ (فری‌سایز ۳۶–۴۰)',
        price: 3450000,
        originalPrice: 3900000,
        stock: 6,
        image: trenchCoatSvg,
      },
      {
        id: 'trench-sand-2',
        label: 'شتری روشن · سایز ۲ (۴۲ تا ۴۶)',
        colorName: 'شتری روشن',
        colorHex: '#d4b8a0',
        optionGroupLabel: 'سایز',
        optionValue: 'سایز ۲ (فری‌سایز ۴۲–۴۶)',
        price: 3450000,
        stock: 4,
        image: trenchCoatSvg,
      },
    ],
    specs: [
      { label: 'جنس پارچه', value: 'کتان گاباردین با آستر ساتن لطیف' },
      { label: 'قد ترنچ‌کت', value: '۱۰۸ سانتی‌متر' },
      { label: 'پیشنهاد ست', value: 'شلوار وایدلگ آلوبالویی یا مشکی + شال حریر رز' },
    ],
    faqs: [],
  },
  {
    id: 'haniya-knit-cardigan',
    title: 'کاردیگان بافت لطیف دخترانه با دکمه مرواریدی',
    englishModel: 'Pearl-Button Blush Cardigan',
    brandName: 'Haniya Cozy',
    categoryId: 'tops',
    categoryLabel: 'شومیز و بافت',
    image: knitCardiganSvg,
    gallery: [knitCardiganSvg],
    hasVariants: false,
    bestSellerRank: 8,
    shortDescription:
      'ژاکت بافت نرم و سبک با یقه هفت و دکمه‌های مرواریدی، مناسب لایه‌بندی روی شومیز یا تیشرت.',
    fullDescription:
      'کاردیگان رزپودری با بافت ظریف و دکمه‌های مرواریدی حس گرما و ظرافت دخترانه را هم‌زمان منتقل می‌کند. می‌توانید دکمه‌ها را بسته و به‌عنوان بلوز بپوشید یا روی شومیز سفید به‌عنوان رویه سبک استفاده کنید. (اطلاعات نمونه)',
    variants: [
      {
        id: 'cardigan-blush-free',
        label: 'صورتی رزپودری · فری‌سایز',
        colorName: 'صورتی رزپودری',
        colorHex: '#df9db6',
        optionGroupLabel: 'سایز و تن‌خور',
        optionValue: 'فری‌سایز (مناسب ۳۶ تا ۴۲)',
        price: 1290000,
        originalPrice: 1520000,
        stock: 15,
        image: knitCardiganSvg,
      },
    ],
    specs: [
      { label: 'جنس نخ', value: 'بافت لطیف ویسکوز و اکریلیک ضدپرز' },
      { label: 'قد لباس', value: '۵۶ سانتی‌متر' },
      { label: 'پیشنهاد ست', value: 'دامن پلیسه یا شلوار وایدلگ فاق بلند' },
    ],
    faqs: [],
  },
  {
    id: 'haniya-wide-trousers',
    title: 'شلوار پارچه‌ای وایدلگ پیلی‌دار مدل نورا',
    englishModel: 'Nora Pleated Wide Trousers',
    brandName: 'Haniya Studio',
    categoryId: 'bottoms',
    categoryLabel: 'شلوار و دامن',
    image: wideTrousersSvg,
    gallery: [wideTrousersSvg],
    hasVariants: true,
    bestSellerRank: 9,
    shortDescription:
      'شلوار کمر بلند با دو پیلی جلو و ریزش صاف پارچه که پاها را کشیده‌تر نشان می‌دهد.',
    fullDescription:
      'شلوار وایدلگ نورا پایه ثابت بسیاری از ست‌های پیشنهادی هانیا استور است. رنگ آلوبالویی‌دودی تیره آن به‌خوبی با رنگ‌های کرم، سفید و صورتی چرک ترکیب می‌شود. (اطلاعات نمونه)',
    variants: [
      {
        id: 'trousers-plum-38',
        label: 'آلبالویی دودی · سایز ۳۸',
        colorName: 'آلبالویی دودی',
        colorHex: '#4a3540',
        optionGroupLabel: 'سایز کمر',
        optionValue: 'سایز ۳۸ (دور کمر ۷۰–۷۴ سانت)',
        price: 1490000,
        stock: 10,
        image: wideTrousersSvg,
      },
      {
        id: 'trousers-plum-40',
        label: 'آلبالویی دودی · سایز ۴۰',
        colorName: 'آلبالویی دودی',
        colorHex: '#4a3540',
        optionGroupLabel: 'سایز کمر',
        optionValue: 'سایز ۴۰ (دور کمر ۷۵–۷۹ سانت)',
        price: 1490000,
        stock: 8,
        image: wideTrousersSvg,
      },
    ],
    specs: [
      { label: 'جنس پارچه', value: 'کرپ کش‌دار با ریزش آزاد و ایستایی مرتب' },
      { label: 'قد شلوار', value: '۱۰۶ سانتی‌متر' },
      { label: 'ویژگی', value: 'دارای جیب جانبی کاربردی و پل کمر' },
    ],
    faqs: [],
  },
  {
    id: 'haniya-poplin-shirt',
    title: 'شومیز نخی پاپلین اورسایز سفید صدفی',
    englishModel: 'Ivory Oversized Poplin Shirt',
    brandName: 'Haniya Basics',
    categoryId: 'tops',
    categoryLabel: 'شومیز و بافت',
    image: poplinShirtSvg,
    gallery: [poplinShirtSvg],
    hasVariants: false,
    shortDescription:
      'شومیز سفید کمد کپسولی با دکمه‌های رز ظریف و پارچه نخ‌پنبه تنفس‌پذیر برای ست کردن با همه‌چیز.',
    fullDescription:
      'هر کمد لباسی به یک شومیز سفید خوش‌برش نیاز دارد. این مدل با دوخت آزاد و جزئیات ظریف روی یقه و جیب، هم زیر کت بلیزر و ترنچ‌کت و هم به‌تنهایی همراه با دامن پلیسه استایل مرتبی می‌سازد. (اطلاعات نمونه)',
    variants: [
      {
        id: 'poplin-ivory-free',
        label: 'سفید صدفی · فری‌سایز',
        colorName: 'سفید صدفی',
        colorHex: '#f7f3f5',
        optionGroupLabel: 'سایز',
        optionValue: 'فری‌سایز (مناسب ۳۶ تا ۴۴)',
        price: 1180000,
        originalPrice: 1350000,
        stock: 18,
        image: poplinShirtSvg,
      },
    ],
    specs: [
      { label: 'جنس پارچه', value: 'نخ پاپلین خالص ضدحساسیت' },
      { label: 'قد لباس', value: '۷۲ سانتی‌متر' },
      { label: 'پیشنهاد ست', value: 'شلوار وایدلگ نورا یا کت جین کراپ اسکای' },
    ],
    faqs: [],
  },
  {
    id: 'haniya-silk-shawl',
    title: 'شال ابریشم‌نخ طرح رز پاستلی هانیا',
    englishModel: 'Pastel Rose Silk-Blend Shawl',
    brandName: 'Haniya Accessories',
    categoryId: 'accessories',
    categoryLabel: 'کیف، شال و اکسسوری',
    image: silkShawlSvg,
    gallery: [silkShawlSvg],
    hasVariants: false,
    shortDescription:
      'شال سبک و خوش‌ایست با ترکیب رنگ صورتی پاستلی و کرم؛ بدون سر خوردن روی سر و قابل ست با مانتو و کت.',
    fullDescription:
      'بافت ترکیبی ابریشم و نخ در این شال باعث می‌شود در عین لطافت و درخشش ملایم، ایستایی خوبی داشته باشد و به‌عنوان نقطه هماهنگ‌کننده رنگ در استایل‌های روزمره یا مهمانی بدرخشد. (اطلاعات نمونه)',
    variants: [
      {
        id: 'shawl-pastel-rose',
        label: 'رز پاستلی و عاجی',
        colorName: 'رز پاستلی',
        colorHex: '#f2d7e2',
        optionGroupLabel: 'قواره شال',
        optionValue: '۲۰۰ × ۷۵ سانتی‌متر · دوخت دست‌دوز لبه',
        price: 680000,
        stock: 22,
        image: silkShawlSvg,
      },
    ],
    specs: [
      { label: 'جنس پارچه', value: 'تار ابریشم مصنوعی + پود نخ لطیف (ضدلغزش)' },
      { label: 'ابعاد', value: '۲۰۰ × ۷۵ سانتی‌متر' },
      { label: 'پیشنهاد ست', value: 'ست لنین رز، ترنچ‌کت شتری و کیف مینی کرم' },
    ],
    faqs: [],
  },
];

export function getProductById(id: string | undefined): Product | undefined {
  if (!id) return undefined;
  return PRODUCTS.find((item) => item.id === id);
}
