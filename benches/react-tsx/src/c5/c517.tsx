import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1552 } from '../c15/c1552';
import { Component1553 } from '../c15/c1553';
import { Component1554 } from '../c15/c1554';

interface Item517<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode517 { Compact, Expanded, Hidden }

export interface Component517Props extends BaseProps {
  label?: string;
  initialMode?: Mode517;
  children?: ReactNode;
}

function computeItems517(seed: number, size: number): Item517[] {
  const items: Item517[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 579) % 997 });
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

export function Component517({ id, depth, className, onSelect, label = 'Component 517', initialMode = Mode517.Compact }: Component517Props) {
  const [mode, setMode] = useState<Mode517>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems517(579, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode517.Compact ? Mode517.Expanded : Mode517.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode517.Hidden) return null;

  return (
    <section className={classNames('component-517', className, mode === Mode517.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode517.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1552 id={id + '-1552'} depth={depth + 1} onSelect={onSelect} />
        <Component1553 id={id + '-1553'} depth={depth + 1} onSelect={onSelect} />
        <Component1554 id={id + '-1554'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
