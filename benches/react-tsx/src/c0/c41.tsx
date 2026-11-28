import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component124 } from '../c1/c124';
import { Component125 } from '../c1/c125';
import { Component126 } from '../c1/c126';

interface Item41<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode41 { Compact, Expanded, Hidden }

export interface Component41Props extends BaseProps {
  label?: string;
  initialMode?: Mode41;
  children?: ReactNode;
}

function computeItems41(seed: number, size: number): Item41[] {
  const items: Item41[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 249) % 997 });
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

export function Component41({ id, depth, className, onSelect, label = 'Component 41', initialMode = Mode41.Compact }: Component41Props) {
  const [mode, setMode] = useState<Mode41>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems41(249, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode41.Compact ? Mode41.Expanded : Mode41.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode41.Hidden) return null;

  return (
    <section className={classNames('component-41', className, mode === Mode41.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode41.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component124 id={id + '-124'} depth={depth + 1} onSelect={onSelect} />
        <Component125 id={id + '-125'} depth={depth + 1} onSelect={onSelect} />
        <Component126 id={id + '-126'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
