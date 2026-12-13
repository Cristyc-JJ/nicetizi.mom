export interface BrandLogoMeta {
  order: number;
  name: string;
  slug: string;
  logoPath: string;
  alt: string;
  source: string;
  verifiedStatus: 'PASS' | 'MISSING';
}

export const BRAND_LOGOS: BrandLogoMeta[] = [
  {
    order: 1,
    name: '边缘节点',
    slug: 'bianyuanjiedian',
    logoPath: '/images/brands/bianyuanjiedian.webp',
    alt: '边缘节点官方品牌标识 Logo',
    source: 'https://fanqiangjichang.cc/images/brands/bianyuanjiedian.webp',
    verifiedStatus: 'PASS',
  },
  {
    order: 2,
    name: '极连云',
    slug: 'jilianyun',
    logoPath: '/images/brands/jilianyun.webp',
    alt: '极连云官方品牌标识 Logo',
    source: 'https://fanqiangjichang.cc/images/brands/jilianyun.webp',
    verifiedStatus: 'PASS',
  },
  {
    order: 3,
    name: '光年梯',
    slug: 'guangnianti',
    logoPath: '/images/brands/guangnianti.webp',
    alt: '光年梯官方品牌标识 Logo',
    source: 'https://fanqiangjichang.cc/images/brands/guangnianti.webp',
    verifiedStatus: 'PASS',
  },
  {
    order: 4,
    name: '速界',
    slug: 'sujie',
    logoPath: '/images/brands/sujie.webp',
    alt: '速界官方品牌标识 Logo',
    source: 'https://fanqiangjichang.cc/images/brands/sujie.webp',
    verifiedStatus: 'PASS',
  },
  {
    order: 5,
    name: '快狸',
    slug: 'kuaili',
    logoPath: '/images/brands/kuaili.webp',
    alt: '快狸官方品牌标识 Logo',
    source: 'https://fanqiangjichang.cc/images/brands/kuaili.webp',
    verifiedStatus: 'PASS',
  },
  {
    order: 6,
    name: '可信云',
    slug: 'kexinyun',
    logoPath: '/images/brands/kexinyun.webp',
    alt: '可信云官方品牌标识 Logo',
    source: 'https://fanqiangjichang.cc/images/brands/kexinyun.webp',
    verifiedStatus: 'PASS',
  },
  {
    order: 7,
    name: '云界线',
    slug: 'yunjiexian',
    logoPath: '/images/brands/yunjiexian.webp',
    alt: '云界线官方品牌标识 Logo',
    source: 'https://fanqiangjichang.cc/images/brands/yunjiexian.webp',
    verifiedStatus: 'PASS',
  },
  {
    order: 8,
    name: '大佬云',
    slug: 'dalaoyun',
    logoPath: '/images/brands/dalaoyun.webp',
    alt: '大佬云官方品牌标识 Logo',
    source: 'https://fanqiangjichang.cc/images/brands/dalaoyun.webp',
    verifiedStatus: 'PASS',
  },
  {
    order: 9,
    name: '环球梯',
    slug: 'huanqiuti',
    logoPath: '/images/brands/huanqiuti.webp',
    alt: '环球梯官方品牌标识 Logo',
    source: 'https://fanqiangjichang.cc/images/brands/huanqiuti.webp',
    verifiedStatus: 'PASS',
  },
  {
    order: 10,
    name: '闪电鼠',
    slug: 'shandianshu',
    logoPath: '/images/brands/shandianshu.webp',
    alt: '闪电鼠官方品牌标识 Logo',
    source: 'https://fanqiangjichang.cc/images/brands/shandianshu.webp',
    verifiedStatus: 'PASS',
  },
  {
    order: 11,
    name: '榴莲云',
    slug: 'liulianyun',
    logoPath: '/images/brands/liulianyun.webp',
    alt: '榴莲云官方品牌标识 Logo',
    source: 'https://fanqiangjichang.cc/images/brands/liulianyun.webp',
    verifiedStatus: 'PASS',
  },
  {
    order: 12,
    name: '神行加速',
    slug: 'shenxingjiasu',
    logoPath: '/images/brands/shenxingjiasu.webp',
    alt: '神行加速官方品牌标识 Logo',
    source: 'https://fanqiangjichang.cc/images/brands/shenxingjiasu.webp',
    verifiedStatus: 'PASS',
  },
];

export function getBrandLogo(slug: string): BrandLogoMeta | undefined {
  return BRAND_LOGOS.find((item) => item.slug === slug);
}
