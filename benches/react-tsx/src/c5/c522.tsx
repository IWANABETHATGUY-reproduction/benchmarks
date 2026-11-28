import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1567 } from '../c15/c1567';
import { Component1568 } from '../c15/c1568';
import { Component1569 } from '../c15/c1569';

interface Item522<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode522 { Compact, Expanded, Hidden }

export interface Component522Props extends BaseProps {
  label?: string;
  initialMode?: Mode522;
  children?: ReactNode;
}

function computeItems522(seed: number, size: number): Item522[] {
  const items: Item522[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 73) % 997 });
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

export function Component522({ id, depth, className, onSelect, label = 'Component 522', initialMode = Mode522.Compact }: Component522Props) {
  const [mode, setMode] = useState<Mode522>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems522(73, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode522.Compact ? Mode522.Expanded : Mode522.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode522.Hidden) return null;

  return (
    <section className={classNames('component-522', className, mode === Mode522.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode522.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1567 id={id + '-1567'} depth={depth + 1} onSelect={onSelect} />
        <Component1568 id={id + '-1568'} depth={depth + 1} onSelect={onSelect} />
        <Component1569 id={id + '-1569'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
