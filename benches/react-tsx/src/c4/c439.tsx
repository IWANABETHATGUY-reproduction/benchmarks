import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1318 } from '../c13/c1318';
import { Component1319 } from '../c13/c1319';
import { Component1320 } from '../c13/c1320';

interface Item439<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode439 { Compact, Expanded, Hidden }

export interface Component439Props extends BaseProps {
  label?: string;
  initialMode?: Mode439;
  children?: ReactNode;
}

function computeItems439(seed: number, size: number): Item439[] {
  const items: Item439[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 511) % 997 });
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

export function Component439({ id, depth, className, onSelect, label = 'Component 439', initialMode = Mode439.Compact }: Component439Props) {
  const [mode, setMode] = useState<Mode439>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems439(511, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode439.Compact ? Mode439.Expanded : Mode439.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode439.Hidden) return null;

  return (
    <section className={classNames('component-439', className, mode === Mode439.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode439.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1318 id={id + '-1318'} depth={depth + 1} onSelect={onSelect} />
        <Component1319 id={id + '-1319'} depth={depth + 1} onSelect={onSelect} />
        <Component1320 id={id + '-1320'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
