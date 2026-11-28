import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2671 } from '../c26/c2671';
import { Component2672 } from '../c26/c2672';
import { Component2673 } from '../c26/c2673';

interface Item890<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode890 { Compact, Expanded, Hidden }

export interface Component890Props extends BaseProps {
  label?: string;
  initialMode?: Mode890;
  children?: ReactNode;
}

function computeItems890(seed: number, size: number): Item890[] {
  const items: Item890[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 909) % 997 });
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

export function Component890({ id, depth, className, onSelect, label = 'Component 890', initialMode = Mode890.Compact }: Component890Props) {
  const [mode, setMode] = useState<Mode890>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems890(909, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode890.Compact ? Mode890.Expanded : Mode890.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode890.Hidden) return null;

  return (
    <section className={classNames('component-890', className, mode === Mode890.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode890.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2671 id={id + '-2671'} depth={depth + 1} onSelect={onSelect} />
        <Component2672 id={id + '-2672'} depth={depth + 1} onSelect={onSelect} />
        <Component2673 id={id + '-2673'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
