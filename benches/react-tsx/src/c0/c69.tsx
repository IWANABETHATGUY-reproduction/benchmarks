import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component208 } from '../c2/c208';
import { Component209 } from '../c2/c209';
import { Component210 } from '../c2/c210';

interface Item69<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode69 { Compact, Expanded, Hidden }

export interface Component69Props extends BaseProps {
  label?: string;
  initialMode?: Mode69;
  children?: ReactNode;
}

function computeItems69(seed: number, size: number): Item69[] {
  const items: Item69[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 704) % 997 });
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

export function Component69({ id, depth, className, onSelect, label = 'Component 69', initialMode = Mode69.Compact }: Component69Props) {
  const [mode, setMode] = useState<Mode69>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems69(704, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode69.Compact ? Mode69.Expanded : Mode69.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode69.Hidden) return null;

  return (
    <section className={classNames('component-69', className, mode === Mode69.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode69.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component208 id={id + '-208'} depth={depth + 1} onSelect={onSelect} />
        <Component209 id={id + '-209'} depth={depth + 1} onSelect={onSelect} />
        <Component210 id={id + '-210'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
