// 기준과 동결본을 같은 평가기로 실행한다. 실행 폴더는 결과를 교체해도 되는 별도 경로를 쓴다.
import { execFileSync } from 'node:child_process';
import { join } from 'node:path';

const [output = 'audit.local/reproduction', before = '58c1a07053b0d8c4677475a0e5f819ecb3211ff5',
  after = '76104bc93b2f5d119494aa477d7dde1b7499c33a'] = process.argv.slice(2);
function run(tool,...args) {
  execFileSync(process.execPath,[join('tools','balance',tool+'.mjs'),...args],{stdio:'inherit'});
}

for (const [base, candidate, set, count, mode] of [
  ['base','final','dev','48','all'],
  ['reg-base','reg','regression','12','runs'],
  ['hold-base','hold','holdout','128','runs'],
  ['goals-base','goals','holdout','128','goals'],
]) {
  const x = join(output,base), y = join(output,candidate);
  run('audit',x,set,count,before,mode);
  run('summary',x);
  run('audit',y,set,count,after,mode);
  run('summary',y,x);
}
run('evidence',output,output);
console.log('비교 집계',join(output,'metrics.json'));
