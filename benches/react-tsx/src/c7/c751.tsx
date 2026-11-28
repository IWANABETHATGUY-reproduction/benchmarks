import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2254 } from '../c22/c2254';
import { Component2255 } from '../c22/c2255';
import { Component2256 } from '../c22/c2256';

interface Item751<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode751 { Compact, Expanded, Hidden }

export interface Component751Props extends BaseProps {
  label?: string;
  initialMode?: Mode751;
  children?: ReactNode;
}

function computeItems751(seed: number, size: number): Item751[] {
  const items: Item751[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 953) % 997 });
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

export function Component751({ id, depth, className, onSelect, label = 'Component 751', initialMode = Mode751.Compact }: Component751Props) {
  const [mode, setMode] = useState<Mode751>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems751(953, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode751.Compact ? Mode751.Expanded : Mode751.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode751.Hidden) return null;

  return (
    <section className={classNames('component-751', className, mode === Mode751.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode751.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2254 id={id + '-2254'} depth={depth + 1} onSelect={onSelect} />
        <Component2255 id={id + '-2255'} depth={depth + 1} onSelect={onSelect} />
        <Component2256 id={id + '-2256'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
