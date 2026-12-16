import awards from './2026.awards.json'
import juries from './2026.juries.json'

export default {
  year: 2026,
  published: true,
  title: 'THE 2026 ASSETWISE PHOTO CONTEST for Charity',
  description:
    'ผลการประกวดภาพถ่ายภายใต้หัวข้อ Happyscape ทิวทัศน์แห่งความสุข และ หัวข้อ A Joyful World โลกนี้น่าอยู่',
  heading: 'THE 2026 ASSETWISE PHOTO CONTEST',
  introLine: 'ในหัวข้อ Happyscape ทิวทัศน์แห่งความสุข และ หัวข้อ A Joyful World โลกนี้น่าอยู่',
  banner: { desktop: 'desktop-banner.webp', mobile: 'mobile-banner.webp', alt: 'THE 2026 ASSETWISE PHOTO CONTEST' },
  winnerPrize: ['เงินสด 100,000 บาท', 'พร้อมถ้วยรางวัลเกียรติยศ'],
  awardsCount: 9,
  // Full-size images (lightbox). Thumbnails live in public/<contest.path>/thumbnails
  imageBase: 'https://asw-photo-contest.s3.ap-southeast-7.amazonaws.com/2026/',
  contests: awards,
  juries,
}
