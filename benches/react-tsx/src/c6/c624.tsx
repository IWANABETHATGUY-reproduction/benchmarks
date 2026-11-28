import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1873 } from '../c18/c1873';
import { Component1874 } from '../c18/c1874';
import { Component1875 } from '../c18/c1875';

interface Item624<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode624 { Compact, Expanded, Hidden }

export interface Component624Props extends BaseProps {
  label?: string;
  initialMode?: Mode624;
  children?: ReactNode;
}

function computeItems624(seed: number, size: number): Item624[] {
  const items: Item624[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 565) % 997 });
  }
  return items;
}

function statusLabel(status: Status): string {
  switch (status) {
    case Status.Idle: return 'Idle';
    case Status.Loading: return 'Loading…';
    case Status.Ready: return 'Ready';
    case Status.Error: return 'Error';
    default: return assertNever(status);
  }
}

export function Component624({ id, depth, className, onSelect, label = 'Component 624', initialMode = Mode624.Compact }: Component624Props) {
  const [mode, setMode] = useState<Mode624>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems624(565, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode624.Compact ? Mode624.Expanded : Mode624.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode624.Hidden) return null;

  return (
    <section className={classNames('component-624', className, mode === Mode624.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode624.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1873 id={id + '-1873'} depth={depth + 1} onSelect={onSelect} />
        <Component1874 id={id + '-1874'} depth={depth + 1} onSelect={onSelect} />
        <Component1875 id={id + '-1875'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
