import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1450 } from '../c14/c1450';
import { Component1451 } from '../c14/c1451';
import { Component1452 } from '../c14/c1452';

interface Item483<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode483 { Compact, Expanded, Hidden }

export interface Component483Props extends BaseProps {
  label?: string;
  initialMode?: Mode483;
  children?: ReactNode;
}

function computeItems483(seed: number, size: number): Item483[] {
  const items: Item483[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 228) % 997 });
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

export function Component483({ id, depth, className, onSelect, label = 'Component 483', initialMode = Mode483.Compact }: Component483Props) {
  const [mode, setMode] = useState<Mode483>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems483(228, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode483.Compact ? Mode483.Expanded : Mode483.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode483.Hidden) return null;

  return (
    <section className={classNames('component-483', className, mode === Mode483.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode483.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1450 id={id + '-1450'} depth={depth + 1} onSelect={onSelect} />
        <Component1451 id={id + '-1451'} depth={depth + 1} onSelect={onSelect} />
        <Component1452 id={id + '-1452'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
