import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1483 } from '../c14/c1483';
import { Component1484 } from '../c14/c1484';
import { Component1485 } from '../c14/c1485';

interface Item494<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode494 { Compact, Expanded, Hidden }

export interface Component494Props extends BaseProps {
  label?: string;
  initialMode?: Mode494;
  children?: ReactNode;
}

function computeItems494(seed: number, size: number): Item494[] {
  const items: Item494[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 639) % 997 });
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

export function Component494({ id, depth, className, onSelect, label = 'Component 494', initialMode = Mode494.Compact }: Component494Props) {
  const [mode, setMode] = useState<Mode494>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems494(639, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode494.Compact ? Mode494.Expanded : Mode494.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode494.Hidden) return null;

  return (
    <section className={classNames('component-494', className, mode === Mode494.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode494.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1483 id={id + '-1483'} depth={depth + 1} onSelect={onSelect} />
        <Component1484 id={id + '-1484'} depth={depth + 1} onSelect={onSelect} />
        <Component1485 id={id + '-1485'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
