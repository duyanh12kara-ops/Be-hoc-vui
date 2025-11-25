
import { FUN_FACTS_DATA } from '../constants';
import { GameMode } from '../types';

export const generateCheerMessage = async (itemName: string): Promise<string> => {
  // Trả về một câu chúc mừng ngẫu nhiên kết hợp với tên vật phẩm
  const templates = [
    `Bé tìm đúng ${itemName} rồi!`,
    `${itemName}! Bé giỏi quá!`,
    `Hoan hô! Chính là ${itemName}!`,
    `Tuyệt vời! ${itemName} đây rồi!`,
    `Đúng rồi! Bé thông minh quá!`,
    `Yeah! ${itemName} xinh quá!`,
    `Bé siêu quá! Tìm ra ${itemName} rồi!`
  ];
  return templates[Math.floor(Math.random() * templates.length)];
};

export const generateFunFact = async (gameMode: GameMode): Promise<string> => {
    // Lấy dữ liệu Fun Fact dựa trên chế độ chơi
    const facts = FUN_FACTS_DATA[gameMode] || FUN_FACTS_DATA['FRUIT'];
    // Trả về một fact ngẫu nhiên
    return facts[Math.floor(Math.random() * facts.length)];
};
