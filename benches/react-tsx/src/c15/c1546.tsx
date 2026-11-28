import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4639 } from '../c46/c4639';
import { Component4640 } from '../c46/c4640';
import { Component4641 } from '../c46/c4641';

interface Item1546<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1546 { Compact, Expanded, Hidden }

export interface Component1546Props extends BaseProps {
  label?: string;
  initialMode?: Mode1546;
  children?: ReactNode;
}

function computeItems1546(seed: number, size: number): Item1546[] {
  const items: Item1546[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 768) % 997 });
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

export function Component1546({ id, depth, className, onSelect, label = 'Component 1546', initialMode = Mode1546.Compact }: Component1546Props) {
  const [mode, setMode] = useState<Mode1546>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1546(768, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1546.Compact ? Mode1546.Expanded : Mode1546.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1546.Hidden) return null;

  return (
    <section className={classNames('component-1546', className, mode === Mode1546.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1546.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4639 id={id + '-4639'} depth={depth + 1} onSelect={onSelect} />
        <Component4640 id={id + '-4640'} depth={depth + 1} onSelect={onSelect} />
        <Component4641 id={id + '-4641'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
