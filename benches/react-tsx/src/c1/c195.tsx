import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component586 } from '../c5/c586';
import { Component587 } from '../c5/c587';
import { Component588 } from '../c5/c588';

interface Item195<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode195 { Compact, Expanded, Hidden }

export interface Component195Props extends BaseProps {
  label?: string;
  initialMode?: Mode195;
  children?: ReactNode;
}

function computeItems195(seed: number, size: number): Item195[] {
  const items: Item195[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 263) % 997 });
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

export function Component195({ id, depth, className, onSelect, label = 'Component 195', initialMode = Mode195.Compact }: Component195Props) {
  const [mode, setMode] = useState<Mode195>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems195(263, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode195.Compact ? Mode195.Expanded : Mode195.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode195.Hidden) return null;

  return (
    <section className={classNames('component-195', className, mode === Mode195.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode195.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component586 id={id + '-586'} depth={depth + 1} onSelect={onSelect} />
        <Component587 id={id + '-587'} depth={depth + 1} onSelect={onSelect} />
        <Component588 id={id + '-588'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
