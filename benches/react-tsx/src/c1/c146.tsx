import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component439 } from '../c4/c439';
import { Component440 } from '../c4/c440';
import { Component441 } from '../c4/c441';

interface Item146<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode146 { Compact, Expanded, Hidden }

export interface Component146Props extends BaseProps {
  label?: string;
  initialMode?: Mode146;
  children?: ReactNode;
}

function computeItems146(seed: number, size: number): Item146[] {
  const items: Item146[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 387) % 997 });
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

export function Component146({ id, depth, className, onSelect, label = 'Component 146', initialMode = Mode146.Compact }: Component146Props) {
  const [mode, setMode] = useState<Mode146>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems146(387, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode146.Compact ? Mode146.Expanded : Mode146.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode146.Hidden) return null;

  return (
    <section className={classNames('component-146', className, mode === Mode146.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode146.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component439 id={id + '-439'} depth={depth + 1} onSelect={onSelect} />
        <Component440 id={id + '-440'} depth={depth + 1} onSelect={onSelect} />
        <Component441 id={id + '-441'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
