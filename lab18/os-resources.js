const os = require('os');

const GROUP = '477';
const GB = 1024 ** 3;
const simulateLowMem = process.argv.includes('--low-mem');

const cpus = os.cpus();
const avgSpeed = cpus.length
  ? Math.round(cpus.reduce((sum, cpu) => sum + cpu.speed, 0) / cpus.length)
  : 0;

console.log('=== Информация о процессоре ===');
console.log(`Количество логических ядер: ${cpus.length}`);
console.log(`Модель процессора: ${cpus[0] ? cpus[0].model : 'Н/Д'}`);
cpus.forEach((cpu, idx) => {
  console.log(`  Ядро #${idx + 1}: ${cpu.speed} МГц`);
});
console.log(`Средняя частота: ${avgSpeed} МГц`);

const totalMem = os.totalmem();
const freeMem = simulateLowMem ? Math.floor(totalMem * 0.1) : os.freemem();
const usedMem = totalMem - freeMem;
const freePercent = (freeMem / totalMem) * 100;
const usedPercent = (usedMem / totalMem) * 100;

console.log('=== Информация о памяти ===');
console.log(`Общий объём: ${(totalMem / GB).toFixed(2)} ГБ`);
console.log(`Свободно: ${(freeMem / GB).toFixed(2)} ГБ`);
console.log(`Использовано: ${(usedMem / GB).toFixed(2)} ГБ (${usedPercent.toFixed(1)}%)`);
console.log(`Группа: ${GROUP}`);

if (freePercent < 20) {
  console.log(`ВНИМАНИЕ [${GROUP}]: мало свободной памяти (${freePercent.toFixed(1)}%)!`);
} else {
  console.log('Память в норме');
}

console.log('=== Средняя загрузка системы (loadavg) ===');
if (os.platform() === 'win32') {
  console.log('В Windows os.loadavg() недоступна (возвращает [0, 0, 0]):', os.loadavg());
} else {
  console.log('Загрузка (1, 5, 15 мин):', os.loadavg().map((v) => v.toFixed(2)));
}