import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1219 } from '../c12/c1219';
import { Component1220 } from '../c12/c1220';
import { Component1221 } from '../c12/c1221';

interface Item406<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode406 { Compact, Expanded, Hidden }

export interface Component406Props extends BaseProps {
  label?: string;
  initialMode?: Mode406;
  children?: ReactNode;
}

function computeItems406(seed: number, size: number): Item406[] {
  const items: Item406[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 633) % 997 });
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

export function Component406({ id, depth, className, onSelect, label = 'Component 406', initialMode = Mode406.Compact }: Component406Props) {
  const [mode, setMode] = useState<Mode406>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems406(633, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode406.Compact ? Mode406.Expanded : Mode406.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode406.Hidden) return null;

  return (
    <section className={classNames('component-406', className, mode === Mode406.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode406.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1219 id={id + '-1219'} depth={depth + 1} onSelect={onSelect} />
        <Component1220 id={id + '-1220'} depth={depth + 1} onSelect={onSelect} />
        <Component1221 id={id + '-1221'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
