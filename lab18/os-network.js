const os = require('os');

const GROUP = '477';

function maskMac(mac) {
  if (!mac || mac === '00:00:00:00:00:00') return '00:00:00:**:**:**';
  const parts = mac.split(':');
  if (parts.length !== 6) return mac;
  return `${parts[0]}:${parts[1]}:${parts[2]}:**:**:**`;
}

const interfaces = os.networkInterfaces();
const ifaceNames = Object.keys(interfaces);

let primaryInterface = null;

console.log('=== Сетевые интерфейсы ===');
for (const name of ifaceNames) {
  const list = interfaces[name] || [];
  for (const addr of list) {
    const isInternal = addr.internal;
    if (!primaryInterface && addr.family === 'IPv4' && !isInternal) {
      primaryInterface = { name, address: addr.address };
    }
    console.log(`Интерфейс: ${name}`);
    console.log(`  Семейство: ${addr.family}`);
    console.log(`  IP: ${addr.address}`);
    console.log(`  MAC: ${maskMac(addr.mac)}`);
    console.log(`  Внутренний: ${isInternal ? 'да' : 'нет'}`);
  }
}

console.log(`Всего интерфейсов: ${ifaceNames.length}`);
if (primaryInterface) {
  console.log(`Основной интерфейс: ${primaryInterface.name} (${primaryInterface.address})`);
} else {
  console.log('Основной внешний IPv4-интерфейс не найден');
}

const userInfo = os.userInfo();
const isRoot = userInfo.uid === 0;

console.log('=== Информация о пользователе ===');
console.log(`Имя пользователя: ${userInfo.username}`);
console.log(`UID: ${userInfo.uid}`);
console.log(`GID: ${userInfo.gid}`);
console.log(`Домашняя директория: ${userInfo.homedir}`);
console.log(`Оболочка по умолчанию: ${userInfo.shell || 'не задана (Windows)'}`);
console.log(`Группа: ${GROUP}`);
console.log(`Проверка root: ${isRoot ? 'да (root)' : 'нет'}`);