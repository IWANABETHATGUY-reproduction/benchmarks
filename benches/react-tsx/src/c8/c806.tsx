import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2419 } from '../c24/c2419';
import { Component2420 } from '../c24/c2420';
import { Component2421 } from '../c24/c2421';

interface Item806<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode806 { Compact, Expanded, Hidden }

export interface Component806Props extends BaseProps {
  label?: string;
  initialMode?: Mode806;
  children?: ReactNode;
}

function computeItems806(seed: number, size: number): Item806[] {
  const items: Item806[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 703) % 997 });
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

export function Component806({ id, depth, className, onSelect, label = 'Component 806', initialMode = Mode806.Compact }: Component806Props) {
  const [mode, setMode] = useState<Mode806>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems806(703, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode806.Compact ? Mode806.Expanded : Mode806.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode806.Hidden) return null;

  return (
    <section className={classNames('component-806', className, mode === Mode806.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode806.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2419 id={id + '-2419'} depth={depth + 1} onSelect={onSelect} />
        <Component2420 id={id + '-2420'} depth={depth + 1} onSelect={onSelect} />
        <Component2421 id={id + '-2421'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
