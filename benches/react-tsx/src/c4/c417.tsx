import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1252 } from '../c12/c1252';
import { Component1253 } from '../c12/c1253';
import { Component1254 } from '../c12/c1254';

interface Item417<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode417 { Compact, Expanded, Hidden }

export interface Component417Props extends BaseProps {
  label?: string;
  initialMode?: Mode417;
  children?: ReactNode;
}

function computeItems417(seed: number, size: number): Item417[] {
  const items: Item417[] = [];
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

export function Component417({ id, depth, className, onSelect, label = 'Component 417', initialMode = Mode417.Compact }: Component417Props) {
  const [mode, setMode] = useState<Mode417>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems417(838, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode417.Compact ? Mode417.Expanded : Mode417.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode417.Hidden) return null;

  return (
    <section className={classNames('component-417', className, mode === Mode417.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode417.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1252 id={id + '-1252'} depth={depth + 1} onSelect={onSelect} />
        <Component1253 id={id + '-1253'} depth={depth + 1} onSelect={onSelect} />
        <Component1254 id={id + '-1254'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
