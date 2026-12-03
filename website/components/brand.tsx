import { asset } from '@/lib/site';

export function Brand() {
  return (
    <span className="brand">
      <img src={asset('/img/logo.svg')} alt="" width={28} height={25} />
      <span>Reactant</span>
    </span>
  );
}
