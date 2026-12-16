import type { CategoryId } from './categories';

import heroFashionImg from '../assets/images/hero_haniya_fashion_1797409793327.jpg';
import linenSetImg from '../assets/images/product_set_blush_linen_1797409793291.jpg';
import denimJacketImg from '../assets/images/product_denim_jacket_girl_1797409792213.jpg';
import satinDressImg from '../assets/images/product_satin_midi_dress_1797409793653.jpg';
import pleatedSkirtSetImg from '../assets/images/product_pleated_skirt_blouse_1797409793830.jpg';
import crossbodyBagImg from '../assets/images/product_leather_crossbody_bag_1797409794587.jpg';
import trenchCoatSvg from '../assets/images/product_trench_coat.svg';

export interface HeroSlide {
  id: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  ctaLabel: string;
  targetProductId?: string;
  targetCategory?: CategoryId;
  image: string;
  gradientBg: string;
}

export interface PromoQuadCard {
  id: string;
  tag: string;
  title: string;
  subtitle: string;
  categoryId: CategoryId;
  image: string;
  surfaceGradient: string;
}

export interface PartnerBrand {
  id: string;
  name: string;
  subtitle: string;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'slide-signature-style',
    eyebrow: 'کالکشن ویژه استایل هانیا استور',
    title: 'من برات استایل می‌کنم، تو فقط آماده شو',
    subtitle:
      'ست‌های آماده بلیزر، شلوار وایدلگ و ترکیب‌های هماهنگ زنانه و دخترانه برای روزهایی که می‌خواهی بی‌دردسر بدرخشی.',
    ctaLabel: 'مشاهده ست امضای هانیا',
    targetProductId: 'haniya-blazer-suit',
    image: heroFashionImg,
    gradientBg: 'from-[#24171e] via-[#3b1f2e] to-[#562740]',
  },
  {
    id: 'slide-linen-coords',
    eyebrow: 'ترکیب‌های راحت و خنک روزانه',
    title: 'ست‌های آماده لنین و پاپلین',
    subtitle:
      'انتخاب راحت‌تر لباس با ست‌های دو تکه رز خاکی و کرم که از سر کار تا کافه‌گردی با شما هماهنگ می‌مانند.',
    ctaLabel: 'دیدن ست لنین رز',
    targetProductId: 'haniya-linen-set',
    image: linenSetImg,
    gradientBg: 'from-[#281822] via-[#4a263a] to-[#2e1b26]',
  },
  {
    id: 'slide-evening-satin',
    eyebrow: 'ظرافت مهمانی و قرارهای عصرانه',
    title: 'پیراهن‌های میدی ساتن و دامن پلیسه',
    subtitle:
      'برش‌های خوش‌فرم در تناژ شامپاینی، رز و یاسی خاکی همراه با کیف و شال‌های تکمیل‌کننده استایل.',
    ctaLabel: 'مشاهده پیراهن‌ها',
    targetCategory: 'dresses',
    image: satinDressImg,
    gradientBg: 'from-[#22151c] via-[#4c243a] to-[#321a28]',
  },
];

export const QUAD_BANNERS: PromoQuadCard[] = [
  {
    id: 'quad-sets',
    tag: 'پیشنهاد استایلیست',
    title: 'ست‌های آماده پوشیدن',
    subtitle: 'ترکیب‌های هماهنگ بدون سردرگمی',
    categoryId: 'sets',
    image: pleatedSkirtSetImg,
    surfaceGradient: 'from-[#331a27] via-[#4b2338] to-[#7a3556]',
  },
  {
    id: 'quad-dresses',
    tag: 'استایل مهمانی',
    title: 'پیراهن‌های ساتن میدی',
    subtitle: 'درخشش لطیف و زنانه',
    categoryId: 'dresses',
    image: satinDressImg,
    surfaceGradient: 'from-[#291922] via-[#3f2232] to-[#68304d]',
  },
  {
    id: 'quad-outerwear',
    tag: 'استایل خیابانی و کژوال',
    title: 'کت جین و ترنچ‌کت',
    subtitle: 'مناسب لایه‌بندی فصلی',
    categoryId: 'outerwear',
    image: denimJacketImg,
    surfaceGradient: 'from-[#241820] via-[#3c2433] to-[#5a3249]',
  },
  {
    id: 'quad-accessories',
    tag: 'تکمیل‌کننده ظریف',
    title: 'کیف مینی و شال ابریشمی',
    subtitle: 'جزئیات متفاوت استایل تو',
    categoryId: 'accessories',
    image: crossbodyBagImg,
    surfaceGradient: 'from-[#2c1923] via-[#452436] to-[#6e3754]',
  },
];

export const PARTNER_BRANDS_ROW_1: PartnerBrand[] = [
  { id: 'c-capsule', name: 'Capsule Chic', subtitle: 'ست‌های آماده روزمره' },
  { id: 'c-rose', name: 'Rose Pastel', subtitle: 'تناژ رز و صورتی پودری' },
  { id: 'c-minimal', name: 'Minimal Cream', subtitle: 'استایل نود و استخوانی' },
  { id: 'c-street', name: 'Denim Street', subtitle: 'کژوال جوان‌پسند و مدرن' },
  { id: 'c-evening', name: 'Velvet Evening', subtitle: 'پیراهن و ساتن مهمانی' },
  { id: 'c-office', name: 'Smart Casual', subtitle: 'بلیزر و شلوار وایدلگ' },
];

export const PARTNER_BRANDS_ROW_2: PartnerBrand[] = [
  { id: 'c-linen', name: 'Breezy Linen', subtitle: 'لنین خنک و تنفس‌پذیر' },
  { id: 'c-pleat', name: 'Romantic Pleats', subtitle: 'دامن پلیسه و شومیز پفی' },
  { id: 'c-trench', name: 'Autumn Trench', subtitle: 'ترنچ‌کت و لایه‌بندی' },
  { id: 'c-ribbon', name: 'Silk & Bow', subtitle: 'اکسسوری و شال ابریشمی' },
  { id: 'c-cozy', name: 'Soft Knitwear', subtitle: 'کاردیگان و بافت لطیف' },
  { id: 'c-haniya', name: 'Haniya Curated', subtitle: 'چیدمان شخصی استایل تو' },
];

export const CATEGORY_SPOTLIGHT_BANNERS: {
  id: string;
  title: string;
  subtitle: string;
  categoryId: CategoryId;
  image: string;
}[] = [
  {
    id: 'spot-sets',
    title: 'ست‌های آماده با پیشنهاد استایل هانیا',
    subtitle: 'شومیز، دامن، بلیزر و شلوارهای از پیش هماهنگ‌شده',
    categoryId: 'sets',
    image: pleatedSkirtSetImg,
  },
  {
    id: 'spot-outerwear',
    title: 'کت جین، بلیزر و ترنچ‌کت‌های خوش‌فرم',
    subtitle: 'لایه‌بندی شیک برای استایل خیابانی و نیمه‌رسمی',
    categoryId: 'outerwear',
    image: trenchCoatSvg,
  },
];
