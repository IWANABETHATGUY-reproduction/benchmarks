import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1603 } from '../c16/c1603';
import { Component1604 } from '../c16/c1604';
import { Component1605 } from '../c16/c1605';

interface Item534<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode534 { Compact, Expanded, Hidden }

export interface Component534Props extends BaseProps {
  label?: string;
  initialMode?: Mode534;
  children?: ReactNode;
}

function computeItems534(seed: number, size: number): Item534[] {
  const items: Item534[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 616) % 997 });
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

export function Component534({ id, depth, className, onSelect, label = 'Component 534', initialMode = Mode534.Compact }: Component534Props) {
  const [mode, setMode] = useState<Mode534>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems534(616, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode534.Compact ? Mode534.Expanded : Mode534.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode534.Hidden) return null;

  return (
    <section className={classNames('component-534', className, mode === Mode534.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode534.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1603 id={id + '-1603'} depth={depth + 1} onSelect={onSelect} />
        <Component1604 id={id + '-1604'} depth={depth + 1} onSelect={onSelect} />
        <Component1605 id={id + '-1605'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
