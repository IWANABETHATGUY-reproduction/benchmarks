import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1690 } from '../c16/c1690';
import { Component1691 } from '../c16/c1691';
import { Component1692 } from '../c16/c1692';

interface Item563<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode563 { Compact, Expanded, Hidden }

export interface Component563Props extends BaseProps {
  label?: string;
  initialMode?: Mode563;
  children?: ReactNode;
}

function computeItems563(seed: number, size: number): Item563[] {
  const items: Item563[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 636) % 997 });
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

export function Component563({ id, depth, className, onSelect, label = 'Component 563', initialMode = Mode563.Compact }: Component563Props) {
  const [mode, setMode] = useState<Mode563>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems563(636, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode563.Compact ? Mode563.Expanded : Mode563.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode563.Hidden) return null;

  return (
    <section className={classNames('component-563', className, mode === Mode563.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode563.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1690 id={id + '-1690'} depth={depth + 1} onSelect={onSelect} />
        <Component1691 id={id + '-1691'} depth={depth + 1} onSelect={onSelect} />
        <Component1692 id={id + '-1692'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
