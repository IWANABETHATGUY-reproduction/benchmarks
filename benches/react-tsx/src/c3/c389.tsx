import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1168 } from '../c11/c1168';
import { Component1169 } from '../c11/c1169';
import { Component1170 } from '../c11/c1170';

interface Item389<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode389 { Compact, Expanded, Hidden }

export interface Component389Props extends BaseProps {
  label?: string;
  initialMode?: Mode389;
  children?: ReactNode;
}

function computeItems389(seed: number, size: number): Item389[] {
  const items: Item389[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 4) % 997 });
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

export function Component389({ id, depth, className, onSelect, label = 'Component 389', initialMode = Mode389.Compact }: Component389Props) {
  const [mode, setMode] = useState<Mode389>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems389(4, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode389.Compact ? Mode389.Expanded : Mode389.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode389.Hidden) return null;

  return (
    <section className={classNames('component-389', className, mode === Mode389.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode389.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1168 id={id + '-1168'} depth={depth + 1} onSelect={onSelect} />
        <Component1169 id={id + '-1169'} depth={depth + 1} onSelect={onSelect} />
        <Component1170 id={id + '-1170'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
