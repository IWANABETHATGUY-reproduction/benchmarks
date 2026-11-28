import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2806 } from '../c28/c2806';
import { Component2807 } from '../c28/c2807';
import { Component2808 } from '../c28/c2808';

interface Item935<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode935 { Compact, Expanded, Hidden }

export interface Component935Props extends BaseProps {
  label?: string;
  initialMode?: Mode935;
  children?: ReactNode;
}

function computeItems935(seed: number, size: number): Item935[] {
  const items: Item935[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 123) % 997 });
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

export function Component935({ id, depth, className, onSelect, label = 'Component 935', initialMode = Mode935.Compact }: Component935Props) {
  const [mode, setMode] = useState<Mode935>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems935(123, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode935.Compact ? Mode935.Expanded : Mode935.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode935.Hidden) return null;

  return (
    <section className={classNames('component-935', className, mode === Mode935.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode935.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2806 id={id + '-2806'} depth={depth + 1} onSelect={onSelect} />
        <Component2807 id={id + '-2807'} depth={depth + 1} onSelect={onSelect} />
        <Component2808 id={id + '-2808'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
