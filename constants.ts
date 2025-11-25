import { GameItem } from './types';

// Danh sách đầy đủ các nguyên âm tiếng Việt (thường và hoa, có dấu) để dùng chung
export const VIETNAMESE_VOWELS = "aáàảãạăắằẳẵặâấầẩẫậeéèẻẽẹêếềểễệiíìỉĩịoóòỏõọôốồổỗộơớờởỡợuúùủũụưứừửữựyýỳỷỹỵAÁÀẢÃẠĂẮẰẲẴẶÂẤẦẨẪẬEÉÈẺẼẸÊẾỀỂỄỆIÍÌỈĨỊOÓÒỎÕỌÔỐỒỔỖỘƠỚỜỞỠỢUÚÙỦŨỤƯỨỪỬỮỰYÝỲỶỸỴ";

export const VIETNAMESE_PHONETIC_MAP: Record<string, string> = {
  "a": "a", "ă": "á", "â": "ớ", 
  "b": "bờ", "c": "cờ", "d": "dờ", "đ": "đờ", 
  "e": "e", "ê": "ê", 
  "g": "gờ", "h": "hờ", 
  "i": "i", 
  "k": "ca", "l": "lờ", "m": "mờ", "n": "nờ", 
  "o": "o", "ô": "ô", "ơ": "ơ", 
  "p": "pờ", "q": "cu", 
  "r": "rờ", "s": "sờ", "t": "tờ", 
  "u": "u", "ư": "ư", 
  "v": "vờ", "x": "xờ", "y": "y"
};

export const PRAISE_PHRASES = [
  "Bé thật giỏi quá, chúc mừng bé!",
  "Bé xứng đáng được điểm mười!",
  "Hoan hô, bé làm tốt lắm!",
  "Tuyệt vời, bé thông minh quá!",
  "Bé tìm đúng hết rồi, giỏi ghê!",
  "Quá xuất sắc, bé ơi!",
  "Bé của mẹ giỏi nhất trần đời!"
];

export const ENCOURAGE_PHRASES = [
  "Cố lên, bé sắp làm được rồi!",
  "Bé ơi, xíu nữa là được rồi!",
  "Không sao đâu, bé thử lại nhé!",
  "Bé nhìn kỹ lại chút nhé!",
  "Cố lên nào bé yêu!",
  "Sai một chút thôi, không sao cả!",
  "Bé bình tĩnh tìm lại nhé!"
];

export const VIETNAMESE_ALPHABET = [
  "a", "ă", "â", "b", "c", "d", "đ", 
  "e", "ê", "g", "h", "i", "k", "l", 
  "m", "n", "o", "ô", "ơ", "p", "q", 
  "r", "s", "t", "u", "ư", "v", "x", "y"
];

export const VIETNAMESE_SENTENCES = [
  "Học ăn học nói, học gói học mở",
  "Công cha như núi Thái Sơn",
  "Nghĩa mẹ như nước trong nguồn chảy ra",
  "Một con vịt xòe ra hai cái cánh",
  "Ba thương con vì con giống mẹ",
  "Mẹ thương con vì con giống ba",
  "Chị ngã em nâng",
  "Lá lành đùm lá rách",
  "Uống nước nhớ nguồn",
  "Ăn quả nhớ kẻ trồng cây",
  "Bầu ơi thương lấy bí cùng",
  "Tuy rằng khác giống nhưng chung một giàn",
  "Cái cò đi đón cơn mưa",
  "Tối tăm mù mịt ai đưa cò về",
  "Con cò bé bé, nó đậu cành tre",
  "Đi đến nơi, về đến chốn",
  "Trên kính dưới nhường",
  "Lời chào cao hơn mâm cỗ",
  "Học thầy không tày học bạn",
  "Gần mực thì đen, gần đèn thì sáng"
];

export const FUN_FACTS_DATA: Record<string, string[]> = {
  FRUIT: [
    "Dâu tây là loại quả duy nhất có hạt nằm bên ngoài đó bé!",
    "Một cây táo có thể sống tới 100 năm lận đó!",
    "Chuối cong cong vì chúng vươn mình về phía mặt trời.",
    "Dưa hấu có tới 92% là nước, ăn vào mát lắm!",
    "Quả cam chứa rất nhiều Vitamin C giúp bé khỏe mạnh.",
    "Quả Dừa có nước bên trong uống rất ngọt và mát.",
    "Sầu riêng có mùi rất đặc biệt, có người thích mê, có người lại sợ.",
    "Quả Thanh Long có hình giống như lửa của rồng vậy đó!",
    "Quả Mít là loại quả mọc trên cây lớn nhất thế giới.",
    "Ăn cà rốt giúp mắt bé sáng hơn đó nha (dù cà rốt là củ!)."
  ],
  COLOR: [
    "Màu đỏ là màu đầu tiên mà các em bé nhìn thấy đó!",
    "Màu xanh dương là màu được nhiều người yêu thích nhất thế giới.",
    "Cầu vồng có 7 màu rực rỡ: Đỏ, Cam, Vàng, Lục, Lam, Chàm, Tím.",
    "Màu hồng giúp tâm trạng chúng ta vui vẻ và nhẹ nhàng hơn.",
    "Màu trắng phản chiếu ánh sáng, còn màu đen hấp thụ ánh sáng.",
    "Khi trộn màu Vàng và Xanh Dương, ta sẽ được màu Xanh Lá cây.",
    "Màu Cam được đặt tên theo quả Cam đó bé!",
    "Màu Tím ngày xưa là màu của hoàng gia, vua chúa mới được dùng.",
    "Màu Vàng là màu sáng nhất mà mắt người có thể nhìn thấy.",
    "Màu Xanh Lá cây giúp mắt chúng ta thư giãn khi nhìn vào."
  ],
  ANIMAL: [
    "Con hươu cao cổ có cái lưỡi dài tới 50cm lận đó!",
    "Con voi là động vật trên cạn lớn nhất thế giới.",
    "Mèo dành 70% cuộc đời chỉ để ngủ thôi, bé đừng lười như mèo nhé!",
    "Cá vàng có trí nhớ ngắn hạn chỉ khoảng 3 giây thôi.",
    "Chó có khứu giác thính hơn con người gấp 40 lần.",
    "Con Ong phải bay đến hàng ngàn bông hoa mới làm được một giọt mật.",
    "Chim Cánh Cụt không biết bay nhưng bơi cực giỏi.",
    "Gấu Trúc dành gần như cả ngày chỉ để ăn trúc.",
    "Ngựa Vằn có những sọc đen trắng không con nào giống con nào cả.",
    "Con Thỏ rất thích ăn cà rốt và rau xanh."
  ],
  JOB: [
    "Bác sĩ dùng ống nghe để nghe nhịp tim 'thình thịch' của bé đó.",
    "Phi công phải học rất nhiều nút bấm để lái máy bay bay lên trời.",
    "Đầu bếp đội mũ cao để tóc không rơi vào thức ăn thơm ngon.",
    "Lính cứu hỏa mặc đồ dày để bảo vệ mình khỏi ngọn lửa nóng.",
    "Giáo viên giống như người mẹ thứ hai dạy bé điều hay lẽ phải.",
    "Chú Cảnh Sát giúp bắt kẻ xấu và giữ trật tự đường phố.",
    "Nông dân trồng lúa gạo và rau quả cho chúng ta ăn hàng ngày.",
    "Ca sĩ mang tiếng hát làm vui cho mọi người.",
    "Họa sĩ vẽ nên những bức tranh đầy màu sắc.",
    "Phi hành gia được bay ra ngoài vũ trụ ngắm các vì sao."
  ],
  HOUSE: [
    "Cái chổi giúp nhà cửa sạch bong kin kít.",
    "Tủ lạnh giống như một ngôi nhà băng giữ thức ăn luôn tươi.",
    "Đồng hồ có kim ngắn chỉ giờ và kim dài chỉ phút chạy đua với nhau.",
    "Cái gối mềm mại giúp bé có những giấc mơ đẹp.",
    "Cái gương có thể bắt chước mọi hành động của bé đó!",
    "Máy giặt quay tít thò lò để làm sạch quần áo bẩn.",
    "Cái quạt tạo ra gió mát cho bé ngủ ngon.",
    "Cái đèn giúp chúng ta nhìn thấy mọi vật khi trời tối.",
    "Cái ghế có 4 chân nhưng không biết đi đâu nhé!",
    "Cái tivi là cửa sổ thần kỳ chiếu bao nhiêu phim hoạt hình hay."
  ]
};

export const GAME_DATA_FRUITS: GameItem[] = [
  // --- LEVEL 1: QUẢ CƠ BẢN ---
  {
    id: 'apple',
    nameVi: 'Quả Táo',
    nameEn: 'Apple',
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/15/Red_Apple.jpg/320px-Red_Apple.jpg',
    color: 'bg-red-500'
  },
  {
    id: 'banana',
    nameVi: 'Quả Chuối',
    nameEn: 'Banana',
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/44/Bananas_white_background_DS.jpg/320px-Bananas_white_background_DS.jpg',
    color: 'bg-yellow-400'
  },
  {
    id: 'orange',
    nameVi: 'Quả Cam',
    nameEn: 'Orange',
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e3/Oranges_-_whole-halved-segment.jpg/330px-Oranges_-_whole-halved-segment.jpg',
    color: 'bg-orange-500'
  },
  {
    id: 'lemon',
    nameVi: 'Quả Chanh',
    nameEn: 'Lemon',
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e4/Lemon.jpg/320px-Lemon.jpg',
    color: 'bg-green-400'
  },
  {
    id: 'watermelon',
    nameVi: 'Dưa Hấu',
    nameEn: 'Watermelon',
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/40/Watermelons.jpg/320px-Watermelons.jpg',
    color: 'bg-green-600'
  },
  {
    id: 'grape',
    nameVi: 'Chùm Nho',
    nameEn: 'Grape',
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/bb/Table_grapes_on_white.jpg/320px-Table_grapes_on_white.jpg',
    color: 'bg-purple-600'
  },
  {
    id: 'strawberry',
    nameVi: 'Dâu Tây',
    nameEn: 'Strawberry',
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/4c/Garden_strawberry_%28Fragaria_%C3%97_ananassa%29_single2.jpg/320px-Garden_strawberry_%28Fragaria_%C3%97_ananassa%29_single2.jpg',
    color: 'bg-red-400'
  },
  {
    id: 'pineapple',
    nameVi: 'Quả Dứa',
    nameEn: 'Pineapple',
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/cb/Pineapple_and_cross_section.jpg/320px-Pineapple_and_cross_section.jpg',
    color: 'bg-yellow-500'
  },
  {
    id: 'mango',
    nameVi: 'Quả Xoài',
    nameEn: 'Mango',
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/90/Hapus_Mango.jpg/320px-Hapus_Mango.jpg',
    color: 'bg-yellow-600'
  },

  // --- LEVEL 2: QUẢ VIỆT NAM PHỔ BIẾN ---
  {
    id: 'dragonfruit',
    nameVi: 'Thanh Long',
    nameEn: 'Dragon Fruit',
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/43/Pitaya_cross_section_ed2.jpg/320px-Pitaya_cross_section_ed2.jpg',
    color: 'bg-pink-500'
  },
  {
    id: 'mangosteen',
    nameVi: 'Măng Cụt',
    nameEn: 'Mangosteen',
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/88/Fresh_mangosteen_fruit.jpg/330px-Fresh_mangosteen_fruit.jpg',
    color: 'bg-purple-800'
  },
  {
    id: 'rambutan',
    nameVi: 'Chôm Chôm',
    nameEn: 'Rambutan',
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/06/Rambutans_by_Muhammad_Mahdi_Karim.jpg/330px-Rambutans_by_Muhammad_Mahdi_Karim.jpg',
    color: 'bg-red-600'
  },
  {
    id: 'durian',
    nameVi: 'Sầu Riêng',
    nameEn: 'Durian',
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/bc/Durian_in_black.jpg/250px-Durian_in_black.jpg',
    color: 'bg-yellow-700'
  },
  {
    id: 'lychee',
    nameVi: 'Quả Vải',
    nameEn: 'Lychee',
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/46/Litchi_chinensis_Luc_Viatour.jpg/320px-Litchi_chinensis_Luc_Viatour.jpg',
    color: 'bg-red-500'
  },
  {
    id: 'longan',
    nameVi: 'Quả Nhãn',
    nameEn: 'Longan',
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/2d/Dimocarpus_longan_fruits.jpg/250px-Dimocarpus_longan_fruits.jpg',
    color: 'bg-yellow-800'
  },
  {
    id: 'starapple',
    nameVi: 'Vú Sữa',
    nameEn: 'Star Apple',
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e3/Chrysophyllum_cainito_CT2.jpg/320px-Chrysophyllum_cainito_CT2.jpg',
    color: 'bg-purple-400'
  },
  {
    id: 'custardapple',
    nameVi: 'Quả Na',
    nameEn: 'Custard Apple',
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/48/Sugar_apple_with_cross_section.jpg/250px-Sugar_apple_with_cross_section.jpg',
    color: 'bg-green-200'
  },
  {
    id: 'jackfruit',
    nameVi: 'Quả Mít',
    nameEn: 'Jackfruit',
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/ba/Jackfruit_hanging.JPG/320px-Jackfruit_hanging.JPG',
    color: 'bg-green-700'
  },
  {
    id: 'starfruit',
    nameVi: 'Quả Khế',
    nameEn: 'Starfruit',
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/b9/Starfruit.JPG/320px-Starfruit.JPG',
    color: 'bg-yellow-300'
  },

  // --- LEVEL 3: QUẢ KHÁC & NHẬP KHẨU ---
  {
    id: 'papaya',
    nameVi: 'Đu Đủ',
    nameEn: 'Papaya',
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/6b/Papaya_cross_section_BNC.jpg/320px-Papaya_cross_section_BNC.jpg',
    color: 'bg-orange-400'
  },
  {
    id: 'avocado',
    nameVi: 'Quả Bơ',
    nameEn: 'Avocado',
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c9/Avocado_Hass_-_single_and_halved.jpg/330px-Avocado_Hass_-_single_and_halved.jpg',
    color: 'bg-green-800'
  },
  {
    id: 'coconut',
    nameVi: 'Quả Dừa',
    nameEn: 'Coconut',
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/50/Coconut_4.jpg/330px-Coconut_4.jpg',
    color: 'bg-green-900'
  },
  {
    id: 'guava',
    nameVi: 'Quả Ổi',
    nameEn: 'Guava',
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/02/Guava_ID.jpg/320px-Guava_ID.jpg',
    color: 'bg-green-300'
  },
  {
    id: 'passionfruit',
    nameVi: 'Chanh Leo',
    nameEn: 'Passion Fruit',
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/21/Passion_fruit_red.jpg/320px-Passion_fruit_red.jpg',
    color: 'bg-purple-900'
  },
  {
    id: 'pear',
    nameVi: 'Quả Lê',
    nameEn: 'Pear',
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/cf/Pears.jpg/320px-Pears.jpg',
    color: 'bg-yellow-100'
  },
  {
    id: 'peach',
    nameVi: 'Quả Đào',
    nameEn: 'Peach',
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/9e/Autumn_Red_peaches.jpg/320px-Autumn_Red_peaches.jpg',
    color: 'bg-pink-300'
  },
  {
    id: 'plum',
    nameVi: 'Quả Mận',
    nameEn: 'Plum',
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/ec/Plums_African_Rose_-_whole%2C_halved_and_slice.jpg/250px-Plums_African_Rose_-_whole%2C_halved_and_slice.jpg',
    color: 'bg-purple-700'
  },
  {
    id: 'kiwi',
    nameVi: 'Kiwi',
    nameEn: 'Kiwi',
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/b8/Kiwi_%28Actinidia_chinensis%29_1_Luc_Viatour.jpg/320px-Kiwi_%28Actinidia_chinensis%29_1_Luc_Viatour.jpg',
    color: 'bg-green-600'
  },
  {
    id: 'persimmon',
    nameVi: 'Quả Hồng',
    nameEn: 'Persimmon',
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/97/Persimmon-oliv2.jpg/330px-Persimmon-oliv2.jpg',
    color: 'bg-orange-600'
  }
];

export const GAME_DATA_COLORS: GameItem[] = [
  // --- CÁC MÀU CƠ BẢN ---
  {
    id: 'red',
    nameVi: 'Màu Đỏ',
    nameEn: 'Red',
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e1/Red_Ochre.jpg/320px-Red_Ochre.jpg', 
    color: 'bg-red-500'
  },
  {
    id: 'yellow',
    nameVi: 'Màu Vàng',
    nameEn: 'Yellow',
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/1a/Turmeric_powder_01.jpg/320px-Turmeric_powder_01.jpg',
    color: 'bg-yellow-400'
  },
  {
    id: 'blue',
    nameVi: 'Xanh Dương',
    nameEn: 'Blue',
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/87/Ultramarin_pigment.jpg/320px-Ultramarin_pigment.jpg',
    color: 'bg-blue-600'
  },
  {
    id: 'green',
    nameVi: 'Xanh Lá',
    nameEn: 'Green',
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/22/Chromium%28III%29_oxide_sample.jpg/320px-Chromium%28III%29_oxide_sample.jpg',
    color: 'bg-green-500'
  },
  {
    id: 'orange',
    nameVi: 'Màu Cam',
    nameEn: 'Orange',
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/7b/Sunset_Yellow_FCF.jpg/320px-Sunset_Yellow_FCF.jpg',
    color: 'bg-orange-500'
  },
  {
    id: 'purple',
    nameVi: 'Màu Tím',
    nameEn: 'Purple',
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/d/d7/Manganese_violet_pigment.jpg/320px-Manganese_violet_pigment.jpg',
    color: 'bg-purple-600'
  },
  {
    id: 'pink',
    nameVi: 'Màu Hồng',
    nameEn: 'Pink',
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/f/f3/Holi_Pink.jpg/320px-Holi_Pink.jpg',
    color: 'bg-pink-400'
  },
  {
    id: 'black',
    nameVi: 'Màu Đen',
    nameEn: 'Black',
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/19/Activated_Carbon.jpg/320px-Activated_Carbon.jpg',
    color: 'bg-gray-900'
  },
  {
    id: 'white',
    nameVi: 'Màu Trắng',
    nameEn: 'White',
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/f/f8/Titanium%28IV%29_oxide_powder.jpg/320px-Titanium%28IV%29_oxide_powder.jpg',
    color: 'bg-white'
  },
  {
    id: 'brown',
    nameVi: 'Màu Nâu',
    nameEn: 'Brown',
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/af/Cocoa_powder_and_scoop.jpg/320px-Cocoa_powder_and_scoop.jpg',
    color: 'bg-yellow-900'
  },
  {
    id: 'gray',
    nameVi: 'Màu Xám',
    nameEn: 'Gray',
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/25/Zinc_powder.jpg/320px-Zinc_powder.jpg',
    color: 'bg-gray-500'
  },
  {
    id: 'indigo',
    nameVi: 'Màu Chàm',
    nameEn: 'Indigo',
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/f/f6/Indigo_plant_extract_sample.jpg/320px-Indigo_plant_extract_sample.jpg',
    color: 'bg-indigo-700'
  },
  // --- CÁC MÀU BỔ SUNG (CHO ĐỦ SỐ LƯỢNG LEVEL) ---
  {
    id: 'cyan',
    nameVi: 'Xanh Lơ',
    nameEn: 'Cyan',
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/25/Cyan_color_swatch.png/320px-Cyan_color_swatch.png',
    color: 'bg-cyan-400'
  },
  {
    id: 'lime',
    nameVi: 'Xanh Nõn Chuối',
    nameEn: 'Lime',
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/8b/Guignet%27s_green_pigment.jpg/320px-Guignet%27s_green_pigment.jpg',
    color: 'bg-lime-400'
  },
  {
    id: 'gold',
    nameVi: 'Vàng Kim',
    nameEn: 'Gold',
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/d/da/Gold_crystals.jpg/320px-Gold_crystals.jpg',
    color: 'bg-yellow-300'
  },
  {
    id: 'silver',
    nameVi: 'Màu Bạc',
    nameEn: 'Silver',
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/55/Silver_crystal.jpg/320px-Silver_crystal.jpg',
    color: 'bg-slate-300'
  },
  {
    id: 'turquoise',
    nameVi: 'Xanh Ngọc',
    nameEn: 'Turquoise',
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/14/Copper_sulfate.jpg/320px-Copper_sulfate.jpg',
    color: 'bg-teal-400'
  },
  {
    id: 'beige',
    nameVi: 'Màu Kem',
    nameEn: 'Beige',
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/d/d4/Latte_macchiato_with_coffee_beans.jpg/320px-Latte_macchiato_with_coffee_beans.jpg',
    color: 'bg-orange-100'
  },
  {
    id: 'magenta',
    nameVi: 'Hồng Đậm',
    nameEn: 'Magenta',
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/73/Rubin_in_Zoisit.jpg/320px-Rubin_in_Zoisit.jpg',
    color: 'bg-pink-700'
  },
  {
    id: 'olive',
    nameVi: 'Xanh Rêu',
    nameEn: 'Olive',
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/75/Green_earth_pigment.jpg/320px-Green_earth_pigment.jpg',
    color: 'bg-lime-800'
  },
  {
    id: 'navy',
    nameVi: 'Xanh Than',
    nameEn: 'Navy',
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/f/ff/Solid_blue.svg/320px-Solid_blue.svg.png',
    color: 'bg-blue-900'
  },
  {
    id: 'bronze',
    nameVi: 'Màu Đồng',
    nameEn: 'Bronze',
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/90/Bronze_powder_01.jpg/320px-Bronze_powder_01.jpg',
    color: 'bg-amber-800'
  },
  {
    id: 'maroon',
    nameVi: 'Đỏ Đô',
    nameEn: 'Maroon',
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5f/Red_ochre_pigment.jpg/320px-Red_ochre_pigment.jpg',
    color: 'bg-red-900'
  }
];

export const GAME_DATA_ANIMALS: GameItem[] = [
    // --- VẬT NUÔI ---
    {
      id: 'dog',
      nameVi: 'Con Chó',
      nameEn: 'Dog',
      imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c0/Golden_Retriever_with_tennis_ball.jpg/320px-Golden_Retriever_with_tennis_ball.jpg',
      color: 'bg-yellow-500'
    },
    {
      id: 'cat',
      nameVi: 'Con Mèo',
      nameEn: 'Cat',
      imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3a/Cat03.jpg/320px-Cat03.jpg',
      color: 'bg-orange-300'
    },
    {
      id: 'chicken',
      nameVi: 'Con Gà',
      nameEn: 'Chicken',
      imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/84/Male_and_female_chicken_sitting_together.jpg/320px-Male_and_female_chicken_sitting_together.jpg',
      color: 'bg-yellow-600'
    },
    {
      id: 'duck',
      nameVi: 'Con Vịt',
      nameEn: 'Duck',
      imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/bf/Bucephala-albeola-010.jpg/320px-Bucephala-albeola-010.jpg',
      color: 'bg-white'
    },
    {
      id: 'pig',
      nameVi: 'Con Lợn',
      nameEn: 'Pig',
      imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/00/Pig_in_garden.jpg/320px-Pig_in_garden.jpg',
      color: 'bg-pink-300'
    },
    {
      id: 'cow',
      nameVi: 'Con Bò',
      nameEn: 'Cow',
      imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/0c/Cow_female_black_white.jpg/320px-Cow_female_black_white.jpg',
      color: 'bg-stone-400'
    },
    {
      id: 'buffalo',
      nameVi: 'Con Trâu',
      nameEn: 'Buffalo',
      imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/8e/Water_Buffalo_at_Gokarna.jpg/320px-Water_Buffalo_at_Gokarna.jpg',
      color: 'bg-stone-600'
    },
    {
      id: 'rabbit',
      nameVi: 'Con Thỏ',
      nameEn: 'Rabbit',
      imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/1f/Oryctolagus_cuniculus_Rcdo.jpg/320px-Oryctolagus_cuniculus_Rcdo.jpg',
      color: 'bg-gray-200'
    },
    {
      id: 'goat',
      nameVi: 'Con Dê',
      nameEn: 'Goat',
      imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/b2/Hausziege_04.jpg/320px-Hausziege_04.jpg',
      color: 'bg-stone-200'
    },
    {
      id: 'horse',
      nameVi: 'Con Ngựa',
      nameEn: 'Horse',
      imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a2/Biandintz_eta_zaldiak_-_modified2.jpg/320px-Biandintz_eta_zaldiak_-_modified2.jpg',
      color: 'bg-amber-700'
    },
    {
      id: 'sheep',
      nameVi: 'Con Cừu',
      nameEn: 'Sheep',
      imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/2c/Flock_of_sheep.jpg/320px-Flock_of_sheep.jpg',
      color: 'bg-gray-100'
    },
    {
      id: 'mouse',
      nameVi: 'Con Chuột',
      nameEn: 'Mouse',
      imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/0d/%D0%9C%D1%8B%D1%88%D1%8C_2.jpg/320px-%D0%9C%D1%8B%D1%88%D1%8C_2.jpg',
      color: 'bg-gray-400'
    },
    // --- ĐỘNG VẬT HOANG DÃ / SỞ THÚ ---
    {
        id: 'elephant',
        nameVi: 'Con Voi',
        nameEn: 'Elephant',
        imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/37/African_Bush_Elephant.jpg/320px-African_Bush_Elephant.jpg',
        color: 'bg-gray-600'
    },
    {
        id: 'tiger',
        nameVi: 'Con Hổ',
        nameEn: 'Tiger',
        imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3f/Walking_tiger_female.jpg/320px-Walking_tiger_female.jpg',
        color: 'bg-orange-600'
    },
    {
        id: 'lion',
        nameVi: 'Sư Tử',
        nameEn: 'Lion',
        imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/73/Lion_waiting_in_Namibia.jpg/320px-Lion_waiting_in_Namibia.jpg',
        color: 'bg-yellow-700'
    },
    {
        id: 'monkey',
        nameVi: 'Con Khỉ',
        nameEn: 'Monkey',
        imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/43/Bonnet_macaque_%28Macaca_radiata%29_Photograph_By_Shantanu_Kuveskar.jpg/320px-Bonnet_macaque_%28Macaca_radiata%29_Photograph_By_Shantanu_Kuveskar.jpg',
        color: 'bg-amber-600'
    },
    {
        id: 'giraffe',
        nameVi: 'Hươu Cao Cổ',
        nameEn: 'Giraffe',
        imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/9e/Giraffe_Mikumi_National_Park.jpg/320px-Giraffe_Mikumi_National_Park.jpg',
        color: 'bg-yellow-500'
    },
    {
        id: 'zebra',
        nameVi: 'Ngựa Vằn',
        nameEn: 'Zebra',
        imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e3/Zebra_Botswana_edit02.jpg/320px-Zebra_Botswana_edit02.jpg',
        color: 'bg-slate-800'
    },
    {
        id: 'panda',
        nameVi: 'Gấu Trúc',
        nameEn: 'Panda',
        imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/0f/Grosser_Panda.JPG/320px-Grosser_Panda.JPG',
        color: 'bg-slate-900'
    },
    {
        id: 'bear',
        nameVi: 'Con Gấu',
        nameEn: 'Bear',
        imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/71/2010-kodiak-bear-1.jpg/320px-2010-kodiak-bear-1.jpg',
        color: 'bg-stone-800'
    },
    {
        id: 'goldfish',
        nameVi: 'Cá Vàng',
        nameEn: 'Goldfish',
        imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/25/Goldfish_pic.jpg/320px-Goldfish_pic.jpg',
        color: 'bg-orange-400'
    },
    {
        id: 'bee',
        nameVi: 'Con Ong',
        nameEn: 'Bee',
        imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/4d/Apis_mellifera_Western_honey_bee.jpg/320px-Apis_mellifera_Western_honey_bee.jpg',
        color: 'bg-yellow-500'
    },
    {
        id: 'butterfly',
        nameVi: 'Con Bướm',
        nameEn: 'Butterfly',
        imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3d/Monarch_In_May.jpg/320px-Monarch_In_May.jpg',
        color: 'bg-orange-500'
    },
    {
        id: 'penguin',
        nameVi: 'Chim Cánh Cụt',
        nameEn: 'Penguin',
        imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/08/South_Shetland-2016-Deception_Island%E2%80%93Chinstrap_penguin_%28Pygoscelis_antarctica%29_04.jpg/320px-South_Shetland-2016-Deception_Island%E2%80%93Chinstrap_penguin_%28Pygoscelis_antarctica%29_04.jpg',
        color: 'bg-gray-800'
    }
];

export const GAME_DATA_JOBS: GameItem[] = [
    { id: 'doctor', nameVi: 'Bác Sĩ', nameEn: 'Doctor', imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/81/Female_Doctor_Consultation_%28cropped%29.jpg/320px-Female_Doctor_Consultation_%28cropped%29.jpg', color: 'bg-blue-100' },
    { id: 'teacher', nameVi: 'Giáo Viên', nameEn: 'Teacher', imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/d/d8/High_School_Teachers_and_Students_in_Class_06.jpg/320px-High_School_Teachers_and_Students_in_Class_06.jpg', color: 'bg-yellow-100' },
    { id: 'police', nameVi: 'Cảnh Sát', nameEn: 'Police Officer', imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/d/d7/Policeman_asking_a_driver_to_pull_over_his_car.jpg/320px-Policeman_asking_a_driver_to_pull_over_his_car.jpg', color: 'bg-green-100' },
    { id: 'firefighter', nameVi: 'Lính Cứu Hỏa', nameEn: 'Firefighter', imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/4c/Firefighter_training_2009.jpg/320px-Firefighter_training_2009.jpg', color: 'bg-red-100' },
    { id: 'farmer', nameVi: 'Nông Dân', nameEn: 'Farmer', imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/27/Farmer_plowing_in_Fahrenwalde%2C_Mecklenburg-Vorpommern%2C_Germany.jpg/320px-Farmer_plowing_in_Fahrenwalde%2C_Mecklenburg-Vorpommern%2C_Germany.jpg', color: 'bg-amber-100' },
    { id: 'chef', nameVi: 'Đầu Bếp', nameEn: 'Chef', imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/69/Chef_Bryan_Voltaggio_-_Top_Chef.jpg/320px-Chef_Bryan_Voltaggio_-_Top_Chef.jpg', color: 'bg-gray-100' },
    { id: 'pilot', nameVi: 'Phi Công', nameEn: 'Pilot', imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/cf/Cpt_Willy_Hameister.jpg/320px-Cpt_Willy_Hameister.jpg', color: 'bg-blue-200' },
    { id: 'astronaut', nameVi: 'Phi Hành Gia', nameEn: 'Astronaut', imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/eb/AS11-40-5903_%2821958999866%29.jpg/320px-AS11-40-5903_%2821958999866%29.jpg', color: 'bg-slate-200' },
    { id: 'singer', nameVi: 'Ca Sĩ', nameEn: 'Singer', imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/91/Taylor_Swift_The_Eras_Tour_Arlington_TX_04012023_21_%28cropped%29.jpg/320px-Taylor_Swift_The_Eras_Tour_Arlington_TX_04012023_21_%28cropped%29.jpg', color: 'bg-pink-100' },
    { id: 'painter', nameVi: 'Họa Sĩ', nameEn: 'Painter', imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/05/Claude_Monet_1899_Nadar_crop.jpg/320px-Claude_Monet_1899_Nadar_crop.jpg', color: 'bg-purple-100' },
    { id: 'mechanic', nameVi: 'Thợ Cơ Khí', nameEn: 'Mechanic', imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/67/Mechanic_at_work_-_geograph.org.uk_-_1033996.jpg/320px-Mechanic_at_work_-_geograph.org.uk_-_1033996.jpg', color: 'bg-gray-300' },
    { id: 'nurse', nameVi: 'Y Tá', nameEn: 'Nurse', imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/f/f6/US_Navy_030403-N-5027S-001_Navy_Nurse_Lt._j.g._Thuy_Ngyen%2C_from_San_Jose%2C_Calif.%2C_checks_the_status_of_one_of_her_patients_in_the_Intensive_Care_Unit_%28ICU%29_aboard_USNS_Comfort_%28T-AH_20%29.jpg/320px-Image.jpg', color: 'bg-blue-50' },
    { id: 'soldier', nameVi: 'Bộ Đội', nameEn: 'Soldier', imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/b3/Army_Special_Forces_Soldier_crouches.jpg/320px-Army_Special_Forces_Soldier_crouches.jpg', color: 'bg-green-300' },
    { id: 'driver', nameVi: 'Tài Xế', nameEn: 'Driver', imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3e/Bus_driver_in_London.jpg/320px-Bus_driver_in_London.jpg', color: 'bg-cyan-100' },
    { id: 'scientist', nameVi: 'Nhà Khoa Học', nameEn: 'Scientist', imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/77/Laboratory_science_skidmore_college.jpg/320px-Laboratory_science_skidmore_college.jpg', color: 'bg-teal-100' },
    { id: 'dentist', nameVi: 'Nha Sĩ', nameEn: 'Dentist', imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/18/Dentistry.jpg/320px-Dentistry.jpg', color: 'bg-blue-200' },
    { id: 'vet', nameVi: 'Bác Sĩ Thú Y', nameEn: 'Veterinarian', imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e0/Veterinarian_and_Super_Dog_Max.jpg/320px-Veterinarian_and_Super_Dog_Max.jpg', color: 'bg-green-200' },
    { id: 'postman', nameVi: 'Người Đưa Thư', nameEn: 'Postman', imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/22/Postman_with_Pram_-_geograph.org.uk_-_658822.jpg/320px-Postman_with_Pram_-_geograph.org.uk_-_658822.jpg', color: 'bg-orange-100' },
    { id: 'barber', nameVi: 'Thợ Cắt Tóc', nameEn: 'Barber', imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/ad/Barbershop_haircut.jpg/320px-Barbershop_haircut.jpg', color: 'bg-red-50' },
    { id: 'engineer', nameVi: 'Kỹ Sư', nameEn: 'Engineer', imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/d/d4/Female_Engineer_working_in_a_clean_room.jpg/320px-Female_Engineer_working_in_a_clean_room.jpg', color: 'bg-indigo-100' },
    { id: 'architect', nameVi: 'Kiến Trúc Sư', nameEn: 'Architect', imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/66/Architect_at_drawing_board.jpg/320px-Architect_at_drawing_board.jpg', color: 'bg-stone-200' },
    { id: 'photographer', nameVi: 'Nhiếp Ảnh Gia', nameEn: 'Photographer', imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/52/Photographer_in_action.jpg/320px-Photographer_in_action.jpg', color: 'bg-gray-500' },
    { id: 'baker', nameVi: 'Thợ Làm Bánh', nameEn: 'Baker', imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/87/Baker_working_at_the_wood-fired_oven.jpg/320px-Baker_working_at_the_wood-fired_oven.jpg', color: 'bg-orange-50' },
    { id: 'judge', nameVi: 'Thẩm Phán', nameEn: 'Judge', imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/82/Judge_gavel.jpg/320px-Judge_gavel.jpg', color: 'bg-stone-800' },
    { id: 'soccerplayer', nameVi: 'Cầu Thủ', nameEn: 'Soccer Player', imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/d/d3/Soccerball.svg/320px-Soccerball.svg.png', color: 'bg-emerald-100' },
    { id: 'dancer', nameVi: 'Vũ Công', nameEn: 'Dancer', imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/38/Two_dancers.jpg/320px-Two_dancers.jpg', color: 'bg-fuchsia-100' },
];

export const GAME_DATA_HOUSE: GameItem[] = [
    { id: 'chair', nameVi: 'Cái Ghế', nameEn: 'Chair', imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c6/Set_of_four_side_chairs_MET_DP110780.jpg/320px-Set_of_four_side_chairs_MET_DP110780.jpg', color: 'bg-amber-200' },
    { id: 'table', nameVi: 'Cái Bàn', nameEn: 'Table', imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/32/Table_MET_DP105342.jpg/320px-Table_MET_DP105342.jpg', color: 'bg-amber-600' },
    { id: 'bed', nameVi: 'Cái Giường', nameEn: 'Bed', imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/89/Bed_MET_DP218456.jpg/320px-Bed_MET_DP218456.jpg', color: 'bg-blue-100' },
    { id: 'lamp', nameVi: 'Cái Đèn', nameEn: 'Lamp', imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/8c/Table_lamp_MET_DP110826.jpg/320px-Table_lamp_MET_DP110826.jpg', color: 'bg-yellow-100' },
    { id: 'fan', nameVi: 'Cái Quạt', nameEn: 'Fan', imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/1e/Electric_Fan.jpg/320px-Electric_Fan.jpg', color: 'bg-gray-200' },
    { id: 'tv', nameVi: 'Ti Vi', nameEn: 'Television', imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/98/Wide_Screen_LCD.svg/320px-Wide_Screen_LCD.svg.png', color: 'bg-black' },
    { id: 'fridge', nameVi: 'Tủ Lạnh', nameEn: 'Fridge', imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/23/Refrigerator_fridge_open_01.jpg/320px-Refrigerator_fridge_open_01.jpg', color: 'bg-gray-100' },
    { id: 'clock', nameVi: 'Đồng Hồ', nameEn: 'Clock', imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/b8/Clock_face.svg/320px-Clock_face.svg.png', color: 'bg-white' },
    { id: 'cup', nameVi: 'Cái Cốc', nameEn: 'Cup', imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c5/White_Mug.jpg/320px-White_Mug.jpg', color: 'bg-blue-50' },
    { id: 'bowl', nameVi: 'Cái Bát', nameEn: 'Bowl', imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/f/f9/Bowl_MET_DP150244.jpg/320px-Bowl_MET_DP150244.jpg', color: 'bg-orange-50' },
    { id: 'spoon', nameVi: 'Cái Thìa', nameEn: 'Spoon', imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/f/f0/Spoon_MET_DP230867.jpg/320px-Spoon_MET_DP230867.jpg', color: 'bg-gray-300' },
    { id: 'fork', nameVi: 'Cái Dĩa', nameEn: 'Fork', imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e3/Fork_MET_DP230864.jpg/320px-Fork_MET_DP230864.jpg', color: 'bg-gray-300' },
    { id: 'knife', nameVi: 'Con Dao', nameEn: 'Knife', imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/6b/Knife_MET_DP117627.jpg/320px-Knife_MET_DP117627.jpg', color: 'bg-gray-400' },
    { id: 'pot', nameVi: 'Cái Nồi', nameEn: 'Pot', imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c7/Cooking_pot.jpg/320px-Cooking_pot.jpg', color: 'bg-stone-500' },
    { id: 'pan', nameVi: 'Cái Chảo', nameEn: 'Pan', imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/4b/Frying_pan_with_glass_lid.jpg/320px-Frying_pan_with_glass_lid.jpg', color: 'bg-stone-600' },
    { id: 'broom', nameVi: 'Cái Chổi', nameEn: 'Broom', imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/42/Broom_icon.svg/320px-Broom_icon.svg.png', color: 'bg-yellow-600' },
    { id: 'pillow', nameVi: 'Cái Gối', nameEn: 'Pillow', imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/8d/Pillow.jpg/320px-Pillow.jpg', color: 'bg-white' },
    { id: 'mirror', nameVi: 'Cái Gương', nameEn: 'Mirror', imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/d/d3/Mirror_MET_DP218464.jpg/320px-Mirror_MET_DP218464.jpg', color: 'bg-blue-50' },
    { id: 'soap', nameVi: 'Xà Phòng', nameEn: 'Soap', imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/b0/Savon_de_Marseille_et_lavande.jpg/320px-Savon_de_Marseille_et_lavande.jpg', color: 'bg-purple-100' },
    { id: 'towel', nameVi: 'Khăn Tắm', nameEn: 'Towel', imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/77/Towels.jpg/320px-Towels.jpg', color: 'bg-pink-100' },
    { id: 'toothbrush', nameVi: 'Bàn Chải', nameEn: 'Toothbrush', imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/46/Toothbrush_01.jpg/320px-Toothbrush_01.jpg', color: 'bg-blue-400' },
    { id: 'comb', nameVi: 'Cái Lược', nameEn: 'Comb', imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/b5/Comb_01.jpg/320px-Comb_01.jpg', color: 'bg-amber-900' },
    { id: 'scissors', nameVi: 'Cái Kéo', nameEn: 'Scissors', imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/97/Scissors_image.jpg/320px-Scissors_image.jpg', color: 'bg-gray-500' },
    { id: 'phone', nameVi: 'Điện Thoại', nameEn: 'Telephone', imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/30/Telephone_MET_DP164924.jpg/320px-Telephone_MET_DP164924.jpg', color: 'bg-black' },
    { id: 'computer', nameVi: 'Máy Tính', nameEn: 'Computer', imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/d/d7/Desktop_computer_clipart_-_Yellow_theme.svg/320px-Desktop_computer_clipart_-_Yellow_theme.svg.png', color: 'bg-gray-200' },
    { id: 'washingmachine', nameVi: 'Máy Giặt', nameEn: 'Washing Machine', imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a2/Washing_machine_icon.svg/320px-Washing_machine_icon.svg.png', color: 'bg-white' }
];