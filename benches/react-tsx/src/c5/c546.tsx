import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1639 } from '../c16/c1639';
import { Component1640 } from '../c16/c1640';
import { Component1641 } from '../c16/c1641';

interface Item546<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode546 { Compact, Expanded, Hidden }

export interface Component546Props extends BaseProps {
  label?: string;
  initialMode?: Mode546;
  children?: ReactNode;
}

function computeItems546(seed: number, size: number): Item546[] {
  const items: Item546[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 776) % 997 });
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

export function Component546({ id, depth, className, onSelect, label = 'Component 546', initialMode = Mode546.Compact }: Component546Props) {
  const [mode, setMode] = useState<Mode546>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems546(776, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode546.Compact ? Mode546.Expanded : Mode546.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode546.Hidden) return null;

  return (
    <section className={classNames('component-546', className, mode === Mode546.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode546.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1639 id={id + '-1639'} depth={depth + 1} onSelect={onSelect} />
        <Component1640 id={id + '-1640'} depth={depth + 1} onSelect={onSelect} />
        <Component1641 id={id + '-1641'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
