import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2638 } from '../c26/c2638';
import { Component2639 } from '../c26/c2639';
import { Component2640 } from '../c26/c2640';

interface Item879<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode879 { Compact, Expanded, Hidden }

export interface Component879Props extends BaseProps {
  label?: string;
  initialMode?: Mode879;
  children?: ReactNode;
}

function computeItems879(seed: number, size: number): Item879[] {
  const items: Item879[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 585) % 997 });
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

export function Component879({ id, depth, className, onSelect, label = 'Component 879', initialMode = Mode879.Compact }: Component879Props) {
  const [mode, setMode] = useState<Mode879>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems879(585, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode879.Compact ? Mode879.Expanded : Mode879.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode879.Hidden) return null;

  return (
    <section className={classNames('component-879', className, mode === Mode879.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode879.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2638 id={id + '-2638'} depth={depth + 1} onSelect={onSelect} />
        <Component2639 id={id + '-2639'} depth={depth + 1} onSelect={onSelect} />
        <Component2640 id={id + '-2640'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
