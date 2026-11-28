import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1210 } from '../c12/c1210';
import { Component1211 } from '../c12/c1211';
import { Component1212 } from '../c12/c1212';

interface Item403<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode403 { Compact, Expanded, Hidden }

export interface Component403Props extends BaseProps {
  label?: string;
  initialMode?: Mode403;
  children?: ReactNode;
}

function computeItems403(seed: number, size: number): Item403[] {
  const items: Item403[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 32) % 997 });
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

export function Component403({ id, depth, className, onSelect, label = 'Component 403', initialMode = Mode403.Compact }: Component403Props) {
  const [mode, setMode] = useState<Mode403>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems403(32, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode403.Compact ? Mode403.Expanded : Mode403.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode403.Hidden) return null;

  return (
    <section className={classNames('component-403', className, mode === Mode403.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode403.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1210 id={id + '-1210'} depth={depth + 1} onSelect={onSelect} />
        <Component1211 id={id + '-1211'} depth={depth + 1} onSelect={onSelect} />
        <Component1212 id={id + '-1212'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
