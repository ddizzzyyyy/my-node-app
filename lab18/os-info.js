const os = require('os');

const GROUP = '477';

function formatUptime(seconds) {
  const totalSec = Math.floor(seconds);
  const hours = Math.floor(totalSec / 3600);
  const minutes = Math.floor((totalSec % 3600) / 60);
  const secs = totalSec % 60;
  return `${hours} ч ${minutes} мин ${secs} сек`;
}

const platform = os.platform();

let platformMessage;
if (platform === 'win32') {
  platformMessage = 'Вы работаете в Windows';
} else if (platform === 'linux') {
  platformMessage = 'Вы работаете в Linux';
} else if (platform === 'darwin') {
  platformMessage = 'Вы работаете в macOS';
} else {
  platformMessage = 'Неизвестная платформа';
}

console.log(`=== Информация о системе (группа ${GROUP}) ===`);
console.log(`Платформа: ${platform}`);
console.log(`Тип ОС: ${os.type()}`);
console.log(`Архитектура: ${os.arch()}`);
console.log(`Версия ОС: ${os.release()}`);
console.log(`Имя хоста: ${os.hostname()}`);
console.log(`Время работы: ${formatUptime(os.uptime())} (${Math.floor(os.uptime())} сек)`);
console.log(platformMessage);