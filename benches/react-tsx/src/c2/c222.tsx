import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component667 } from '../c6/c667';
import { Component668 } from '../c6/c668';
import { Component669 } from '../c6/c669';

interface Item222<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode222 { Compact, Expanded, Hidden }

export interface Component222Props extends BaseProps {
  label?: string;
  initialMode?: Mode222;
  children?: ReactNode;
}

function computeItems222(seed: number, size: number): Item222[] {
  const items: Item222[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 402) % 997 });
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

export function Component222({ id, depth, className, onSelect, label = 'Component 222', initialMode = Mode222.Compact }: Component222Props) {
  const [mode, setMode] = useState<Mode222>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems222(402, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode222.Compact ? Mode222.Expanded : Mode222.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode222.Hidden) return null;

  return (
    <section className={classNames('component-222', className, mode === Mode222.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode222.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component667 id={id + '-667'} depth={depth + 1} onSelect={onSelect} />
        <Component668 id={id + '-668'} depth={depth + 1} onSelect={onSelect} />
        <Component669 id={id + '-669'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
