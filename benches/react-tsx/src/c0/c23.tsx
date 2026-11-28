import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component70 } from './c70';
import { Component71 } from './c71';
import { Component72 } from './c72';

interface Item23<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode23 { Compact, Expanded, Hidden }

export interface Component23Props extends BaseProps {
  label?: string;
  initialMode?: Mode23;
  children?: ReactNode;
}

function computeItems23(seed: number, size: number): Item23[] {
  const items: Item23[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 427) % 997 });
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

export function Component23({ id, depth, className, onSelect, label = 'Component 23', initialMode = Mode23.Compact }: Component23Props) {
  const [mode, setMode] = useState<Mode23>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems23(427, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode23.Compact ? Mode23.Expanded : Mode23.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode23.Hidden) return null;

  return (
    <section className={classNames('component-23', className, mode === Mode23.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode23.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component70 id={id + '-70'} depth={depth + 1} onSelect={onSelect} />
        <Component71 id={id + '-71'} depth={depth + 1} onSelect={onSelect} />
        <Component72 id={id + '-72'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
