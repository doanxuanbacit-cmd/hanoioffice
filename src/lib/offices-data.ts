// AUTO-GENERATED — dữ liệu văn phòng ổn định (thay cho random JS, để SSR & index được).
// Nguồn dữ liệu DUY NHẤT cho: trang chi tiết /toa-nha/[slug], trang quận /van-phong/[quan],
// và danh sách ở trang chủ (được nhúng vào window.__OFFICES__).
export interface Office {
  id: number; name: string; slug: string; district: string; districtSlug: string;
  street: string; address: string; cls: "A" | "B" | "C"; price: number; area: number;
  serviceFee: number; floors: number; basement: number; elevators: number; ceiling: string;
  parking: string; hours: string; handover: string; avail: 0 | 1; views: number;
  featured: boolean; img: number; amen: string[];
}
export interface District { name: string; slug: string; count: number; }

export const DISTRICTS: District[] = [
  {
    "name": "Hoàn Kiếm",
    "slug": "hoan-kiem",
    "count": 55
  },
  {
    "name": "Cầu Giấy",
    "slug": "cau-giay",
    "count": 100
  },
  {
    "name": "Ba Đình",
    "slug": "ba-dinh",
    "count": 49
  },
  {
    "name": "Đống Đa",
    "slug": "dong-da",
    "count": 72
  },
  {
    "name": "Hai Bà Trưng",
    "slug": "hai-ba-trung",
    "count": 55
  },
  {
    "name": "Thanh Xuân",
    "slug": "thanh-xuan",
    "count": 55
  },
  {
    "name": "Nam Từ Liêm",
    "slug": "nam-tu-liem",
    "count": 46
  },
  {
    "name": "Bắc Từ Liêm",
    "slug": "bac-tu-liem",
    "count": 14
  },
  {
    "name": "Tây Hồ",
    "slug": "tay-ho",
    "count": 23
  },
  {
    "name": "Long Biên",
    "slug": "long-bien",
    "count": 16
  },
  {
    "name": "Hà Đông",
    "slug": "ha-dong",
    "count": 27
  },
  {
    "name": "Hoàng Mai",
    "slug": "hoang-mai",
    "count": 8
  }
];

export const OFFICES: Office[] = [
  {
    "id": 1,
    "name": "Diamond Tower",
    "slug": "diamond-tower-hoan-kiem",
    "district": "Hoàn Kiếm",
    "districtSlug": "hoan-kiem",
    "street": "Lý Thường Kiệt",
    "address": "54 Lý Thường Kiệt, Hoàn Kiếm, Hà Nội",
    "cls": "C",
    "price": 14,
    "area": 155,
    "serviceFee": 6,
    "floors": 29,
    "basement": 2,
    "elevators": 7,
    "ceiling": "2.7",
    "parking": "Ô tô + xe máy",
    "hours": "7:00 - 22:00 (T2-T7)",
    "handover": "Hoàn thiện cơ bản",
    "avail": 1,
    "views": 637,
    "featured": true,
    "img": 1,
    "amen": [
      "Hệ thống PCCC",
      "Thang máy tốc độ cao",
      "Camera giám sát",
      "Máy phát điện dự phòng",
      "Hầm để xe",
      "Khu vực ăn uống"
    ]
  },
  {
    "id": 2,
    "name": "Skyline Center",
    "slug": "skyline-center-cau-giay",
    "district": "Cầu Giấy",
    "districtSlug": "cau-giay",
    "street": "Nguyễn Chí Thanh",
    "address": "161 Nguyễn Chí Thanh, Cầu Giấy, Hà Nội",
    "cls": "A",
    "price": 35,
    "area": 125,
    "serviceFee": 4,
    "floors": 25,
    "basement": 3,
    "elevators": 3,
    "ceiling": "3.0",
    "parking": "Ô tô + xe máy",
    "hours": "7:00 - 22:00 (T2-T7)",
    "handover": "Bàn giao thô",
    "avail": 0,
    "views": 1021,
    "featured": true,
    "img": 2,
    "amen": [
      "Hầm để xe",
      "Khu vực ăn uống",
      "Hệ thống PCCC",
      "Điều hòa trung tâm",
      "Máy phát điện dự phòng",
      "Thang máy tốc độ cao"
    ]
  },
  {
    "id": 3,
    "name": "Capital Plaza",
    "slug": "capital-plaza-ba-dinh",
    "district": "Ba Đình",
    "districtSlug": "ba-dinh",
    "street": "Trần Hưng Đạo",
    "address": "128 Trần Hưng Đạo, Ba Đình, Hà Nội",
    "cls": "B",
    "price": 22,
    "area": 276,
    "serviceFee": 9,
    "floors": 10,
    "basement": 4,
    "elevators": 6,
    "ceiling": "3.3",
    "parking": "Xe máy",
    "hours": "7:00 - 22:00 (T2-T7)",
    "handover": "Hoàn thiện cơ bản",
    "avail": 1,
    "views": 1764,
    "featured": false,
    "img": 3,
    "amen": [
      "An ninh 24/7",
      "Khu vực ăn uống",
      "Camera giám sát",
      "Thang máy tốc độ cao",
      "Lễ tân chuyên nghiệp",
      "Hầm để xe"
    ]
  },
  {
    "id": 4,
    "name": "Golden Park Tower",
    "slug": "golden-park-tower-dong-da",
    "district": "Đống Đa",
    "districtSlug": "dong-da",
    "street": "Khuất Duy Tiến",
    "address": "105 Khuất Duy Tiến, Đống Đa, Hà Nội",
    "cls": "C",
    "price": 18,
    "area": 175,
    "serviceFee": 4,
    "floors": 27,
    "basement": 4,
    "elevators": 4,
    "ceiling": "3.1",
    "parking": "Ô tô riêng",
    "hours": "7:00 - 22:00 (T2-T7)",
    "handover": "Hoàn thiện cơ bản",
    "avail": 1,
    "views": 1185,
    "featured": false,
    "img": 4,
    "amen": [
      "Lễ tân chuyên nghiệp",
      "Camera giám sát",
      "Khu vực ăn uống",
      "An ninh 24/7",
      "Điều hòa trung tâm",
      "Hệ thống PCCC"
    ]
  },
  {
    "id": 5,
    "name": "Indochina Hub",
    "slug": "indochina-hub-hai-ba-trung",
    "district": "Hai Bà Trưng",
    "districtSlug": "hai-ba-trung",
    "street": "Nguyễn Chí Thanh",
    "address": "174 Nguyễn Chí Thanh, Hai Bà Trưng, Hà Nội",
    "cls": "A",
    "price": 31,
    "area": 575,
    "serviceFee": 7,
    "floors": 11,
    "basement": 4,
    "elevators": 7,
    "ceiling": "3.2",
    "parking": "Ô tô + xe máy",
    "hours": "7:00 - 22:00 (T2-T7)",
    "handover": "Có sẵn nội thất",
    "avail": 1,
    "views": 633,
    "featured": false,
    "img": 5,
    "amen": [
      "Khu vực ăn uống",
      "Hầm để xe",
      "Thang máy tốc độ cao",
      "Máy phát điện dự phòng",
      "An ninh 24/7",
      "Hệ thống PCCC"
    ]
  },
  {
    "id": 6,
    "name": "Lotus Office",
    "slug": "lotus-office-thanh-xuan",
    "district": "Thanh Xuân",
    "districtSlug": "thanh-xuan",
    "street": "Bà Triệu",
    "address": "130 Bà Triệu, Thanh Xuân, Hà Nội",
    "cls": "B",
    "price": 19,
    "area": 229,
    "serviceFee": 8,
    "floors": 27,
    "basement": 2,
    "elevators": 5,
    "ceiling": "3.0",
    "parking": "Ô tô + xe máy",
    "hours": "7:00 - 22:00 (T2-T7)",
    "handover": "Bàn giao thô",
    "avail": 1,
    "views": 1486,
    "featured": true,
    "img": 6,
    "amen": [
      "An ninh 24/7",
      "Khu vực ăn uống",
      "Máy phát điện dự phòng",
      "Lễ tân chuyên nghiệp",
      "Camera giám sát",
      "Điều hòa trung tâm"
    ]
  },
  {
    "id": 7,
    "name": "Riverbank Tower",
    "slug": "riverbank-tower-nam-tu-liem",
    "district": "Nam Từ Liêm",
    "districtSlug": "nam-tu-liem",
    "street": "Liễu Giai",
    "address": "110 Liễu Giai, Nam Từ Liêm, Hà Nội",
    "cls": "C",
    "price": 14,
    "area": 772,
    "serviceFee": 4,
    "floors": 29,
    "basement": 3,
    "elevators": 4,
    "ceiling": "2.9",
    "parking": "Ô tô + xe máy",
    "hours": "7:00 - 22:00 (T2-T7)",
    "handover": "Hoàn thiện cơ bản",
    "avail": 1,
    "views": 1313,
    "featured": true,
    "img": 1,
    "amen": [
      "Điều hòa trung tâm",
      "An ninh 24/7",
      "Thang máy tốc độ cao",
      "Hệ thống PCCC",
      "Camera giám sát",
      "Máy phát điện dự phòng"
    ]
  },
  {
    "id": 8,
    "name": "Emerald Building",
    "slug": "emerald-building-bac-tu-liem",
    "district": "Bắc Từ Liêm",
    "districtSlug": "bac-tu-liem",
    "street": "Kim Mã",
    "address": "166 Kim Mã, Bắc Từ Liêm, Hà Nội",
    "cls": "C",
    "price": 18,
    "area": 601,
    "serviceFee": 6,
    "floors": 26,
    "basement": 4,
    "elevators": 6,
    "ceiling": "2.8",
    "parking": "Xe máy",
    "hours": "7:00 - 22:00 (T2-T7)",
    "handover": "Hoàn thiện cơ bản",
    "avail": 1,
    "views": 265,
    "featured": true,
    "img": 2,
    "amen": [
      "An ninh 24/7",
      "Camera giám sát",
      "Hầm để xe",
      "Thang máy tốc độ cao",
      "Lễ tân chuyên nghiệp",
      "Khu vực ăn uống"
    ]
  },
  {
    "id": 9,
    "name": "Hanoi Trade Center",
    "slug": "hanoi-trade-center-tay-ho",
    "district": "Tây Hồ",
    "districtSlug": "tay-ho",
    "street": "Lý Thường Kiệt",
    "address": "30 Lý Thường Kiệt, Tây Hồ, Hà Nội",
    "cls": "B",
    "price": 28,
    "area": 753,
    "serviceFee": 7,
    "floors": 33,
    "basement": 3,
    "elevators": 3,
    "ceiling": "3.3",
    "parking": "Ô tô + xe máy",
    "hours": "7:00 - 22:00 (T2-T7)",
    "handover": "Có sẵn nội thất",
    "avail": 1,
    "views": 800,
    "featured": false,
    "img": 3,
    "amen": [
      "Lễ tân chuyên nghiệp",
      "Máy phát điện dự phòng",
      "Thang máy tốc độ cao",
      "Camera giám sát",
      "Khu vực ăn uống",
      "Hầm để xe"
    ]
  },
  {
    "id": 10,
    "name": "Metro Office",
    "slug": "metro-office-long-bien",
    "district": "Long Biên",
    "districtSlug": "long-bien",
    "street": "Trần Duy Hưng",
    "address": "174 Trần Duy Hưng, Long Biên, Hà Nội",
    "cls": "B",
    "price": 21,
    "area": 789,
    "serviceFee": 8,
    "floors": 26,
    "basement": 4,
    "elevators": 5,
    "ceiling": "2.7",
    "parking": "Ô tô + xe máy",
    "hours": "7:00 - 22:00 (T2-T7)",
    "handover": "Có sẵn nội thất",
    "avail": 1,
    "views": 445,
    "featured": true,
    "img": 4,
    "amen": [
      "Thang máy tốc độ cao",
      "Điều hòa trung tâm",
      "Hầm để xe",
      "Lễ tân chuyên nghiệp",
      "Khu vực ăn uống",
      "Máy phát điện dự phòng"
    ]
  },
  {
    "id": 11,
    "name": "Pearl Tower",
    "slug": "pearl-tower-ha-dong",
    "district": "Hà Đông",
    "districtSlug": "ha-dong",
    "street": "Kim Mã",
    "address": "57 Kim Mã, Hà Đông, Hà Nội",
    "cls": "A",
    "price": 32,
    "area": 384,
    "serviceFee": 4,
    "floors": 18,
    "basement": 4,
    "elevators": 3,
    "ceiling": "2.9",
    "parking": "Ô tô riêng",
    "hours": "7:00 - 22:00 (T2-T7)",
    "handover": "Có sẵn nội thất",
    "avail": 1,
    "views": 751,
    "featured": false,
    "img": 5,
    "amen": [
      "Lễ tân chuyên nghiệp",
      "Hệ thống PCCC",
      "Camera giám sát",
      "Thang máy tốc độ cao",
      "Máy phát điện dự phòng",
      "Điều hòa trung tâm"
    ]
  },
  {
    "id": 12,
    "name": "Sunrise Plaza",
    "slug": "sunrise-plaza-hoang-mai",
    "district": "Hoàng Mai",
    "districtSlug": "hoang-mai",
    "street": "Võ Chí Công",
    "address": "74 Võ Chí Công, Hoàng Mai, Hà Nội",
    "cls": "A",
    "price": 31,
    "area": 772,
    "serviceFee": 4,
    "floors": 24,
    "basement": 4,
    "elevators": 7,
    "ceiling": "3.2",
    "parking": "Ô tô + xe máy",
    "hours": "7:00 - 22:00 (T2-T7)",
    "handover": "Có sẵn nội thất",
    "avail": 0,
    "views": 1517,
    "featured": true,
    "img": 6,
    "amen": [
      "Hệ thống PCCC",
      "Máy phát điện dự phòng",
      "An ninh 24/7",
      "Lễ tân chuyên nghiệp",
      "Thang máy tốc độ cao",
      "Khu vực ăn uống"
    ]
  },
  {
    "id": 13,
    "name": "Horizon Building",
    "slug": "horizon-building-hoan-kiem",
    "district": "Hoàn Kiếm",
    "districtSlug": "hoan-kiem",
    "street": "Trần Hưng Đạo",
    "address": "92 Trần Hưng Đạo, Hoàn Kiếm, Hà Nội",
    "cls": "C",
    "price": 18,
    "area": 447,
    "serviceFee": 7,
    "floors": 10,
    "basement": 3,
    "elevators": 5,
    "ceiling": "3.0",
    "parking": "Ô tô riêng",
    "hours": "7:00 - 22:00 (T2-T7)",
    "handover": "Hoàn thiện cơ bản",
    "avail": 1,
    "views": 543,
    "featured": true,
    "img": 1,
    "amen": [
      "Hầm để xe",
      "An ninh 24/7",
      "Lễ tân chuyên nghiệp",
      "Khu vực ăn uống",
      "Camera giám sát",
      "Điều hòa trung tâm"
    ]
  },
  {
    "id": 14,
    "name": "Crystal Office",
    "slug": "crystal-office-cau-giay",
    "district": "Cầu Giấy",
    "districtSlug": "cau-giay",
    "street": "Lê Đức Thọ",
    "address": "183 Lê Đức Thọ, Cầu Giấy, Hà Nội",
    "cls": "B",
    "price": 22,
    "area": 260,
    "serviceFee": 7,
    "floors": 18,
    "basement": 4,
    "elevators": 4,
    "ceiling": "3.1",
    "parking": "Xe máy",
    "hours": "7:00 - 22:00 (T2-T7)",
    "handover": "Có sẵn nội thất",
    "avail": 1,
    "views": 591,
    "featured": true,
    "img": 2,
    "amen": [
      "Lễ tân chuyên nghiệp",
      "Hệ thống PCCC",
      "An ninh 24/7",
      "Điều hòa trung tâm",
      "Máy phát điện dự phòng",
      "Khu vực ăn uống"
    ]
  },
  {
    "id": 15,
    "name": "Vista Tower",
    "slug": "vista-tower-ba-dinh",
    "district": "Ba Đình",
    "districtSlug": "ba-dinh",
    "street": "Kim Mã",
    "address": "116 Kim Mã, Ba Đình, Hà Nội",
    "cls": "A",
    "price": 36,
    "area": 525,
    "serviceFee": 8,
    "floors": 26,
    "basement": 2,
    "elevators": 3,
    "ceiling": "2.7",
    "parking": "Xe máy",
    "hours": "7:00 - 22:00 (T2-T7)",
    "handover": "Bàn giao thô",
    "avail": 1,
    "views": 327,
    "featured": false,
    "img": 3,
    "amen": [
      "Camera giám sát",
      "Lễ tân chuyên nghiệp",
      "Hầm để xe",
      "An ninh 24/7",
      "Khu vực ăn uống",
      "Hệ thống PCCC"
    ]
  },
  {
    "id": 16,
    "name": "Diamond Tower II",
    "slug": "diamond-tower-ii-dong-da",
    "district": "Đống Đa",
    "districtSlug": "dong-da",
    "street": "Liễu Giai",
    "address": "37 Liễu Giai, Đống Đa, Hà Nội",
    "cls": "C",
    "price": 12,
    "area": 280,
    "serviceFee": 6,
    "floors": 10,
    "basement": 5,
    "elevators": 6,
    "ceiling": "2.9",
    "parking": "Ô tô + xe máy",
    "hours": "7:00 - 22:00 (T2-T7)",
    "handover": "Có sẵn nội thất",
    "avail": 0,
    "views": 1549,
    "featured": true,
    "img": 4,
    "amen": [
      "Camera giám sát",
      "Máy phát điện dự phòng",
      "An ninh 24/7",
      "Thang máy tốc độ cao",
      "Khu vực ăn uống",
      "Hầm để xe"
    ]
  },
  {
    "id": 17,
    "name": "Skyline Center II",
    "slug": "skyline-center-ii-hai-ba-trung",
    "district": "Hai Bà Trưng",
    "districtSlug": "hai-ba-trung",
    "street": "Trung Kính",
    "address": "75 Trung Kính, Hai Bà Trưng, Hà Nội",
    "cls": "C",
    "price": 18,
    "area": 716,
    "serviceFee": 5,
    "floors": 26,
    "basement": 2,
    "elevators": 6,
    "ceiling": "3.2",
    "parking": "Ô tô riêng",
    "hours": "7:00 - 22:00 (T2-T7)",
    "handover": "Hoàn thiện cơ bản",
    "avail": 1,
    "views": 1720,
    "featured": true,
    "img": 5,
    "amen": [
      "Thang máy tốc độ cao",
      "Máy phát điện dự phòng",
      "Hầm để xe",
      "Khu vực ăn uống",
      "An ninh 24/7",
      "Điều hòa trung tâm"
    ]
  },
  {
    "id": 18,
    "name": "Capital Plaza II",
    "slug": "capital-plaza-ii-thanh-xuan",
    "district": "Thanh Xuân",
    "districtSlug": "thanh-xuan",
    "street": "Khuất Duy Tiến",
    "address": "173 Khuất Duy Tiến, Thanh Xuân, Hà Nội",
    "cls": "B",
    "price": 19,
    "area": 433,
    "serviceFee": 8,
    "floors": 22,
    "basement": 5,
    "elevators": 3,
    "ceiling": "3.0",
    "parking": "Ô tô + xe máy",
    "hours": "7:00 - 22:00 (T2-T7)",
    "handover": "Hoàn thiện cơ bản",
    "avail": 1,
    "views": 819,
    "featured": true,
    "img": 6,
    "amen": [
      "Camera giám sát",
      "Máy phát điện dự phòng",
      "Lễ tân chuyên nghiệp",
      "Thang máy tốc độ cao",
      "Hệ thống PCCC",
      "Khu vực ăn uống"
    ]
  },
  {
    "id": 19,
    "name": "Golden Park Tower II",
    "slug": "golden-park-tower-ii-nam-tu-liem",
    "district": "Nam Từ Liêm",
    "districtSlug": "nam-tu-liem",
    "street": "Trung Kính",
    "address": "52 Trung Kính, Nam Từ Liêm, Hà Nội",
    "cls": "B",
    "price": 26,
    "area": 558,
    "serviceFee": 8,
    "floors": 15,
    "basement": 4,
    "elevators": 4,
    "ceiling": "3.3",
    "parking": "Ô tô + xe máy",
    "hours": "7:00 - 22:00 (T2-T7)",
    "handover": "Hoàn thiện cơ bản",
    "avail": 0,
    "views": 131,
    "featured": true,
    "img": 1,
    "amen": [
      "Điều hòa trung tâm",
      "Hầm để xe",
      "Camera giám sát",
      "Hệ thống PCCC",
      "Lễ tân chuyên nghiệp",
      "Máy phát điện dự phòng"
    ]
  },
  {
    "id": 20,
    "name": "Indochina Hub II",
    "slug": "indochina-hub-ii-bac-tu-liem",
    "district": "Bắc Từ Liêm",
    "districtSlug": "bac-tu-liem",
    "street": "Trần Hưng Đạo",
    "address": "167 Trần Hưng Đạo, Bắc Từ Liêm, Hà Nội",
    "cls": "B",
    "price": 26,
    "area": 286,
    "serviceFee": 7,
    "floors": 20,
    "basement": 5,
    "elevators": 5,
    "ceiling": "3.2",
    "parking": "Ô tô + xe máy",
    "hours": "7:00 - 22:00 (T2-T7)",
    "handover": "Hoàn thiện cơ bản",
    "avail": 0,
    "views": 1643,
    "featured": true,
    "img": 2,
    "amen": [
      "An ninh 24/7",
      "Điều hòa trung tâm",
      "Lễ tân chuyên nghiệp",
      "Hệ thống PCCC",
      "Thang máy tốc độ cao",
      "Khu vực ăn uống"
    ]
  },
  {
    "id": 21,
    "name": "Lotus Office II",
    "slug": "lotus-office-ii-tay-ho",
    "district": "Tây Hồ",
    "districtSlug": "tay-ho",
    "street": "Duy Tân",
    "address": "139 Duy Tân, Tây Hồ, Hà Nội",
    "cls": "B",
    "price": 21,
    "area": 436,
    "serviceFee": 5,
    "floors": 30,
    "basement": 5,
    "elevators": 7,
    "ceiling": "2.9",
    "parking": "Xe máy",
    "hours": "7:00 - 22:00 (T2-T7)",
    "handover": "Có sẵn nội thất",
    "avail": 0,
    "views": 1957,
    "featured": false,
    "img": 3,
    "amen": [
      "Lễ tân chuyên nghiệp",
      "Điều hòa trung tâm",
      "Máy phát điện dự phòng",
      "Hầm để xe",
      "Khu vực ăn uống",
      "Thang máy tốc độ cao"
    ]
  },
  {
    "id": 22,
    "name": "Riverbank Tower II",
    "slug": "riverbank-tower-ii-long-bien",
    "district": "Long Biên",
    "districtSlug": "long-bien",
    "street": "Lý Thường Kiệt",
    "address": "32 Lý Thường Kiệt, Long Biên, Hà Nội",
    "cls": "A",
    "price": 34,
    "area": 215,
    "serviceFee": 7,
    "floors": 31,
    "basement": 3,
    "elevators": 8,
    "ceiling": "2.7",
    "parking": "Ô tô + xe máy",
    "hours": "7:00 - 22:00 (T2-T7)",
    "handover": "Bàn giao thô",
    "avail": 1,
    "views": 100,
    "featured": false,
    "img": 4,
    "amen": [
      "Điều hòa trung tâm",
      "Khu vực ăn uống",
      "Máy phát điện dự phòng",
      "Lễ tân chuyên nghiệp",
      "An ninh 24/7",
      "Hầm để xe"
    ]
  },
  {
    "id": 23,
    "name": "Emerald Building II",
    "slug": "emerald-building-ii-ha-dong",
    "district": "Hà Đông",
    "districtSlug": "ha-dong",
    "street": "Lê Đức Thọ",
    "address": "134 Lê Đức Thọ, Hà Đông, Hà Nội",
    "cls": "C",
    "price": 18,
    "area": 309,
    "serviceFee": 7,
    "floors": 21,
    "basement": 5,
    "elevators": 8,
    "ceiling": "3.3",
    "parking": "Ô tô riêng",
    "hours": "7:00 - 22:00 (T2-T7)",
    "handover": "Hoàn thiện cơ bản",
    "avail": 1,
    "views": 1413,
    "featured": true,
    "img": 5,
    "amen": [
      "Máy phát điện dự phòng",
      "An ninh 24/7",
      "Camera giám sát",
      "Hệ thống PCCC",
      "Lễ tân chuyên nghiệp",
      "Điều hòa trung tâm"
    ]
  },
  {
    "id": 24,
    "name": "Hanoi Trade Center II",
    "slug": "hanoi-trade-center-ii-hoang-mai",
    "district": "Hoàng Mai",
    "districtSlug": "hoang-mai",
    "street": "Liễu Giai",
    "address": "77 Liễu Giai, Hoàng Mai, Hà Nội",
    "cls": "C",
    "price": 16,
    "area": 171,
    "serviceFee": 4,
    "floors": 10,
    "basement": 2,
    "elevators": 3,
    "ceiling": "2.7",
    "parking": "Ô tô + xe máy",
    "hours": "7:00 - 22:00 (T2-T7)",
    "handover": "Có sẵn nội thất",
    "avail": 0,
    "views": 138,
    "featured": false,
    "img": 6,
    "amen": [
      "Hệ thống PCCC",
      "Camera giám sát",
      "Điều hòa trung tâm",
      "Lễ tân chuyên nghiệp",
      "An ninh 24/7",
      "Thang máy tốc độ cao"
    ]
  }
];

export function getOfficeBySlug(slug: string): Office | undefined {
  return OFFICES.find((o) => o.slug === slug);
}
export function officesByDistrict(districtSlug: string): Office[] {
  return OFFICES.filter((o) => o.districtSlug === districtSlug);
}
export function getDistrictBySlug(slug: string): District | undefined {
  return DISTRICTS.find((d) => d.slug === slug);
}

/* ===== Đường (street) ===== */
function slugify(s: string): string {
  return s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}
export function streetToSlug(name: string): string {
  return slugify(name);
}
export interface Street {
  name: string;
  slug: string;
  count: number;
}
export const STREETS: Street[] = (() => {
  const m = new Map<string, number>();
  for (const o of OFFICES) m.set(o.street, (m.get(o.street) ?? 0) + 1);
  return [...m.entries()]
    .map(([name, count]) => ({ name, slug: slugify(name), count }))
    .sort((a, b) => b.count - a.count);
})();
export function getStreetBySlug(slug: string): Street | undefined {
  return STREETS.find((s) => s.slug === slug);
}
export function officesByStreet(slug: string): Office[] {
  const st = getStreetBySlug(slug);
  return st ? OFFICES.filter((o) => o.street === st.name) : [];
}

/* ===== Loại văn phòng (office type) ===== */
export interface OfficeType {
  slug: string;
  name: string; // nhãn ngắn
  heading: string; // tiêu đề H1
  intro: string; // đoạn mô tả SEO
}
export const OFFICE_TYPES: OfficeType[] = [
  {
    slug: "hang-a",
    name: "Hạng A",
    heading: "Cho thuê văn phòng hạng A tại Hà Nội",
    intro:
      "Văn phòng hạng A là phân khúc cao cấp nhất: vị trí trung tâm, tiêu chuẩn kỹ thuật quốc tế, hệ thống quản lý vận hành chuyên nghiệp và dịch vụ tiện ích đầy đủ. Phù hợp với doanh nghiệp lớn, tập đoàn, văn phòng đại diện cần hình ảnh thương hiệu cao cấp.",
  },
  {
    slug: "hang-b",
    name: "Hạng B",
    heading: "Cho thuê văn phòng hạng B tại Hà Nội",
    intro:
      "Văn phòng hạng B cân bằng giữa chất lượng và chi phí: vị trí thuận tiện, tiêu chuẩn kỹ thuật tốt, giá thuê hợp lý. Là lựa chọn phổ biến nhất cho doanh nghiệp vừa và đang tăng trưởng tại Hà Nội.",
  },
  {
    slug: "hang-c",
    name: "Hạng C",
    heading: "Cho thuê văn phòng hạng C tại Hà Nội",
    intro:
      "Văn phòng hạng C có chi phí thuê tiết kiệm, phù hợp với doanh nghiệp nhỏ, startup và văn phòng quy mô gọn. Tối ưu ngân sách vận hành mà vẫn đảm bảo nhu cầu làm việc cơ bản.",
  },
  {
    slug: "gia-re",
    name: "Giá rẻ",
    heading: "Cho thuê văn phòng giá rẻ tại Hà Nội",
    intro:
      "Tổng hợp các văn phòng cho thuê giá tốt tại Hà Nội với mức giá hợp lý, phù hợp ngân sách của doanh nghiệp nhỏ và startup. HaNoioffice cập nhật liên tục các mặt bằng giá cạnh tranh theo từng khu vực.",
  },
  {
    slug: "tron-goi",
    name: "Trọn gói",
    heading: "Cho thuê văn phòng trọn gói tại Hà Nội",
    intro:
      "Văn phòng trọn gói (serviced office) đã trang bị sẵn nội thất, lễ tân, internet, dịch vụ vận hành — doanh nghiệp chỉ việc dọn vào làm việc ngay. Phù hợp văn phòng đại diện, công ty mới thành lập hoặc cần linh hoạt về thời hạn thuê.",
  },
  {
    slug: "nguyen-can",
    name: "Tòa nhà nguyên căn",
    heading: "Cho thuê tòa nhà văn phòng nguyên căn tại Hà Nội",
    intro:
      "Cho thuê nguyên căn tòa nhà văn phòng phù hợp với doanh nghiệp cần toàn quyền sử dụng, đặt trụ sở riêng, nhận diện thương hiệu độc lập và chủ động bố trí mặt bằng theo nhu cầu vận hành.",
  },
];
export function getTypeBySlug(slug: string): OfficeType | undefined {
  return OFFICE_TYPES.find((t) => t.slug === slug);
}
export function officesByType(slug: string): Office[] {
  switch (slug) {
    case "hang-a":
      return OFFICES.filter((o) => o.cls === "A");
    case "hang-b":
      return OFFICES.filter((o) => o.cls === "B");
    case "hang-c":
      return OFFICES.filter((o) => o.cls === "C");
    case "gia-re":
      return OFFICES.filter((o) => o.price <= 18);
    case "tron-goi":
      return OFFICES.filter((o) => o.avail === 1).slice(0, 9);
    case "nguyen-can":
      return [...OFFICES].sort((a, b) => b.area - a.area).slice(0, 9);
    default:
      return [];
  }
}
