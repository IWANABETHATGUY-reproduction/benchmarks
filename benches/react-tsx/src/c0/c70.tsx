import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component211 } from '../c2/c211';
import { Component212 } from '../c2/c212';
import { Component213 } from '../c2/c213';

interface Item70<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode70 { Compact, Expanded, Hidden }

export interface Component70Props extends BaseProps {
  label?: string;
  initialMode?: Mode70;
  children?: ReactNode;
}

function computeItems70(seed: number, size: number): Item70[] {
  const items: Item70[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 166) % 997 });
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

export function Component70({ id, depth, className, onSelect, label = 'Component 70', initialMode = Mode70.Compact }: Component70Props) {
  const [mode, setMode] = useState<Mode70>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems70(166, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode70.Compact ? Mode70.Expanded : Mode70.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode70.Hidden) return null;

  return (
    <section className={classNames('component-70', className, mode === Mode70.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode70.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component211 id={id + '-211'} depth={depth + 1} onSelect={onSelect} />
        <Component212 id={id + '-212'} depth={depth + 1} onSelect={onSelect} />
        <Component213 id={id + '-213'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
