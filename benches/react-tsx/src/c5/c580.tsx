import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1741 } from '../c17/c1741';
import { Component1742 } from '../c17/c1742';
import { Component1743 } from '../c17/c1743';

interface Item580<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode580 { Compact, Expanded, Hidden }

export interface Component580Props extends BaseProps {
  label?: string;
  initialMode?: Mode580;
  children?: ReactNode;
}

function computeItems580(seed: number, size: number): Item580[] {
  const items: Item580[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 383) % 997 });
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

export function Component580({ id, depth, className, onSelect, label = 'Component 580', initialMode = Mode580.Compact }: Component580Props) {
  const [mode, setMode] = useState<Mode580>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems580(383, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode580.Compact ? Mode580.Expanded : Mode580.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode580.Hidden) return null;

  return (
    <section className={classNames('component-580', className, mode === Mode580.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode580.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1741 id={id + '-1741'} depth={depth + 1} onSelect={onSelect} />
        <Component1742 id={id + '-1742'} depth={depth + 1} onSelect={onSelect} />
        <Component1743 id={id + '-1743'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
