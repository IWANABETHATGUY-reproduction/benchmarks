import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1570 } from '../c15/c1570';
import { Component1571 } from '../c15/c1571';
import { Component1572 } from '../c15/c1572';

interface Item523<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode523 { Compact, Expanded, Hidden }

export interface Component523Props extends BaseProps {
  label?: string;
  initialMode?: Mode523;
  children?: ReactNode;
}

function computeItems523(seed: number, size: number): Item523[] {
  const items: Item523[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 890) % 997 });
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

export function Component523({ id, depth, className, onSelect, label = 'Component 523', initialMode = Mode523.Compact }: Component523Props) {
  const [mode, setMode] = useState<Mode523>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems523(890, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode523.Compact ? Mode523.Expanded : Mode523.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode523.Hidden) return null;

  return (
    <section className={classNames('component-523', className, mode === Mode523.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode523.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1570 id={id + '-1570'} depth={depth + 1} onSelect={onSelect} />
        <Component1571 id={id + '-1571'} depth={depth + 1} onSelect={onSelect} />
        <Component1572 id={id + '-1572'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
