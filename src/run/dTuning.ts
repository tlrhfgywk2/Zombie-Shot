// 설계 1.0의 기준선. 비교 도구는 별도 프로세스에서 dTuning의 한 항목만 교체한다.
export const dBaseline = Object.freeze({
  interrupt: 80, tightPair: 3, subtraction: 3, galeHp: 162, galeTile: 7, skydancerTile: 8, drainTile: 6, counterScale: 1,
  openingLeap: 10, openingPrep: 2,
});

// 5·6턴 한 쌍에만 허용량 1발을 더한다. 7턴부터는 다시 기준 한도를 쓴다.
export const dTuning: Record<keyof typeof dBaseline, number> = { ...dBaseline, tightPair: 4 };
