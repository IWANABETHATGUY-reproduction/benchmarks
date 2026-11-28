import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1102 } from '../c11/c1102';
import { Component1103 } from '../c11/c1103';
import { Component1104 } from '../c11/c1104';

interface Item367<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode367 { Compact, Expanded, Hidden }

export interface Component367Props extends BaseProps {
  label?: string;
  initialMode?: Mode367;
  children?: ReactNode;
}

function computeItems367(seed: number, size: number): Item367[] {
  const items: Item367[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 40) % 997 });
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

export function Component367({ id, depth, className, onSelect, label = 'Component 367', initialMode = Mode367.Compact }: Component367Props) {
  const [mode, setMode] = useState<Mode367>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems367(40, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode367.Compact ? Mode367.Expanded : Mode367.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode367.Hidden) return null;

  return (
    <section className={classNames('component-367', className, mode === Mode367.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode367.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1102 id={id + '-1102'} depth={depth + 1} onSelect={onSelect} />
        <Component1103 id={id + '-1103'} depth={depth + 1} onSelect={onSelect} />
        <Component1104 id={id + '-1104'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
