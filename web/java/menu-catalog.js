'use strict';

const discountRates = [10, 20, 12, 15, 17];

const applyPatternDiscount = (items, startIndex = 0) => {
  let discountIndex = startIndex;
  return items.map(item => {
    const discountPercent = discountRates[discountIndex % discountRates.length];
    discountIndex += 1;
    return {
      ...item,
      originalPrice: item.price,
      price: Math.round(item.price * (1 - discountPercent / 100)),
      discountPercent: `${discountPercent}%`
    };
  });
};

// Danh sách món chính được dùng chung bởi Trang chủ và Thực đơn.
const menuItems = applyPatternDiscount([
  ['bun-thang', 'Bún Thang', 'Miền Bắc', 'north', 50000, 'bun-thang.webp'],
  ['bun-mam', 'Bún Mắm Đà Nẵng', 'Miền Trung', 'central', 55000, 'bun-mam.webp'],
  ['com-tam', 'Cơm Tấm Sài Gòn', 'Miền Nam', 'south', 55000, 'com-tam.webp'],
  ['bun-ca-hp', 'Bún Cá Hải Phòng', 'Miền Bắc', 'north', 45000, 'bun-ca-hp.webp'],
  ['cao-lau', 'Cao Lầu Hội An', 'Miền Trung', 'central', 55000, 'cao-lau.webp'],
  ['hu-tieu', 'Hủ Tiếu Nam Vang', 'Miền Nam', 'south', 50000, 'hu-tieu.webp'],
  ['bun-dau', 'Bún Đậu Mắm Tôm', 'Miền Bắc', 'north', 60000, 'bun-dau.webp'],
  ['bun-ca-loc', 'Bánh Canh Cá Lóc', 'Miền Trung', 'central', 50000, 'bun-ca-loc.webp'],
  ['banh-xeo', 'Bánh Xèo Miền Nam', 'Miền Nam', 'south', 55000, 'banh-xeo.webp'],
  ['cuon-tom', 'Cuốn Tôm', 'Miền Nam', 'south', 40000, 'cuon-tom.webp'],
  ['mi-quang', 'Mì Quảng', 'Miền Trung', 'central', 55000, 'mi-quang.webp'],
  ['ga-rang', 'Gà Rang Muối', 'Miền Bắc', 'north', 85000, 'ga-rang.webp'],
  ['bun-bo', 'Bún Bò Huế', 'Miền Trung', 'central', 60000, 'bun-bo.webp'],
  ['bun-cha', 'Bún Chả Hà Nội', 'Miền Bắc', 'north', 60000, 'bun-cha.webp'],
  ['com-hen', 'Cơm Hến Huế', 'Miền Trung', 'central', 45000, 'com-hen.webp'],
  ['banh-muot', 'Bánh Mướt Nhân Thịt', 'Miền Bắc', 'north', 40000, 'banh-muot.webp'],
  ['bo-sot-vang', 'Bò Hầm Sốt Vang', 'Miền Bắc', 'north', 75000, 'bo-sot-vang.webp'],
  ['banh-canh-cua', 'Bánh Canh Cua', 'Miền Nam', 'south', 60000, 'banh-canh-cua.webp'],
  ['com-rang', 'Cơm Rang Hải Sản', 'Miền Nam', 'south', 60000, 'com-rang.webp'],
  ['bun-quay', 'Bún Quậy Phú Quốc', 'Miền Nam', 'south', 60000, 'bun-quay.webp'],
  ['banh-uot', 'Bánh Ướt', 'Miền Trung', 'central', 40000, 'banh-uot.webp'],
  ['bun-ca-nt', 'Bún Cá Nha Trang', 'Miền Trung', 'central', 55000, 'bun-ca-nt.webp'],
  ['banh-trang', 'Bánh Tráng Cuốn Thịt', 'Miền Trung', 'central', 60000, 'banh-trang.webp'],
  ['banh-xeo-2', 'Bánh Xèo Giòn', 'Miền Nam', 'south', 55000, 'banh-xeo-2.webp'],
  ['pho-hn', 'Phở Bò Hà Nội', 'Miền Bắc', 'north', 55000, 'phobo.jpg'],
  ['pho-ga-ha-noi', 'Phở Gà Hà Nội', 'Miền Bắc', 'north', 50000, 'Phở gà Hà Nội.jpg'],
  ['cao-lau-xa-xiu', 'Cao Lầu Xá Xíu', 'Miền Trung', 'central', 60000, 'cao-lau.webp'],
  ['com-tam-suon', 'Cơm Tấm Sườn Bì', 'Miền Nam', 'south', 60000, 'com-tam.webp'],
  ['bun-bo-tai', 'Bún Bò Tái', 'Miền Trung', 'central', 60000, 'bun-bo.webp'],
  ['goi-cuon', 'Gỏi Cuốn Tôm Thịt', 'Miền Nam', 'south', 40000, 'cuon-tom.webp'],
  ['mi-quang-tom', 'Mì Quảng Tôm Thịt', 'Miền Trung', 'central', 60000, 'mi-quang.webp'],
  ['bun-dau-thap-cam', 'Bún Đậu Thập Cẩm', 'Miền Bắc', 'north', 70000, 'bun-dau.webp'],
  ['nem-nuong-nha-trang', 'Nem Nướng Nha Trang', 'Miền Trung', 'central', 55000, 'Nem nướng nha Trang.jpg'],
  ['hu-tieu-kho', 'Hủ Tiếu Khô', 'Miền Nam', 'south', 50000, 'hu-tieu.webp'],
  ['banh-xeo-tom', 'Bánh Xèo Tôm', 'Miền Nam', 'south', 60000, 'banh-xeo.webp'],
  ['bun-mam-dac-biet', 'Bún Mắm Đặc Biệt', 'Miền Trung', 'central', 70000, 'bun-mam.webp']
].map(([id, name, region, area, price, photo]) => ({
  id, name, region, area, price, image: `./web/img/${photo}`, type: 'food'
})));
