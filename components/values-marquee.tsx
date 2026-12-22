import { LeafIcon } from "./icons";

function ValuesGroup() {
  return (
    <div className="values-group">
      <span>NUTRIÇÃO COMPORTAMENTAL</span><LeafIcon />
      <span>VIDA REAL COM CIÊNCIA</span><LeafIcon />
      <span>SEM RECOMEÇAR TODA SEGUNDA</span><LeafIcon />
    </div>
  );
}

export function ValuesMarquee() {
  return (
    <div className="values-strip" aria-hidden="true" data-motion-zone>
      <div className="values-track" aria-hidden="true">
        <ValuesGroup />
        <ValuesGroup />
      </div>
    </div>
  );
}
