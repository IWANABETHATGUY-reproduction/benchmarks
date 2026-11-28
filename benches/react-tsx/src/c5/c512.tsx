import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1537 } from '../c15/c1537';
import { Component1538 } from '../c15/c1538';
import { Component1539 } from '../c15/c1539';

interface Item512<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode512 { Compact, Expanded, Hidden }

export interface Component512Props extends BaseProps {
  label?: string;
  initialMode?: Mode512;
  children?: ReactNode;
}

function computeItems512(seed: number, size: number): Item512[] {
  const items: Item512[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 838) % 997 });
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

export function Component512({ id, depth, className, onSelect, label = 'Component 512', initialMode = Mode512.Compact }: Component512Props) {
  const [mode, setMode] = useState<Mode512>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems512(838, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode512.Compact ? Mode512.Expanded : Mode512.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode512.Hidden) return null;

  return (
    <section className={classNames('component-512', className, mode === Mode512.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode512.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1537 id={id + '-1537'} depth={depth + 1} onSelect={onSelect} />
        <Component1538 id={id + '-1538'} depth={depth + 1} onSelect={onSelect} />
        <Component1539 id={id + '-1539'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
