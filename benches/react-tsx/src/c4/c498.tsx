import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1495 } from '../c14/c1495';
import { Component1496 } from '../c14/c1496';
import { Component1497 } from '../c14/c1497';

interface Item498<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode498 { Compact, Expanded, Hidden }

export interface Component498Props extends BaseProps {
  label?: string;
  initialMode?: Mode498;
  children?: ReactNode;
}

function computeItems498(seed: number, size: number): Item498[] {
  const items: Item498[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 882) % 997 });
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

export function Component498({ id, depth, className, onSelect, label = 'Component 498', initialMode = Mode498.Compact }: Component498Props) {
  const [mode, setMode] = useState<Mode498>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems498(882, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode498.Compact ? Mode498.Expanded : Mode498.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode498.Hidden) return null;

  return (
    <section className={classNames('component-498', className, mode === Mode498.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode498.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1495 id={id + '-1495'} depth={depth + 1} onSelect={onSelect} />
        <Component1496 id={id + '-1496'} depth={depth + 1} onSelect={onSelect} />
        <Component1497 id={id + '-1497'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
