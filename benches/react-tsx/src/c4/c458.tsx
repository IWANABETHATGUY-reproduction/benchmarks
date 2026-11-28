import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1375 } from '../c13/c1375';
import { Component1376 } from '../c13/c1376';
import { Component1377 } from '../c13/c1377';

interface Item458<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode458 { Compact, Expanded, Hidden }

export interface Component458Props extends BaseProps {
  label?: string;
  initialMode?: Mode458;
  children?: ReactNode;
}

function computeItems458(seed: number, size: number): Item458[] {
  const items: Item458[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 699) % 997 });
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

export function Component458({ id, depth, className, onSelect, label = 'Component 458', initialMode = Mode458.Compact }: Component458Props) {
  const [mode, setMode] = useState<Mode458>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems458(699, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode458.Compact ? Mode458.Expanded : Mode458.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode458.Hidden) return null;

  return (
    <section className={classNames('component-458', className, mode === Mode458.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode458.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1375 id={id + '-1375'} depth={depth + 1} onSelect={onSelect} />
        <Component1376 id={id + '-1376'} depth={depth + 1} onSelect={onSelect} />
        <Component1377 id={id + '-1377'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
