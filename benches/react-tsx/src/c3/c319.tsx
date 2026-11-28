import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component958 } from '../c9/c958';
import { Component959 } from '../c9/c959';
import { Component960 } from '../c9/c960';

interface Item319<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode319 { Compact, Expanded, Hidden }

export interface Component319Props extends BaseProps {
  label?: string;
  initialMode?: Mode319;
  children?: ReactNode;
}

function computeItems319(seed: number, size: number): Item319[] {
  const items: Item319[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 319) % 997 });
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

export function Component319({ id, depth, className, onSelect, label = 'Component 319', initialMode = Mode319.Compact }: Component319Props) {
  const [mode, setMode] = useState<Mode319>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems319(319, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode319.Compact ? Mode319.Expanded : Mode319.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode319.Hidden) return null;

  return (
    <section className={classNames('component-319', className, mode === Mode319.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode319.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component958 id={id + '-958'} depth={depth + 1} onSelect={onSelect} />
        <Component959 id={id + '-959'} depth={depth + 1} onSelect={onSelect} />
        <Component960 id={id + '-960'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
