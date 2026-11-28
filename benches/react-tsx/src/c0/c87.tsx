import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component262 } from '../c2/c262';
import { Component263 } from '../c2/c263';
import { Component264 } from '../c2/c264';

interface Item87<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode87 { Compact, Expanded, Hidden }

export interface Component87Props extends BaseProps {
  label?: string;
  initialMode?: Mode87;
  children?: ReactNode;
}

function computeItems87(seed: number, size: number): Item87[] {
  const items: Item87[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 164) % 997 });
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

export function Component87({ id, depth, className, onSelect, label = 'Component 87', initialMode = Mode87.Compact }: Component87Props) {
  const [mode, setMode] = useState<Mode87>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems87(164, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode87.Compact ? Mode87.Expanded : Mode87.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode87.Hidden) return null;

  return (
    <section className={classNames('component-87', className, mode === Mode87.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode87.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component262 id={id + '-262'} depth={depth + 1} onSelect={onSelect} />
        <Component263 id={id + '-263'} depth={depth + 1} onSelect={onSelect} />
        <Component264 id={id + '-264'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
